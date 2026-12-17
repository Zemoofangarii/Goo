import "server-only";
import { hasSupabase } from "./config";
import { createClient } from "./supabase/server";
import { redirect } from "@/i18n/routing";

export async function getSessionUser() {
  if (!hasSupabase()) return null;
  const sb = await createClient();
  const { data } = await sb.auth.getUser();
  if (!data.user) return null;
  const { data: profile } = await sb
    .from("profiles")
    .select("role, full_name")
    .eq("id", data.user.id)
    .maybeSingle();
  return {
    id: data.user.id,
    email: data.user.email ?? "",
    name: profile?.full_name ?? data.user.email ?? "",
    role: (profile?.role ?? "user") as "user" | "admin",
  };
}

/** Use at the top of every admin page / action. */
export async function requireAdmin(locale: string) {
  const user = await getSessionUser();
  if (!user || user.role !== "admin") {
    redirect({ href: "/login?next=/admin", locale });
  }
  return user!;
}
