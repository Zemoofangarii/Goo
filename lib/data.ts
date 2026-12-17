import "server-only";
import { hasSupabase } from "./config";
import { createClient } from "./supabase/server";
import { SEED_FAQS, SEED_TESTIMONIALS, SEED_UNITS } from "./seed";
import type { Faq, Testimonial, Unit, UnitFilters } from "./types";

function applyFilters(units: Unit[], f: UnitFilters) {
  let r = units.filter((u) => u.is_published);
  if (f.city) r = r.filter((u) => u.city_en.toLowerCase() === f.city!.toLowerCase());
  if (f.bedrooms) r = r.filter((u) => u.bedrooms >= f.bedrooms!);
  if (f.guests) r = r.filter((u) => u.guests >= f.guests!);
  if (f.min) r = r.filter((u) => u.price_daily >= f.min!);
  if (f.max) r = r.filter((u) => u.price_daily <= f.max!);
  if (f.sort === "price_asc") r = [...r].sort((a, b) => a.price_daily - b.price_daily);
  else if (f.sort === "price_desc") r = [...r].sort((a, b) => b.price_daily - a.price_daily);
  else r = [...r].sort((a, b) => +b.is_featured - +a.is_featured || b.created_at.localeCompare(a.created_at));
  return r;
}

export async function getUnits(filters: UnitFilters = {}): Promise<Unit[]> {
  if (!hasSupabase()) return applyFilters(SEED_UNITS, filters);
  const sb = await createClient();
  const { data, error } = await sb.from("units").select("*").eq("is_published", true);
  if (error || !data?.length) return applyFilters(SEED_UNITS, filters);
  return applyFilters(data as Unit[], filters);
}

export async function getFeaturedUnits(): Promise<Unit[]> {
  const all = await getUnits();
  const featured = all.filter((u) => u.is_featured);
  return (featured.length ? featured : all).slice(0, 3);
}

export async function getUnit(slug: string): Promise<Unit | null> {
  if (hasSupabase()) {
    const sb = await createClient();
    const { data } = await sb.from("units").select("*").eq("slug", slug).maybeSingle();
    if (data) return data as Unit;
  }
  return SEED_UNITS.find((u) => u.slug === slug) ?? null;
}

export async function getCities(): Promise<{ en: string; ar: string }[]> {
  const units = await getUnits();
  const map = new Map<string, string>();
  units.forEach((u) => map.set(u.city_en, u.city_ar));
  return [...map].map(([en, ar]) => ({ en, ar }));
}

export async function getTestimonials(): Promise<Testimonial[]> {
  if (!hasSupabase()) return SEED_TESTIMONIALS;
  const sb = await createClient();
  const { data } = await sb.from("testimonials").select("*").eq("is_published", true);
  return data?.length ? (data as Testimonial[]) : SEED_TESTIMONIALS;
}

export async function getFaqs(): Promise<Faq[]> {
  if (!hasSupabase()) return SEED_FAQS;
  const sb = await createClient();
  const { data } = await sb.from("faqs").select("*").order("sort");
  return data?.length ? (data as Faq[]) : SEED_FAQS;
}

export async function getBusyRanges(unitId: string) {
  if (!hasSupabase() || unitId.startsWith("seed-")) return [] as { check_in: string; check_out: string }[];
  const sb = await createClient();
  const { data } = await sb.rpc("unit_busy_ranges", { p_unit: unitId });
  return (data ?? []) as { check_in: string; check_out: string }[];
}
