"use client";
import { useRouter } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";
import { Search } from "lucide-react";
import { useState } from "react";

export function SearchBar({ cities }: { cities: { en: string; ar: string }[] }) {
  const t = useTranslations("search");
  const locale = useLocale();
  const router = useRouter();
  const [city, setCity] = useState("");
  const [guests, setGuests] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const q = new URLSearchParams();
        if (city) q.set("city", city);
        if (guests) q.set("guests", guests);
        router.push(`/units${q.size ? `?${q}` : ""}` as never);
      }}
      className="glass grid gap-3 rounded-[2rem] p-3 sm:grid-cols-[1.2fr_1fr_auto] sm:items-end sm:rounded-full sm:ps-7"
    >
      <label className="block">
        <span className="label !mb-0">{t("where")}</span>
        <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full bg-transparent py-1.5 font-semibold outline-none">
          <option value="">{t("anywhere")}</option>
          {cities.map((c) => (
            <option key={c.en} value={c.en}>{locale === "ar" ? c.ar : c.en}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="label !mb-0">{t("guests")}</span>
        <select value={guests} onChange={(e) => setGuests(e.target.value)} className="w-full bg-transparent py-1.5 font-semibold outline-none">
          <option value="">—</option>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>{n}+</option>
          ))}
        </select>
      </label>
      <button className="btn btn-primary h-14 sm:px-8">
        <Search size={18} />
        {t("find")}
      </button>
    </form>
  );
}
