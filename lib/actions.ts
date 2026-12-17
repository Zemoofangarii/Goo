"use server";
import { z } from "zod";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { hasSupabase } from "./config";
import { createClient } from "./supabase/server";
import { getUnit } from "./data";
import { nightsBetween, quote } from "./pricing";
import { LOCALE_COOKIE, locales, redirect, type Locale } from "@/i18n/routing";

export type ActionState = { ok?: boolean; error?: string; demo?: boolean } | null;

/* ───────── language (cookie, not URL) ───────── */
export async function setLocale(locale: Locale) {
  if (!locales.includes(locale)) return;
  (await cookies()).set(LOCALE_COOKIE, locale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  revalidatePath("/", "layout");
}

/* ───────── auth ───────── */
export async function signIn(_: ActionState, fd: FormData): Promise<ActionState> {
  if (!hasSupabase()) return { error: "notConfigured" };
  const email = String(fd.get("email") ?? "");
  const password = String(fd.get("password") ?? "");
  const sb = await createClient();
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) return { error: "error" };
  const { data } = await sb.auth.getUser();
  const { data: p } = await sb.from("profiles").select("role").eq("id", data.user!.id).maybeSingle();
  const next = String(fd.get("next") ?? "");
  if (p?.role === "admin") redirect(next.startsWith("/admin") ? next : "/admin");
  await sb.auth.signOut();
  return { error: "notAdmin" };
}

export async function signOut() {
  if (hasSupabase()) {
    const sb = await createClient();
    await sb.auth.signOut();
  }
  redirect("/");
}

/* ───────── public forms ───────── */
const bookingSchema = z.object({
  unit_id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(30),
  email: z.string().trim().email().optional().or(z.literal("")),
  check_in: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  check_out: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  guests: z.coerce.number().int().min(1).max(20),
  notes: z.string().max(1000).optional(),
});

export async function createBooking(_: ActionState, fd: FormData): Promise<ActionState> {
  const parsed = bookingSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: "invalid" };
  const d = parsed.data;
  const nights = nightsBetween(d.check_in, d.check_out);
  const today = new Date().toISOString().slice(0, 10);
  if (nights < 1 || d.check_in < today) return { error: "invalid" };

  const unit = await getUnit(d.slug);
  if (!unit || unit.id !== d.unit_id) return { error: "invalid" };
  if (d.guests > unit.guests) return { error: "invalid" };
  if (!hasSupabase() || unit.id.startsWith("seed-")) return { ok: true, demo: true };

  const sb = await createClient();
  const { data: busy } = await sb.rpc("unit_busy_ranges", { p_unit: unit.id });
  const clash = ((busy ?? []) as { check_in: string; check_out: string }[]).some(
    (b) => d.check_in < b.check_out && d.check_out > b.check_in,
  );
  if (clash) return { error: "busy" };

  const q = quote(unit, nights);
  const { error } = await sb.from("bookings").insert({
    unit_id: unit.id,
    name: d.name,
    phone: d.phone,
    email: d.email || null,
    check_in: d.check_in,
    check_out: d.check_out,
    guests: d.guests,
    period_type: q.period,
    total: q.total,
    notes: d.notes || null,
  });
  return error ? { error: "error" } : { ok: true };
}

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().optional().or(z.literal("")),
  phone: z.string().trim().max(30).optional(),
  message: z.string().trim().min(5).max(3000),
});

export async function sendInquiry(_: ActionState, fd: FormData): Promise<ActionState> {
  const parsed = inquirySchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: "error" };
  if (!hasSupabase()) return { ok: true, demo: true };
  const sb = await createClient();
  const { error } = await sb.from("inquiries").insert({
    name: parsed.data.name,
    email: parsed.data.email || null,
    phone: parsed.data.phone || null,
    message: parsed.data.message,
  });
  return error ? { error: "error" } : { ok: true };
}
