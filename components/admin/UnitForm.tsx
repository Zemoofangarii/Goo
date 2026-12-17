import { getTranslations } from "next-intl/server";
import { AMENITIES } from "@/lib/config";
import { saveUnit } from "@/lib/admin-actions";
import type { Unit } from "@/lib/types";
import { Link } from "@/i18n/routing";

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
        <F label={t("titleEn")}><input name="title_en" required defaultValue={unit?.title_en} className="field" dir="ltr" /></F>
        <F label={t("titleAr")}><input name="title_ar" required defaultValue={unit?.title_ar} className="field" dir="rtl" /></F>
        <F label={t("slug")} className="sm:col-span-2">
          <input name="slug" defaultValue={unit?.slug} className="field" dir="ltr" placeholder="skyline-studio-new-cairo (auto from English title if empty)" />
        </F>
        <F label={t("descEn")}><textarea name="description_en" defaultValue={unit?.description_en} className="field" dir="ltr" /></F>
        <F label={t("descAr")}><textarea name="description_ar" defaultValue={unit?.description_ar} className="field" dir="rtl" /></F>
        <F label={t("cityEn")}><input name="city_en" defaultValue={unit?.city_en} className="field" dir="ltr" /></F>
        <F label={t("cityAr")}><input name="city_ar" defaultValue={unit?.city_ar} className="field" dir="rtl" /></F>
        <F label={t("districtEn")}><input name="district_en" defaultValue={unit?.district_en} className="field" dir="ltr" /></F>
        <F label={t("districtAr")}><input name="district_ar" defaultValue={unit?.district_ar} className="field" dir="rtl" /></F>
      </section>

      <section className="card grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4">
        <F label={t("daily")}><input name="price_daily" type="number" min={0} step="1" required defaultValue={unit?.price_daily ?? 0} className="field" dir="ltr" /></F>
        <F label={t("weekly")}><input name="price_weekly" type="number" min={0} step="1" required defaultValue={unit?.price_weekly ?? 0} className="field" dir="ltr" /></F>
        <F label={t("monthly")}><input name="price_monthly" type="number" min={0} step="1" required defaultValue={unit?.price_monthly ?? 0} className="field" dir="ltr" /></F>
        <F label={t("currency")}><input name="currency" maxLength={3} placeholder="EGP" defaultValue={unit?.currency ?? "EGP"} className="field uppercase" dir="ltr" /></F>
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
        {unit && unit.images.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {unit.images.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" className="size-20 rounded-xl object-cover" />
            ))}
          </div>
        )}
        <F label={t("imageUrls")}>
          <textarea name="image_urls" defaultValue={unit?.images.join("\n")} className="field !min-h-28 font-mono text-xs" dir="ltr" />
        </F>
        <F label={t("upload")}>
          <input name="files" type="file" accept="image/*" multiple className="field !py-2.5" />
        </F>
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
