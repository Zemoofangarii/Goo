import { getLocale, getTranslations } from "next-intl/server";
import { hasSupabase } from "@/lib/config";
import { createClient } from "@/lib/supabase/server";
import { money } from "@/lib/pricing";
import { t as pick } from "@/lib/i18n-fields";
import type { Booking } from "@/lib/types";
import { Link } from "@/i18n/routing";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default async function AdminHome() {
  const t = await getTranslations("admin");
  const lc = await getLocale();
  if (!hasSupabase()) return null;

  const sb = await createClient();
  const [units, bookings, inbox, recent] = await Promise.all([
    sb.from("units").select("id", { count: "exact", head: true }),
    sb.from("bookings").select("status,total"),
    sb.from("inquiries").select("id", { count: "exact", head: true }).eq("is_read", false),
    sb.from("bookings").select("*, units(title_en,title_ar,slug)").order("created_at", { ascending: false }).limit(6),
  ]);
  const rows = (bookings.data ?? []) as Pick<Booking, "status" | "total">[];
  const confirmed = rows.filter((r) => r.status === "confirmed");
  const stats = [
    { l: t("stats.units"), v: String(units.count ?? 0) },
    { l: t("stats.pending"), v: String(rows.filter((r) => r.status === "pending").length) },
    { l: t("stats.confirmed"), v: String(confirmed.length) },
    { l: t("stats.messages"), v: String(inbox.count ?? 0) },
    { l: t("stats.revenue"), v: money(confirmed.reduce((s, r) => s + Number(r.total), 0), "EGP", lc) },
  ];
  const list = (recent.data ?? []) as Booking[];

  return (
    <div>
      <h1 className="display text-5xl">{t("welcome")}</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((s) => (
          <div key={s.l} className="card p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-muted">{s.l}</div>
            <div className="display mt-2 text-4xl">{s.v}</div>
          </div>
        ))}
      </div>

      <div className="card mt-8 overflow-x-auto">
        <div className="flex items-center justify-between p-5">
          <h2 className="display text-3xl">{t("recent")}</h2>
          <Link href="/admin/bookings" className="btn btn-ghost btn-sm">{t("bookings")}</Link>
        </div>
        {list.length ? (
          <table className="table-x">
            <thead>
              <tr>
                <th>{t("cols.guest")}</th><th>{t("cols.unit")}</th><th>{t("cols.dates")}</th><th>{t("cols.total")}</th><th>{t("cols.status")}</th>
              </tr>
            </thead>
            <tbody>
              {list.map((b) => (
                <tr key={b.id}>
                  <td className="font-semibold">{b.name}</td>
                  <td>{b.units ? pick(b.units as never, "title", lc) : "—"}</td>
                  <td dir="ltr" className="text-muted">{b.check_in} → {b.check_out}</td>
                  <td>{money(Number(b.total), "EGP", lc)}</td>
                  <td><StatusBadge status={b.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="p-10 text-center text-muted">{t("empty")}</p>
        )}
      </div>
    </div>
  );
}
