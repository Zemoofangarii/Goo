import { getTranslations } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import { deleteTestimonial, saveTestimonial } from "@/lib/admin-actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import type { Testimonial } from "@/lib/types";

function Fields({ x, t }: { x?: Testimonial; t: (k: string) => string }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {x && <input type="hidden" name="id" value={x.id} />}
      <div><label className="label">{t("cols.name")}</label><input name="name" required defaultValue={x?.name} className="field" /></div>
      <div><label className="label">{t("cols.rating")}</label><input name="rating" type="number" min={1} max={5} defaultValue={x?.rating ?? 5} className="field" dir="ltr" /></div>
      <div><label className="label">{t("cols.role")} (EN)</label><input name="role_en" defaultValue={x?.role_en} className="field" dir="ltr" /></div>
      <div><label className="label">{t("cols.role")} (AR)</label><input name="role_ar" defaultValue={x?.role_ar} className="field" dir="rtl" /></div>
      <div><label className="label">{t("cols.text")} (EN)</label><textarea name="text_en" required defaultValue={x?.text_en} className="field" dir="ltr" /></div>
      <div><label className="label">{t("cols.text")} (AR)</label><textarea name="text_ar" required defaultValue={x?.text_ar} className="field" dir="rtl" /></div>
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input type="checkbox" name="is_published" defaultChecked={x?.is_published ?? true} className="accent-[var(--accent)]" /> {t("unit.published")}
      </label>
    </div>
  );
}

export default async function AdminTestimonials() {
  const t = await getTranslations("admin");
  const c = await getTranslations("common");
  const sb = await createClient();
  const { data } = await sb.from("testimonials").select("*").order("created_at", { ascending: false });
  const rows = (data ?? []) as Testimonial[];
  const tt = t as unknown as (k: string) => string;

  return (
    <div>
      <h1 className="display text-5xl">{t("testimonials")}</h1>
      <details className="card mt-8 p-6" open={rows.length === 0}>
        <summary className="cursor-pointer font-bold text-accent">+ {c("add")}</summary>
        <form action={saveTestimonial} className="mt-5 grid gap-4">
          <Fields t={tt} />
          <button className="btn btn-primary w-fit">{c("save")}</button>
        </form>
      </details>
      <div className="mt-4 grid gap-3">
        {rows.map((x) => (
          <details key={x.id} className="card p-6">
            <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold">
              <span>{x.name} <span className="text-accent">{"★".repeat(x.rating)}</span></span>
              <span className="text-xs text-muted">{x.is_published ? t("unit.published") : "—"}</span>
            </summary>
            <form action={saveTestimonial} className="mt-5 grid gap-4">
              <Fields x={x} t={tt} />
              <button className="btn btn-primary w-fit">{c("save")}</button>
            </form>
            <div className="mt-3"><DeleteButton action={deleteTestimonial.bind(null, x.id)} message="?" label={c("delete")} /></div>
          </details>
        ))}
      </div>
    </div>
  );
}
