import { getTranslations } from "next-intl/server";
import { Database } from "lucide-react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { requireAdmin } from "@/lib/auth";
import { hasSupabase } from "@/lib/config";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = await getTranslations("admin");

  let unread = 0;
  let pending = 0;
  if (hasSupabase()) {
    await requireAdmin();
    const sb = await createClient();
    const [i, b] = await Promise.all([
      sb.from("inquiries").select("id", { count: "exact", head: true }).eq("is_read", false),
      sb.from("bookings").select("id", { count: "exact", head: true }).eq("status", "pending"),
    ]);
    unread = i.count ?? 0;
    pending = b.count ?? 0;
  }

  return (
    <div className="min-h-dvh md:flex">
      <AdminSidebar unread={unread} pending={pending} />
      <div className="min-w-0 flex-1 p-5 md:p-10">
        {hasSupabase() ? (
          children
        ) : (
          <div className="card mx-auto mt-10 max-w-xl p-10 text-center">
            <Database className="mx-auto text-accent" size={40} />
            <h1 className="display mt-6 text-4xl">{t("setupTitle")}</h1>
            <p className="mt-4 text-muted">{t("setupBody")}</p>
          </div>
        )}
      </div>
    </div>
  );
}
