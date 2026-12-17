import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { ArrowRight, CalendarCheck, Clock, Gem, KeyRound, MessageCircle, Send, ShieldCheck, Star, Wallet } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { UnitCard } from "@/components/UnitCard";
import { getCities, getFaqs, getFeaturedUnits, getTestimonials, getUnits } from "@/lib/data";
import { t as pick } from "@/lib/i18n-fields";

export default async function Home() {
  const [featured, cities, tests, faqs, all] = await Promise.all([
    getFeaturedUnits(), getCities(), getTestimonials(), getFaqs(), getUnits(),
  ]);
  const tp = await getTranslations("periods");
  const tf = await getTranslations("featured");
  const th = await getTranslations("how");
  const tw = await getTranslations("why");
  const tt = await getTranslations("testimonials");
  const tq = await getTranslations("faq");
  const tc = await getTranslations("cta");
  const c = await getTranslations("common");
  const lc = await getLocale();

  // Best discount vs. the daily rate, computed from real unit prices.
  const best = (per: "price_weekly" | "price_monthly", nights: number) => {
    const s = Math.max(0, ...all.filter((u) => u.price_daily > 0 && u[per] > 0).map((u) => 1 - u[per] / (u.price_daily * nights)));
    return s > 0 ? `${Math.round(s * 100)}%` : null;
  };
  const periods = [
    { k: "daily", icon: Clock, range: "1–6", save: null },
    { k: "weekly", icon: CalendarCheck, range: "7–27", save: best("price_weekly", 7) },
    { k: "monthly", icon: KeyRound, range: "28+", save: best("price_monthly", 30) },
  ] as const;

  const steps = [
    { icon: CalendarCheck, t: th("s1t"), d: th("s1d") },
    { icon: Send, t: th("s2t"), d: th("s2d") },
    { icon: KeyRound, t: th("s3t"), d: th("s3d") },
  ];
  const why = [
    { icon: ShieldCheck, t: tw("f1t"), d: tw("f1d") },
    { icon: Wallet, t: tw("f2t"), d: tw("f2d") },
    { icon: MessageCircle, t: tw("f3t"), d: tw("f3d") },
    { icon: Gem, t: tw("f4t"), d: tw("f4d") },
  ];
  const marquee = [...cities, ...cities, ...cities, ...cities];

  return (
    <>
      <HeroSection cities={cities} unitCount={all.length} />

      {/* city marquee */}
      <div className="overflow-hidden border-y border-line py-6" aria-hidden>
        <div className="marquee-track display gap-12 text-5xl text-muted/50">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-12">
              {lc === "ar" ? m.ar : m.en}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* periods */}
      <section className="container-x pt-32">
        <div className="max-w-2xl">
          <p className="eyebrow" data-reveal>{tp("eyebrow")}</p>
          <h2 className="display mt-4 text-5xl md:text-6xl" data-reveal>{tp("title")}</h2>
          <p className="mt-5 text-lg text-muted" data-reveal>{tp("subtitle")}</p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {periods.map((p) => (
            <div key={p.k} data-reveal className="card group relative overflow-hidden p-8 transition duration-500 hover:-translate-y-1.5 hover:border-accent/60">
              <div className="absolute -end-10 -top-10 size-40 rounded-full bg-accent/10 blur-2xl transition group-hover:bg-accent/25" />
              <p.icon className="text-accent" size={30} />
              <h3 className="display mt-8 text-4xl">{tp(p.k)}</h3>
              <p className="mt-1 text-sm font-semibold text-accent">
                {p.range} {c("nights")}
              </p>
              <p className="mt-4 text-muted">{tp(`${p.k}Desc`)}</p>
              {p.save && <span className="mt-6 inline-block rounded-full bg-accent/15 px-3 py-1 text-xs font-bold text-accent">{tp("save")} {p.save}</span>}
            </div>
          ))}
        </div>
      </section>

      {/* featured */}
      <section className="container-x pt-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow" data-reveal>{tf("eyebrow")}</p>
            <h2 className="display mt-4 text-5xl md:text-6xl" data-reveal>{tf("title")}</h2>
            <p className="mt-5 text-lg text-muted" data-reveal>{tf("subtitle")}</p>
          </div>
          <Link href="/units" className="btn btn-ghost" data-reveal>
            {c("viewAll")} <ArrowRight size={16} className="rtl:rotate-180" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((u) => <UnitCard key={u.id} unit={u} />)}
        </div>
      </section>

      {/* how */}
      <section id="how" className="container-x scroll-mt-24 pt-32">
        <p className="eyebrow" data-reveal>{th("eyebrow")}</p>
        <h2 className="display mt-4 max-w-3xl text-5xl md:text-6xl" data-reveal>{th("title")}</h2>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={i} data-reveal className="card relative p-8">
              <span className="display absolute end-6 top-4 text-8xl text-accent/15">{i + 1}</span>
              <span className="grid size-14 place-items-center rounded-2xl bg-accent/15 text-accent"><s.icon size={26} /></span>
              <h3 className="display mt-8 text-3xl">{s.t}</h3>
              <p className="mt-3 text-muted">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* why — dark band */}
      <section className="relative mt-32 overflow-hidden bg-[#0b0a09] py-28 text-[#f4efe6]">
        <div className="absolute -start-32 top-0 size-[32rem] rounded-full bg-[#e0b25e]/10 blur-3xl" data-parallax="-20" />
        <div className="container-x relative">
          <p className="eyebrow !text-[#e0b25e]" data-reveal>{tw("eyebrow")}</p>
          <h2 className="display mt-4 max-w-3xl text-5xl md:text-6xl" data-reveal>{tw("title")}</h2>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w) => (
              <div key={w.t} data-reveal className="bg-[#0f0d0b] p-8 transition hover:bg-[#17140f]">
                <w.icon className="text-[#e0b25e]" size={28} />
                <h3 className="mt-8 text-xl font-bold">{w.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#a39a8c]">{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* testimonials */}
      <section className="container-x pt-32">
        <p className="eyebrow" data-reveal>{tt("eyebrow")}</p>
        <h2 className="display mt-4 text-5xl md:text-6xl" data-reveal>{tt("title")}</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {tests.slice(0, 3).map((x) => (
            <figure key={x.id} data-reveal className="card flex flex-col p-8">
              <div className="flex gap-1 text-accent">
                {Array.from({ length: x.rating }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <blockquote className="mt-5 flex-1 text-lg leading-relaxed">“{pick(x as never, "text", lc)}”</blockquote>
              <figcaption className="mt-8 border-t border-line pt-4">
                <div className="font-bold">{x.name}</div>
                <div className="text-sm text-muted">{pick(x as never, "role", lc)}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* faq */}
      <section id="faq" className="container-x scroll-mt-24 pt-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow" data-reveal>{tq("eyebrow")}</p>
            <h2 className="display mt-4 text-5xl md:text-6xl" data-reveal>{tq("title")}</h2>
            <p className="mt-5 text-muted" data-reveal>{tq("subtitle")}</p>
          </div>
          <div className="grid gap-3">
            {faqs.map((f) => (
              <details key={f.id} data-reveal className="card group px-6 py-5 open:border-accent/50">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
                  {pick(f as never, "q", lc)}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-accent transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 leading-relaxed text-muted">{pick(f as never, "a", lc)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* cta */}
      <section className="container-x pt-32">
        <div className="grain relative overflow-hidden rounded-[2.5rem] bg-linear-to-br from-accent-2 to-accent p-10 text-accent-ink md:p-20" data-reveal>
          <h2 className="display max-w-2xl text-5xl md:text-7xl">{tc("title")}</h2>
          <p className="mt-5 max-w-lg text-lg opacity-80">{tc("subtitle")}</p>
          <Link href="/units" className="btn mt-10 bg-[#15120e] text-[#f4efe6] hover:scale-105">
            {tc("button")} <ArrowRight size={18} className="rtl:rotate-180" />
          </Link>
        </div>
      </section>
    </>
  );
}
