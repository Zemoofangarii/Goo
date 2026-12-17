import { getTranslations } from "next-intl/server";
import { Check } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { deleteInquiry, markInquiryRead } from "@/lib/admin-actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import type { Inquiry } from "@/lib/types";

export default async function AdminInquiries() {
  const t = await getTranslations("admin");
  const c = await getTranslations("common");
  const sb = await createClient();
  const { data } = await sb.from("inquiries").select("*").order("created_at", { ascending: false });
  const rows = (data ?? []) as Inquiry[];

  return (
    <div>
      <h1 className="display text-5xl">{t("inquiries")}</h1>
      <div className="mt-8 grid gap-3">
        {rows.length === 0 && <p className="card p-10 text-center text-muted">{t("empty")}</p>}
        {rows.map((m) => (
          <article key={m.id} className={`card p-6 ${m.is_read ? "opacity-70" : "border-accent/50"}`}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="font-bold">{m.name}</div>
                <div className="text-sm text-muted" dir="ltr">{[m.phone, m.email].filter(Boolean).join(" · ")}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted" dir="ltr">{new Date(m.created_at).toLocaleString()}</span>
                {!m.is_read && (
                  <form action={markInquiryRead.bind(null, m.id)}>
                    <button className="btn btn-ghost btn-sm"><Check size={14} />{t("markRead")}</button>
                  </form>
                )}
                <DeleteButton action={deleteInquiry.bind(null, m.id)} message="?" label={c("delete")} />
              </div>
            </div>
            <p className="mt-4 whitespace-pre-line">{m.message}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
