"use client";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { Building2, CalendarCheck, HelpCircle, LayoutDashboard, Mail, Quote, ExternalLink, LogOut } from "lucide-react";
import { ThemeToggle } from "../ThemeToggle";
import { LocaleSwitcher } from "../LocaleSwitcher";
import { signOut } from "@/lib/actions";
import { SITE } from "@/lib/config";

export function AdminSidebar({ unread, pending }: { unread: number; pending: number }) {
  const t = useTranslations("admin");
  const n = useTranslations("nav");
  const pathname = usePathname();
  const items = [
    { href: "/admin", icon: LayoutDashboard, label: t("dashboard"), badge: 0 },
    { href: "/admin/units", icon: Building2, label: t("units"), badge: 0 },
    { href: "/admin/bookings", icon: CalendarCheck, label: t("bookings"), badge: pending },
    { href: "/admin/inquiries", icon: Mail, label: t("inquiries"), badge: unread },
    { href: "/admin/testimonials", icon: Quote, label: t("testimonials"), badge: 0 },
    { href: "/admin/faqs", icon: HelpCircle, label: t("faqs"), badge: 0 },
  ] as const;
  const active = (h: string) => (h === "/admin" ? pathname === "/admin" : pathname.startsWith(h));

  return (
    <aside className="border-line bg-surface md:sticky md:top-0 md:flex md:h-dvh md:w-64 md:shrink-0 md:flex-col md:border-e">
      <div className="flex items-center justify-between p-5 md:block">
        <div className="display text-3xl"><span dir="ltr" className="inline-block">{SITE.name}<span className="text-accent">.</span></span> <span className="text-sm font-sans text-muted">{t("title")}</span></div>
        <div className="flex gap-2 md:mt-4"><LocaleSwitcher /><ThemeToggle /></div>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-1 md:flex-col md:overflow-visible">
        {items.map((i) => (
          <Link
            key={i.href}
            href={i.href}
            className={`flex items-center gap-3 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              active(i.href) ? "bg-accent text-accent-ink" : "text-muted hover:bg-surface-2 hover:text-ink"
            }`}
          >
            <i.icon size={18} />
            {i.label}
            {i.badge > 0 && (
              <span className="ms-auto rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold text-white">{i.badge}</span>
            )}
          </Link>
        ))}
      </nav>
      <div className="hidden gap-1 border-t border-line p-3 md:grid">
        <Link href="/" className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold text-muted hover:bg-surface-2">
          <ExternalLink size={18} /> {t("viewSite")}
        </Link>
        <form action={signOut}>
          <button className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold text-muted hover:bg-surface-2">
            <LogOut size={18} /> {n("logout")}
          </button>
        </form>
      </div>
    </aside>
  );
}
