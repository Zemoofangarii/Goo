import { getLocale, getTranslations } from "next-intl/server";
import { Pencil, Plus } from "lucide-react";
import { Link } from "@/i18n/routing";
import { createClient } from "@/lib/supabase/server";
import { deleteUnit } from "@/lib/admin-actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { money } from "@/lib/pricing";
import { t as pick } from "@/lib/i18n-fields";
import type { Unit } from "@/lib/types";

export default async function AdminUnits() {
  const t = await getTranslations("admin");
  const c = await getTranslations("common");
  const lc = await getLocale();
  const sb = await createClient();
  const { data } = await sb.from("units").select("*").order("created_at", { ascending: false });
  const units = (data ?? []) as Unit[];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="display text-5xl">{t("units")}</h1>
        <Link href="/admin/units/new" className="btn btn-primary"><Plus size={18} />{c("add")}</Link>
      </div>
      <div className="card mt-8 overflow-x-auto">
        {units.length ? (
          <table className="table-x">
            <thead>
              <tr>
                <th></th><th>{t("cols.unit")}</th><th>{t("unit.daily")}</th><th>{t("unit.monthly")}</th><th>{t("cols.status")}</th><th>{t("cols.actions")}</th>
              </tr>
            </thead>
            <tbody>
              {units.map((u) => (
                <tr key={u.id}>
                  <td className="w-20">
                    {u.images[0] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={u.images[0]} alt="" className="size-14 rounded-xl object-cover" />
                    )}
                  </td>
                  <td>
                    <div className="font-semibold">{pick(u as never, "title", lc)}</div>
                    <div className="text-xs text-muted">{pick(u as never, "district", lc)}, {pick(u as never, "city", lc)}</div>
                  </td>
                  <td>{money(u.price_daily, u.currency, lc)}</td>
                  <td>{money(u.price_monthly, u.currency, lc)}</td>
                  <td className="text-xs font-bold">
                    <span className={u.is_published ? "text-emerald-500" : "text-muted"}>{u.is_published ? t("unit.published") : "—"}</span>
                    {u.is_featured && <span className="ms-2 text-accent">★</span>}
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <Link href={`/admin/units/${u.id}`} className="btn btn-ghost btn-sm" aria-label={c("edit")}><Pencil size={14} /></Link>
                      <DeleteButton action={deleteUnit.bind(null, u.id)} message={t("unit.deleteConfirm")} label={c("delete")} />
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
