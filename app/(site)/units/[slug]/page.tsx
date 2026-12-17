import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, getLocale } from "next-intl/server";
import { BedDouble, Bath, Users, Ruler, Building2, MapPin, Wifi, Wind, CookingPot, WashingMachine, CarFront, Tv, Sun, Waves, Dumbbell, ShieldCheck, ArrowUpDown, Laptop, MessageCircle } from "lucide-react";
import { Gallery } from "@/components/Gallery";
import { BookingForm } from "@/components/BookingForm";
import { Link } from "@/i18n/routing";
import { getBusyRanges, getUnit } from "@/lib/data";
import { t as pick } from "@/lib/i18n-fields";
import { money } from "@/lib/pricing";
import { SITE } from "@/lib/config";

const ICONS = {
  wifi: Wifi, ac: Wind, kitchen: CookingPot, washer: WashingMachine, parking: CarFront, tv: Tv, balcony: Sun,
  pool: Waves, gym: Dumbbell, security: ShieldCheck, elevator: ArrowUpDown, workspace: Laptop,
} as const;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const u = await getUnit(slug);
  return u ? { title: pick(u as never, "title", locale), description: pick(u as never, "description", locale).slice(0, 155) } : {};
}

export default async function UnitPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = await getLocale();
  const unit = await getUnit(slug);
  if (!unit) notFound();
  const busy = await getBusyRanges(unit.id);
  const t = await getTranslations("unit");
  const c = await getTranslations("common");
  const am = await getTranslations("amenities");
  const p = await getTranslations("periods");

  const title = pick(unit as never, "title", locale);
  const place = `${pick(unit as never, "district", locale)}, ${pick(unit as never, "city", locale)}`;
  const facts = [
    { i: BedDouble, v: unit.bedrooms, l: c("bedrooms") },
    { i: Bath, v: unit.bathrooms, l: c("bathrooms") },
    { i: Users, v: unit.guests, l: c("guests") },
    { i: Ruler, v: `${unit.area_sqm} ${c("sqm")}`, l: "" },
    ...(unit.floor != null ? [{ i: Building2, v: unit.floor, l: c("floor") }] : []),
  ];
  const rates = [
    { k: "daily", v: unit.price_daily, per: c("perNight") },
    { k: "weekly", v: unit.price_weekly, per: c("perWeek") },
    { k: "monthly", v: unit.price_monthly, per: c("perMonth") },
  ] as const;

  return (
    <div className="container-x pt-32">
      <Link href="/units" className="text-sm font-semibold text-muted hover:text-accent">← {c("back")}</Link>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display text-5xl md:text-7xl">{title}</h1>
          <p className="mt-3 flex items-center gap-2 text-muted"><MapPin size={16} className="text-accent" />{place}</p>
        </div>
        <a
          href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(title)}`}
          target="_blank" rel="noreferrer" className="btn btn-ghost"
        >
          <MessageCircle size={18} /> {t("whatsapp")}
        </a>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="grid gap-12">
          <Gallery images={unit.images} alt={title} />

          <div className="flex flex-wrap gap-3" data-reveal>
            {facts.map((f, i) => (
              <div key={i} className="card flex items-center gap-3 px-5 py-3">
                <f.i size={20} className="text-accent" />
                <span className="font-bold">{f.v}</span>
                <span className="text-sm text-muted">{f.l}</span>
              </div>
            ))}
          </div>

          <section data-reveal>
            <h2 className="display text-4xl">{t("about")}</h2>
            <p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-muted">{pick(unit as never, "description", locale)}</p>
          </section>

          <section data-reveal>
            <h2 className="display text-4xl">{t("rates")}</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {rates.map((r) => (
                <div key={r.k} className="card p-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-accent">{p(r.k)}</div>
                  <div className="display mt-2 text-3xl">{money(r.v, unit.currency, locale)}</div>
                  <div className="text-sm text-muted">{r.per}</div>
                </div>
              ))}
            </div>
          </section>

          <section data-reveal>
            <h2 className="display text-4xl">{t("amenities")}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {unit.amenities.map((a) => {
                const Icon = ICONS[a as keyof typeof ICONS] ?? ShieldCheck;
                return (
                  <li key={a} className="flex items-center gap-3 rounded-2xl border border-line px-4 py-3">
                    <Icon size={18} className="text-accent" />
                    {am.has(a) ? am(a) : a}
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <BookingForm unit={unit} busy={busy} />
        </aside>
      </div>
    </div>
  );
}
