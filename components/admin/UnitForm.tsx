import { getTranslations } from "next-intl/server";
import { AMENITIES } from "@/lib/config";
import { saveUnit } from "@/lib/admin-actions";
import type { Unit } from "@/lib/types";
import { Link } from "@/i18n/routing";
import { TranslatedField } from "./TranslatedField";
import { LocationFields } from "./LocationFields";
import { ImageUploader } from "./ImageUploader";

function F({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label className="label">{label}</label>
      {children}
    </div>
  );
}

export async function UnitForm({ unit }: { unit?: Unit }) {
  const t = await getTranslations("admin.unit");
  const c = await getTranslations("common");
  const am = await getTranslations("amenities");

  return (
    <form action={saveUnit} className="grid gap-8">
      {unit && <input type="hidden" name="id" value={unit.id} />}

      <section className="card grid gap-4 p-6 sm:grid-cols-2">
        <TranslatedField slug={{ name: "slug", label: t("slug"), defaultValue: unit?.slug, editLabel: t("editSlug"), hint: t("slugHint") }} arName="title_ar" enName="title_en" arLabel={t("titleAr")} enLabel={t("titleEn")} arDefault={unit?.title_ar} enDefault={unit?.title_en} required autoLabel={t("translating")} failLabel={t("translateFail")} retranslate={t("translate")} />
        <TranslatedField multiline arName="description_ar" enName="description_en" arLabel={t("descAr")} enLabel={t("descEn")} arDefault={unit?.description_ar} enDefault={unit?.description_en} autoLabel={t("translating")} failLabel={t("translateFail")} retranslate={t("translate")} />
        <LocationFields
          initial={{ cityEn: unit?.city_en, cityAr: unit?.city_ar, districtEn: unit?.district_en, districtAr: unit?.district_ar }}
          labels={{
            city: t("city"), district: t("district"), selectCity: t("selectCity"), selectDistrict: t("selectDistrict"),
            searchCity: t("searchCity"), searchDistrict: t("searchDistrict"), noResults: t("noResults"),
            useCustom: t.raw("useCustom") as string, pickCityFirst: t("pickCityFirst"),
          }}
        />
      </section>

      <section className="card grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4">
        <F label={t("daily")}><input name="price_daily" type="number" min={0} step="1" required defaultValue={unit?.price_daily ?? 0} className="field" dir="ltr" /></F>
        <F label={t("weekly")}><input name="price_weekly" type="number" min={0} step="1" required defaultValue={unit?.price_weekly ?? 0} className="field" dir="ltr" /></F>
        <F label={t("monthly")}><input name="price_monthly" type="number" min={0} step="1" required defaultValue={unit?.price_monthly ?? 0} className="field" dir="ltr" /></F>
        <F label={t("currency")}>
          <input type="hidden" name="currency" value="EGP" />
          <input readOnly value="LE" aria-readonly className="field cursor-not-allowed opacity-70" dir="ltr" />
        </F>
        <F label={t("bedrooms")}><input name="bedrooms" type="number" min={0} required defaultValue={unit?.bedrooms ?? 1} className="field" dir="ltr" /></F>
        <F label={t("bathrooms")}><input name="bathrooms" type="number" min={0} required defaultValue={unit?.bathrooms ?? 1} className="field" dir="ltr" /></F>
        <F label={t("guests")}><input name="guests" type="number" min={1} required defaultValue={unit?.guests ?? 2} className="field" dir="ltr" /></F>
        <F label={t("area")}><input name="area_sqm" type="number" min={1} required defaultValue={unit?.area_sqm ?? 60} className="field" dir="ltr" /></F>
        <F label={t("floor")}><input name="floor" type="number" defaultValue={unit?.floor ?? ""} className="field" dir="ltr" /></F>
      </section>

      <section className="card p-6">
        <h3 className="label">{t("amenities")}</h3>
        <div className="mt-2 grid gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {AMENITIES.map((a) => (
            <label key={a} className="flex cursor-pointer items-center gap-3 rounded-xl border border-line px-4 py-2.5 text-sm has-[:checked]:border-accent has-[:checked]:bg-accent/10">
              <input type="checkbox" name="amenities" value={a} defaultChecked={unit?.amenities.includes(a)} className="accent-[var(--accent)]" />
              {am(a)}
            </label>
          ))}
        </div>
      </section>

      <section className="card grid gap-4 p-6">
        <h3 className="label !mb-0">{t("images")}</h3>
        <ImageUploader
          initial={unit?.images ?? []}
          labels={{ add: t("upload"), hint: t("uploadHint"), cover: t("cover"), remove: t("remove"), urls: t("imageUrls"), urlsPlaceholder: "https://…" }}
        />
      </section>

      <div className="flex flex-wrap items-center gap-6">
        <label className="flex items-center gap-2 font-semibold">
          <input type="checkbox" name="is_published" defaultChecked={unit?.is_published ?? true} className="accent-[var(--accent)]" /> {t("published")}
        </label>
        <label className="flex items-center gap-2 font-semibold">
          <input type="checkbox" name="is_featured" defaultChecked={unit?.is_featured} className="accent-[var(--accent)]" /> {t("featured")}
        </label>
        <div className="ms-auto flex gap-3">
          <Link href="/admin/units" className="btn btn-ghost">{c("cancel")}</Link>
          <button className="btn btn-primary">{c("save")}</button>
        </div>
      </div>
    </form>
  );
}
