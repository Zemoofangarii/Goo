import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { SITE } from "@/lib/config";
import { Mail, MapPin, Phone } from "lucide-react";

export async function Footer() {
  const t = await getTranslations("footer");
  const n = await getTranslations("nav");
  const locale = await getLocale();
  return (
    <footer className="relative mt-32 border-t border-line">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="display text-5xl">
            <span dir="ltr" className="inline-block">{SITE.name}<span className="text-accent">.</span></span>
          </div>
          <p className="mt-4 max-w-xs text-muted">{t("tagline")}</p>
        </div>
        <div>
          <h4 className="label">{t("explore")}</h4>
          <ul className="grid gap-2 text-sm font-medium">
            <li><Link href="/units" className="hover:text-accent">{n("units")}</Link></li>
            <li><Link href="/#faq" className="hover:text-accent">{n("faq")}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="label">{t("company")}</h4>
          <ul className="grid gap-2 text-sm font-medium">
            <li><Link href="/about" className="hover:text-accent">{n("about")}</Link></li>
            <li><Link href="/contact" className="hover:text-accent">{n("contact")}</Link></li>
            <li><Link href="/login" className="hover:text-accent">{n("login")}</Link></li>
          </ul>
        </div>
        <ul className="grid gap-3 text-sm text-muted">
          <li className="flex items-center gap-3"><Phone size={16} className="text-accent" /><span dir="ltr">{SITE.phone}</span></li>
          <li className="flex items-center gap-3"><Mail size={16} className="text-accent" />{SITE.email}</li>
          <li className="flex items-center gap-3"><MapPin size={16} className="text-accent" />{locale === "ar" ? SITE.address.ar : SITE.address.en}</li>
        </ul>
      </div>
      <div className="border-t border-line py-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} {SITE.name}. {t("rights")}
      </div>
    </footer>
  );
}
