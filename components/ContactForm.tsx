"use client";
import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2 } from "lucide-react";
import { sendInquiry } from "@/lib/actions";

export function ContactForm() {
  const t = useTranslations("contact");
  const c = useTranslations("common");
  const [state, action, pending] = useActionState(sendInquiry, null);

  if (state?.ok)
    return (
      <div className="card grid gap-3 p-10 text-center">
        <CheckCircle2 className="mx-auto text-accent" size={44} />
        <p className="font-semibold">{t("sent")}</p>
      </div>
    );

  return (
    <form action={action} className="card grid gap-4 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="cn">{t("name")}</label>
          <input id="cn" name="name" required minLength={2} className="field" autoComplete="name" />
        </div>
        <div>
          <label className="label" htmlFor="cp">{t("phone")}</label>
          <input id="cp" name="phone" type="tel" className="field" dir="ltr" autoComplete="tel" />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="ce">{t("email")}</label>
        <input id="ce" name="email" type="email" className="field" dir="ltr" autoComplete="email" />
      </div>
      <div>
        <label className="label" htmlFor="cm">{t("message")}</label>
        <textarea id="cm" name="message" required minLength={5} className="field" />
      </div>
      {state?.error && <p className="text-sm font-semibold text-red-500">{t("error")}</p>}
      <button className="btn btn-primary" disabled={pending}>{pending ? c("loading") : t("send")}</button>
    </form>
  );
}
