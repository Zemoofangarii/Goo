"use client";
import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { signIn } from "@/lib/actions";

export function LoginForm({ next }: { next?: string }) {
  const t = useTranslations("auth");
  const c = useTranslations("common");
  const [state, action, pending] = useActionState(signIn, null);
  return (
    <form action={action} className="card grid gap-4 p-8">
      <input type="hidden" name="next" value={next ?? ""} />
      <div>
        <label className="label" htmlFor="le">{t("email")}</label>
        <input id="le" name="email" type="email" required className="field" dir="ltr" autoComplete="email" />
      </div>
      <div>
        <label className="label" htmlFor="lp">{t("password")}</label>
        <input id="lp" name="password" type="password" required className="field" dir="ltr" autoComplete="current-password" />
      </div>
      {state?.error && <p className="text-sm font-semibold text-red-500">{t(state.error as "error")}</p>}
      <button className="btn btn-primary" disabled={pending}>{pending ? c("loading") : t("signin")}</button>
    </form>
  );
}
