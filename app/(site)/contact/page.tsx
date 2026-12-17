import { getLocale, getTranslations } from "next-intl/server";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SITE } from "@/lib/config";

export default async function ContactPage() {
  const t = await getTranslations("contact");
  const lc = await getLocale();
  const info = [
    { i: Phone, l: t("call"), v: SITE.phone, ltr: true },
    { i: Mail, l: t("write"), v: SITE.email, ltr: true },
    { i: MapPin, l: t("visit"), v: lc === "ar" ? SITE.address.ar : SITE.address.en, ltr: false },
  ];
  return (
    <div className="container-x pt-36">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="eyebrow" data-reveal>{t("eyebrow")}</p>
          <h1 className="display mt-4 text-6xl md:text-8xl" data-reveal>{t("title")}</h1>
          <p className="mt-6 max-w-md text-lg text-muted" data-reveal>{t("subtitle")}</p>
          <ul className="mt-12 grid gap-4">
            {info.map((x) => (
              <li key={x.l} data-reveal className="card flex items-center gap-5 p-5">
                <span className="grid size-12 place-items-center rounded-2xl bg-accent/15 text-accent"><x.i size={22} /></span>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-muted">{x.l}</div>
                  <div className="font-semibold" dir={x.ltr ? "ltr" : undefined}>{x.v}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal><ContactForm /></div>
      </div>
    </div>
  );
}
