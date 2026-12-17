import { getLocale, getTranslations } from "next-intl/server";
import { Check, X } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { setBookingStatus } from "@/lib/admin-actions";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { money } from "@/lib/pricing";
import { t as pick } from "@/lib/i18n-fields";
import type { Booking } from "@/lib/types";

export default async function AdminBookings() {
  const t = await getTranslations("admin");
  const lc = await getLocale();
  const sb = await createClient();
  const { data } = await sb.from("bookings").select("*, units(title_en,title_ar,slug)").order("created_at", { ascending: false });
  const rows = (data ?? []) as Booking[];

  return (
    <div>
      <h1 className="display text-5xl">{t("bookings")}</h1>
      <div className="card mt-8 overflow-x-auto">
        {rows.length ? (
          <table className="table-x">
            <thead>
              <tr>
                <th>{t("cols.guest")}</th><th>{t("cols.unit")}</th><th>{t("cols.dates")}</th><th>{t("cols.total")}</th>
                <th>{t("cols.status")}</th><th>{t("cols.actions")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((b) => (
                <tr key={b.id}>
                  <td>
                    <div className="font-semibold">{b.name}</div>
                    <div className="text-xs text-muted" dir="ltr">{b.phone}{b.email ? ` · ${b.email}` : ""}</div>
                    {b.notes && <div className="mt-1 max-w-xs text-xs text-muted">“{b.notes}”</div>}
                  </td>
                  <td>{b.units ? pick(b.units as never, "title", lc) : "—"}<div className="text-xs text-muted">{b.guests} · {b.period_type}</div></td>
                  <td dir="ltr" className="whitespace-nowrap text-muted">{b.check_in} → {b.check_out}</td>
                  <td className="whitespace-nowrap font-semibold">{money(Number(b.total), "EGP", lc)}</td>
                  <td><StatusBadge status={b.status} /></td>
                  <td>
                    <div className="flex gap-2">
                      {b.status !== "confirmed" && (
                        <form action={setBookingStatus.bind(null, b.id, "confirmed")}>
                          <button className="btn btn-primary btn-sm" title={t("confirm")}><Check size={14} /></button>
                        </form>
                      )}
                      {b.status !== "cancelled" && (
                        <form action={setBookingStatus.bind(null, b.id, "cancelled")}>
                          <button className="btn btn-danger btn-sm" title={t("cancelBooking")}><X size={14} /></button>
                        </form>
                      )}
                    </div>
                  </td>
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
