import { getLocale, getTranslations } from "next-intl/server";
import { getCities, getUnits } from "@/lib/data";
import { UnitCard } from "@/components/UnitCard";
import { Link } from "@/i18n/routing";
import type { UnitFilters } from "@/lib/types";

export default async function UnitsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const sp = await searchParams;
  const t = await getTranslations("units");
  const c = await getTranslations("common");
  const lc = await getLocale();

  const num = (v?: string) => (v && Number(v) > 0 ? Number(v) : undefined);
  const filters: UnitFilters = {
    city: sp.city || undefined,
    bedrooms: num(sp.beds),
    guests: num(sp.guests),
    min: num(sp.min),
    max: num(sp.max),
    sort: (["price_asc", "price_desc"].includes(sp.sort ?? "") ? sp.sort : "new") as UnitFilters["sort"],
  };
  const [units, cities] = await Promise.all([getUnits(filters), getCities()]);

  return (
    <div className="container-x pt-36">
      <p className="eyebrow">{t("eyebrow")}</p>
      <h1 className="display mt-4 text-6xl md:text-7xl">{t("title")}</h1>
      <p className="mt-4 text-lg text-muted">{t("subtitle")}</p>

      <form className="card mt-10 grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-[repeat(5,1fr)_auto] lg:items-end">
        <div>
          <label className="label">{t("city")}</label>
          <select name="city" defaultValue={sp.city ?? ""} className="field">
            <option value="">{c("all")}</option>
            {cities.map((x) => <option key={x.en} value={x.en}>{lc === "ar" ? x.ar : x.en}</option>)}
          </select>
        </div>
        <div>
          <label className="label">{t("beds")}</label>
          <select name="beds" defaultValue={sp.beds ?? ""} className="field">
            <option value="">{c("any")}</option>
            {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}+</option>)}
          </select>
        </div>
        <div>
          <label className="label">{t("guests")}</label>
          <select name="guests" defaultValue={sp.guests ?? ""} className="field">
            <option value="">{c("any")}</option>
            {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}+</option>)}
          </select>
        </div>
        <div>
          <label className="label">{t("max")}</label>
          <input name="max" type="number" min={0} step={100} defaultValue={sp.max ?? ""} className="field" dir="ltr" />
        </div>
        <div>
          <label className="label">{t("sort")}</label>
          <select name="sort" defaultValue={sp.sort ?? "new"} className="field">
            <option value="new">{t("sortNew")}</option>
            <option value="price_asc">{t("sortAsc")}</option>
            <option value="price_desc">{t("sortDesc")}</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-primary">{t("apply")}</button>
          <Link href="/units" className="btn btn-ghost">{c("reset")}</Link>
        </div>
      </form>

      <p className="mt-8 text-sm font-semibold text-muted">{t("found", { count: units.length })}</p>

      {units.length ? (
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {units.map((u) => <UnitCard key={u.id} unit={u} />)}
        </div>
      ) : (
        <div className="card mt-6 p-16 text-center text-muted">{t("none")}</div>
      )}
    </div>
  );
}
