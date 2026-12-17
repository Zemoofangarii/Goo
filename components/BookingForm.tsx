"use client";
import { useActionState, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { CheckCircle2 } from "lucide-react";
import { createBooking } from "@/lib/actions";
import { money, nightsBetween, quote } from "@/lib/pricing";
import type { Unit } from "@/lib/types";

const iso = (d: Date) => d.toISOString().slice(0, 10);

export function BookingForm({ unit, busy }: { unit: Unit; busy: { check_in: string; check_out: string }[] }) {
  const t = useTranslations("unit");
  const c = useTranslations("common");
  const p = useTranslations("periods");
  const locale = useLocale();
  const today = iso(new Date());
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [state, action, pending] = useActionState(createBooking, null);

  const nights = nightsBetween(from, to);
  const q = useMemo(() => (nights > 0 ? quote(unit, nights) : null), [unit, nights]);
  const clash = busy.some((b) => from && to && from < b.check_out && to > b.check_in);

  if (state?.ok) {
    return (
      <div className="card grid gap-3 p-8 text-center">
        <CheckCircle2 className="mx-auto text-accent" size={44} />
        <p className="font-semibold">{t("success")}</p>
      </div>
    );
  }

  return (
    <form action={action} className="card grid gap-4 p-6 sm:p-8">
      <h3 className="display text-3xl">{t("bookTitle")}</h3>
      <input type="hidden" name="unit_id" value={unit.id} />
      <input type="hidden" name="slug" value={unit.slug} />

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label" htmlFor="ci">{t("checkIn")}</label>
          <input id="ci" name="check_in" type="date" required min={today} value={from}
            onChange={(e) => { setFrom(e.target.value); if (to && e.target.value >= to) setTo(""); }} className="field" />
        </div>
        <div>
          <label className="label" htmlFor="co">{t("checkOut")}</label>
          <input id="co" name="check_out" type="date" required min={from || today} value={to}
            onChange={(e) => setTo(e.target.value)} className="field" />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="g">{t("guests")}</label>
        <select id="g" name="guests" className="field" defaultValue={Math.min(2, unit.guests)}>
          {Array.from({ length: unit.guests }, (_, i) => i + 1).map((n) => <option key={n}>{n}</option>)}
        </select>
      </div>

      <div className="rounded-2xl bg-surface-2 p-4 text-sm" aria-live="polite">
        {q ? (
          <div className="grid gap-1.5">
            <div className="flex justify-between text-muted">
              <span>{nights} {nights === 1 ? c("night") : c("nights")} · {money(q.perNight, unit.currency, locale)}</span>
              <span className="font-semibold text-accent">{t("applied", { period: p(q.period) })}</span>
            </div>
            <div className="flex items-end justify-between border-t border-line pt-2">
              <span className="font-semibold">{t("total")}</span>
              <span className="display text-3xl">{money(q.total, unit.currency, locale)}</span>
            </div>
          </div>
        ) : (
          <span className="text-muted">{t("selectDates")}</span>
        )}
      </div>
      {clash && <p className="text-sm font-semibold text-red-500">{t("busy")}</p>}

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="n">{t("name")}</label>
          <input id="n" name="name" required minLength={2} className="field" autoComplete="name" />
        </div>
        <div>
          <label className="label" htmlFor="ph">{t("phone")}</label>
          <input id="ph" name="phone" type="tel" required minLength={7} className="field" dir="ltr" autoComplete="tel" />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="em">{t("email")} <span className="font-normal">({c("optional")})</span></label>
        <input id="em" name="email" type="email" className="field" dir="ltr" autoComplete="email" />
      </div>
      <div>
        <label className="label" htmlFor="no">{t("notes")}</label>
        <textarea id="no" name="notes" className="field !min-h-20" />
      </div>

      {state?.error && <p className="text-sm font-semibold text-red-500">{t(state.error === "busy" ? "busy" : state.error === "invalid" ? "invalid" : "error")}</p>}
      <button className="btn btn-primary w-full" disabled={pending || clash || !q}>
        {pending ? c("loading") : t("request")}
      </button>
    </form>
  );
}
