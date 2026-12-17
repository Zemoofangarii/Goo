import { getTranslations } from "next-intl/server";
import { LoginForm } from "@/components/LoginForm";
import { hasSupabase } from "@/lib/config";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const t = await getTranslations("auth");
  return (
    <div className="container-x grid min-h-dvh place-items-center pt-28 pb-16">
      <div className="w-full max-w-md">
        <h1 className="display text-6xl">{t("title")}</h1>
        <p className="mt-3 mb-8 text-muted">{t("subtitle")}</p>
        {!hasSupabase() && (
          <p className="mb-4 rounded-2xl border border-accent/40 bg-accent/10 p-4 text-sm">{t("notConfigured")}</p>
        )}
        <LoginForm next={next} />
      </div>
    </div>
  );
}
