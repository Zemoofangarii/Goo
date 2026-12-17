"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "./supabase/server";
import { requireAdmin } from "./auth";
import { redirect } from "@/i18n/routing";

async function guard() {
  await requireAdmin();
  return { sb: await createClient() };
}
const refresh = () => revalidatePath("/", "layout");

/* ───────── units ───────── */
/** "Skyline Studio 2" -> "skyline-studio-2"; never empty, always URL-safe. */
function slugify(input: string) {
  const slug = input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || `unit-${Date.now().toString(36)}`;
}

const unitSchema = z.object({
  slug: z.string().trim().min(2).regex(/^[a-z0-9-]+$/, "slug"),
  title_en: z.string().trim().min(1),
  title_ar: z.string().trim().min(1),
  description_en: z.string().default(""),
  description_ar: z.string().default(""),
  city_en: z.string().default(""),
  city_ar: z.string().default(""),
  district_en: z.string().default(""),
  district_ar: z.string().default(""),
  price_daily: z.coerce.number().min(0),
  price_weekly: z.coerce.number().min(0),
  price_monthly: z.coerce.number().min(0),
  currency: z.string().trim().min(3).max(3).default("EGP"),
  bedrooms: z.coerce.number().int().min(0),
  bathrooms: z.coerce.number().int().min(0),
  guests: z.coerce.number().int().min(1),
  area_sqm: z.coerce.number().int().min(1),
});

export async function saveUnit(fd: FormData) {
  const { sb } = await guard();
  const id = String(fd.get("id") ?? "");
  const raw = Object.fromEntries(fd) as Record<string, FormDataEntryValue>;
  raw.slug = slugify(String(raw.slug ?? "") || String(raw.title_en ?? ""));
  raw.currency = "EGP"; // all units are priced in Egyptian pounds (shown as LE)
  const parsed = unitSchema.safeParse(raw);
  if (!parsed.success) throw new Error("Invalid unit data: " + parsed.error.issues.map((i) => i.path.join(".")).join(", "));

  // slug must be unique: for a new unit, suffix -2, -3… if it is taken
  if (!id) {
    const base = parsed.data.slug;
    for (let n = 2; ; n++) {
      const { data: hit } = await sb.from("units").select("id").eq("slug", parsed.data.slug).maybeSingle();
      if (!hit) break;
      parsed.data.slug = `${base}-${n}`;
    }
  }

  // images: pasted URLs + uploaded files
  const urls = String(fd.get("image_urls") ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
  const files = fd.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  for (const file of files) {
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
    const path = `${parsed.data.slug}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await sb.storage.from("unit-images").upload(path, file, { contentType: file.type, upsert: false });
    if (error) throw new Error("Upload failed: " + error.message);
    urls.push(sb.storage.from("unit-images").getPublicUrl(path).data.publicUrl);
  }

  const floorRaw = String(fd.get("floor") ?? "");
  const row = {
    ...parsed.data,
    floor: floorRaw === "" ? null : Number(floorRaw),
    amenities: fd.getAll("amenities").map(String),
    images: urls,
    is_featured: fd.get("is_featured") === "on",
    is_published: fd.get("is_published") === "on",
  };

  const { error } = id ? await sb.from("units").update(row).eq("id", id) : await sb.from("units").insert(row);
  if (error) throw new Error(error.message);
  refresh();
  redirect("/admin/units");
}

export async function deleteUnit(id: string) {
  const { sb } = await guard();
  await sb.from("units").delete().eq("id", id);
  refresh();
}

/* ───────── bookings ───────── */
export async function setBookingStatus(id: string, status: "pending" | "confirmed" | "cancelled") {
  const { sb } = await guard();
  await sb.from("bookings").update({ status }).eq("id", id);
  refresh();
}

/* ───────── inquiries ───────── */
export async function markInquiryRead(id: string) {
  const { sb } = await guard();
  await sb.from("inquiries").update({ is_read: true }).eq("id", id);
  refresh();
}
export async function deleteInquiry(id: string) {
  const { sb } = await guard();
  await sb.from("inquiries").delete().eq("id", id);
  refresh();
}

/* ───────── testimonials ───────── */
export async function saveTestimonial(fd: FormData) {
  const { sb } = await guard();
  const id = String(fd.get("id") ?? "");
  const row = {
    name: String(fd.get("name") ?? "").trim(),
    role_en: String(fd.get("role_en") ?? ""),
    role_ar: String(fd.get("role_ar") ?? ""),
    text_en: String(fd.get("text_en") ?? ""),
    text_ar: String(fd.get("text_ar") ?? ""),
    rating: Math.min(5, Math.max(1, Number(fd.get("rating") ?? 5))),
    is_published: fd.get("is_published") === "on",
  };
  if (!row.name || !row.text_en || !row.text_ar) return;
  if (id) await sb.from("testimonials").update(row).eq("id", id);
  else await sb.from("testimonials").insert(row);
  refresh();
}
export async function deleteTestimonial(id: string) {
  const { sb } = await guard();
  await sb.from("testimonials").delete().eq("id", id);
  refresh();
}

/* ───────── faqs ───────── */
export async function saveFaq(fd: FormData) {
  const { sb } = await guard();
  const id = String(fd.get("id") ?? "");
  const row = {
    q_en: String(fd.get("q_en") ?? ""),
    q_ar: String(fd.get("q_ar") ?? ""),
    a_en: String(fd.get("a_en") ?? ""),
    a_ar: String(fd.get("a_ar") ?? ""),
    sort: Number(fd.get("sort") ?? 0),
  };
  if (!row.q_en || !row.q_ar || !row.a_en || !row.a_ar) return;
  if (id) await sb.from("faqs").update(row).eq("id", id);
  else await sb.from("faqs").insert(row);
  refresh();
}
export async function deleteFaq(id: string) {
  const { sb } = await guard();
  await sb.from("faqs").delete().eq("id", id);
  refresh();
}

/* ───────── translation (admin form helper) ───────── */
/** Splits text into chunks the free translation API accepts (≤ ~450 chars), on sentence boundaries. */
function chunkText(text: string, max = 450) {
  const parts = text.split(/(?<=[.!؟?\n])\s*/).filter(Boolean);
  const out: string[] = [];
  let cur = "";
  for (const p of parts) {
    if ((cur + " " + p).length > max && cur) { out.push(cur); cur = p; } else cur = cur ? cur + " " + p : p;
  }
  if (cur) out.push(cur);
  return out.flatMap((c) => (c.length > max ? c.match(new RegExp(`.{1,${max}}`, "gs")) ?? [c] : [c]));
}

/** Arabic → English for the unit form. Returns null on any failure so the UI can stay manual. */
export async function translateArToEn(text: string): Promise<string | null> {
  await requireAdmin();
  const src = text.trim();
  if (!src || src.length > 4000) return null;
  try {
    const done: string[] = [];
    for (const chunk of chunkText(src)) {
      const res = await fetch(
        `https://api.mymemory.translated.net/get?langpair=ar|en&q=${encodeURIComponent(chunk)}`,
        { cache: "no-store", signal: AbortSignal.timeout(8000) },
      );
      if (!res.ok) return null;
      const json = (await res.json()) as { responseData?: { translatedText?: string }; responseStatus?: number | string };
      const out = json.responseData?.translatedText;
      if (!out || Number(json.responseStatus) !== 200) return null;
      done.push(out);
    }
    return done.join(" ").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
  } catch {
    return null;
  }
}
