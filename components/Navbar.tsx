"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { SITE } from "@/lib/config";
import { signOut } from "@/lib/actions";

export function Navbar({ role }: { role: "admin" | "user" | null }) {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const links = [
    { href: "/", label: t("home") },
    { href: "/units", label: t("units") },
    { href: "/about", label: t("about") },
    { href: "/contact", label: t("contact") },
  ] as const;

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "glass py-3" : "py-5"
      }`}
    >
      <div className="container-x flex items-center justify-between gap-4">
        <Link href="/" className="display text-3xl font-semibold tracking-tight" onClick={() => setOpen(false)}>
          <span dir="ltr" className="inline-block">{SITE.name}<span className="text-accent">.</span></span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                active(l.href) ? "bg-surface-2 text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <ThemeToggle />
          {role === "admin" ? (
            <Link href="/admin" className="btn btn-primary btn-sm hidden sm:inline-flex">
              {t("admin")}
            </Link>
          ) : role === "user" ? (
            <form action={signOut} className="hidden sm:block">
              <button className="btn btn-ghost btn-sm">{t("logout")}</button>
            </form>
          ) : (
            <Link href="/units" className="btn btn-primary btn-sm hidden sm:inline-flex">
              {tc("bookNow")}
            </Link>
          )}
          <button
            type="button"
            aria-label={tc("menu")}
            className="grid size-10 place-items-center rounded-full border border-line md:hidden"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="container-x mt-4 grid gap-1 pb-4 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-lg font-semibold hover:bg-surface-2"
            >
              {l.label}
            </Link>
          ))}
          {role === "admin" && (
            <Link href="/admin" onClick={() => setOpen(false)} className="btn btn-primary mt-2">
              {t("admin")}
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}
