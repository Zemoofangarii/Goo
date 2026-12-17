"use client";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SplitHeading } from "./SplitHeading";
import { SearchBar } from "./SearchBar";

const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false });

export function HeroSection({ cities, unitCount }: { cities: { en: string; ar: string }[]; unitCount: number }) {
  const t = useTranslations("hero");
  return (
    <section className="grain relative isolate flex min-h-dvh items-center overflow-hidden pt-28 pb-16">
      <div className="absolute inset-0 -z-10">
        <Hero3D />
        <div className="absolute inset-0 bg-linear-to-r from-bg via-bg/70 to-transparent rtl:bg-linear-to-l" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-bg to-transparent" />
      </div>

      <div className="container-x">
        <p className="eyebrow" data-reveal>{t("eyebrow")}</p>
        <h1 className="display mt-6 max-w-5xl text-[clamp(3rem,7vw,6.5rem)]">
          <SplitHeading text={t("title1")} />
          <br />
          <SplitHeading text={t("title2")} className="italic rtl:not-italic" wordClassName="text-gradient" delay={0.25} />
        </h1>
        <p className="mt-8 max-w-xl text-lg text-muted" data-reveal>{t("subtitle")}</p>

        <div className="mt-10 flex flex-wrap gap-3" data-reveal>
          <Link href="/units" className="btn btn-primary">
            {t("cta")}
            <ArrowRight size={18} className="rtl:rotate-180" />
          </Link>
          <Link href="/#how" className="btn btn-ghost">{t("cta2")}</Link>
        </div>

        <div className="mt-16 max-w-3xl" data-reveal>
          <SearchBar cities={cities} />
        </div>

        <dl className="mt-12 flex flex-wrap gap-x-14 gap-y-6" data-reveal>
          {[
            { v: unitCount, s: "", l: t("stat1") },
            { v: 1800, s: "+", l: t("stat2") },
            { v: 4.9, s: "", l: t("stat3") },
          ].map((s) => (
            <div key={s.l}>
              <dt className="display text-5xl">
                {s.v === 4.9 ? <span>4.9</span> : <span data-count={s.v} data-suffix={s.s}>{s.v}{s.s}</span>}
              </dt>
              <dd className="mt-1 text-sm text-muted">{s.l}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="absolute bottom-6 start-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs text-muted md:flex rtl:translate-x-1/2">
        {t("scroll")}
        <ChevronDown size={16} className="animate-bounce" />
      </div>
    </section>
  );
}
