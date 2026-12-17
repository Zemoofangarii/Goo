import { getTranslations, getLocale } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import { deleteFaq, saveFaq } from "@/lib/admin-actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import type { Faq } from "@/lib/types";

function Fields({ x, t }: { x?: Faq; t: (k: string) => string }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {x && <input type="hidden" name="id" value={x.id} />}
      <div><label className="label">{t("cols.question")} (EN)</label><input name="q_en" required defaultValue={x?.q_en} className="field" dir="ltr" /></div>
      <div><label className="label">{t("cols.question")} (AR)</label><input name="q_ar" required defaultValue={x?.q_ar} className="field" dir="rtl" /></div>
      <div><label className="label">{t("cols.answer")} (EN)</label><textarea name="a_en" required defaultValue={x?.a_en} className="field" dir="ltr" /></div>
      <div><label className="label">{t("cols.answer")} (AR)</label><textarea name="a_ar" required defaultValue={x?.a_ar} className="field" dir="rtl" /></div>
      <div><label className="label">{t("cols.order")}</label><input name="sort" type="number" defaultValue={x?.sort ?? 0} className="field" dir="ltr" /></div>
    </div>
  );
}

export default async function AdminFaqs() {
  const locale = await getLocale();
  const t = await getTranslations("admin");
  const c = await getTranslations("common");
  const sb = await createClient();
  const { data } = await sb.from("faqs").select("*").order("sort");
  const rows = (data ?? []) as Faq[];
  const tt = t as unknown as (k: string) => string;
  const q = (x: Faq) => (locale === "ar" ? x.q_ar : x.q_en);

  return (
    <div>
      <h1 className="display text-5xl">{t("faqs")}</h1>
      <details className="card mt-8 p-6" open={rows.length === 0}>
        <summary className="cursor-pointer font-bold text-accent">+ {c("add")}</summary>
        <form action={saveFaq} className="mt-5 grid gap-4">
          <Fields t={tt} />
          <button className="btn btn-primary w-fit">{c("save")}</button>
        </form>
      </details>
      <div className="mt-4 grid gap-3">
        {rows.map((x) => (
          <details key={x.id} className="card p-6">
            <summary className="cursor-pointer font-semibold">{q(x)}</summary>
            <form action={saveFaq} className="mt-5 grid gap-4">
              <Fields x={x} t={tt} />
              <button className="btn btn-primary w-fit">{c("save")}</button>
            </form>
            <div className="mt-3"><DeleteButton action={deleteFaq.bind(null, x.id)} message="?" label={c("delete")} /></div>
          </details>
        ))}
      </div>
    </div>
  );
}
