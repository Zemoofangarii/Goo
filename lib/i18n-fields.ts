/** Pick `field_en` / `field_ar` from a bilingual DB row. */
export function t<T extends Record<string, unknown>>(
  row: T,
  field: string,
  locale: string,
): string {
  const v = row[`${field}_${locale === "ar" ? "ar" : "en"}`];
  const fallback = row[`${field}_en`];
  return String(v || fallback || "");
}
