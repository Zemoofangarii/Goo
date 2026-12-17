"use client";
import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Languages } from "lucide-react";
import { setLocale } from "@/lib/actions";

/** Saves the choice in a cookie and re-renders the current page — the URL never changes. */
export function LocaleSwitcher() {
  const locale = useLocale();
  const t = useTranslations("common");
  const [pending, start] = useTransition();
  const next = locale === "ar" ? "en" : "ar";

  return (
    <button
      type="button"
      aria-label={t("language")}
      disabled={pending}
      onClick={() => start(() => setLocale(next))}
      className="flex h-10 items-center gap-2 rounded-full border border-line px-3 text-sm font-semibold transition hover:bg-surface-2 disabled:opacity-60"
    >
      <Languages size={16} />
      {next === "ar" ? "العربية" : "EN"}
    </button>
  );
}
