"use client";

import { useMemo, useState } from "react";
import { useLocale } from "next-intl";
import { EGYPT_CITIES, type EgyptCity } from "@/lib/egypt-cities";
import { EGYPT_DISTRICTS } from "@/lib/egypt-districts";
import { CustomSelect } from "./CustomSelect";

type L = { city: string; district: string; selectCity: string; selectDistrict: string; searchCity: string; searchDistrict: string; noResults: string; useCustom: string; pickCityFirst: string };

/**
 * City + district pickers. District options depend on the chosen city and
 * the user can type a district that is not in the list. Submits
 * city_en / city_ar / district_en / district_ar (what the DB stores).
 */
export function LocationFields({
  initial, labels,
}: { initial: { cityEn?: string; cityAr?: string; districtEn?: string; districtAr?: string }; labels: L }) {
  const locale = useLocale();
  const ar = locale === "ar";

  const cities: EgyptCity[] = useMemo(
    () =>
      initial.cityEn && !EGYPT_CITIES.some((c) => c.en === initial.cityEn)
        ? [{ en: initial.cityEn, ar: initial.cityAr || initial.cityEn }, ...EGYPT_CITIES]
        : EGYPT_CITIES,
    [initial.cityEn, initial.cityAr],
  );

  const [cityEn, setCityEn] = useState(initial.cityEn ?? "");
  const [district, setDistrict] = useState<EgyptCity | null>(
    initial.districtEn ? { en: initial.districtEn, ar: initial.districtAr || initial.districtEn } : null,
  );

  const city = cities.find((c) => c.en === cityEn);
  const districts: EgyptCity[] = useMemo(() => {
    const base = EGYPT_DISTRICTS[cityEn] ?? [];
    // keep a previously saved district selectable even if it is not in the list
    return district && !base.some((d) => d.en === district.en) ? [district, ...base] : base;
  }, [cityEn, district]);

  function pickDistrict(v: string) {
    const known = districts.find((d) => d.en === v);
    // custom entry: we can only store what was typed, in both languages
    setDistrict(known ?? { en: v, ar: v });
  }

  return (
    <>
      <div>
        <label className="label">{labels.city}</label>
        <CustomSelect
          required
          value={cityEn}
          onChange={(v) => { setCityEn(v); setDistrict(null); }}
          placeholder={labels.selectCity}
          searchPlaceholder={labels.searchCity}
          emptyText={labels.noResults}
          options={cities.map((c) => ({ value: c.en, label: ar ? c.ar : c.en, search: `${c.en} ${c.ar}` }))}
        />
        <input type="hidden" name="city_en" value={city?.en ?? ""} />
        <input type="hidden" name="city_ar" value={city?.ar ?? ""} />
      </div>

      <div>
        <label className="label">{labels.district}</label>
        <CustomSelect
          allowCustom
          disabled={!cityEn}
          value={district?.en ?? ""}
          onChange={pickDistrict}
          placeholder={cityEn ? labels.selectDistrict : labels.pickCityFirst}
          searchPlaceholder={labels.searchDistrict}
          emptyText={labels.noResults}
          customLabel={(q) => labels.useCustom.replace("{q}", q)}
          options={districts.map((d) => ({ value: d.en, label: ar ? d.ar : d.en, search: `${d.en} ${d.ar}` }))}
        />
        <input type="hidden" name="district_en" value={district?.en ?? ""} />
        <input type="hidden" name="district_ar" value={district?.ar ?? ""} />
      </div>
    </>
  );
}
