import type { Unit } from "./types";

export type Period = "daily" | "weekly" | "monthly";

export const nightsBetween = (from: string, to: string) => {
  if (!from || !to) return 0;
  const ms = new Date(to).getTime() - new Date(from).getTime();
  return Math.max(0, Math.round(ms / 86400000));
};

export const periodFor = (nights: number): Period =>
  nights >= 28 ? "monthly" : nights >= 7 ? "weekly" : "daily";

/** Weekly / monthly rates are pro-rated per night once the stay is long enough. */
export function quote(
  u: Pick<Unit, "price_daily" | "price_weekly" | "price_monthly">,
  nights: number,
) {
  const period = periodFor(nights);
  const perNight =
    period === "monthly" && u.price_monthly
      ? u.price_monthly / 30
      : period === "weekly" && u.price_weekly
        ? u.price_weekly / 7
        : u.price_daily;
  return { period, nights, perNight, total: Math.round(perNight * nights) };
}

export const money = (n: number, currency: string, locale: string) =>
  new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(n);
