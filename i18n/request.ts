import { getRequestConfig } from "next-intl/server";
import { cookies, headers } from "next/headers";
import { defaultLocale, LOCALE_COOKIE, locales, type Locale } from "./routing";

const isLocale = (v: unknown): v is Locale => locales.includes(v as Locale);

export default getRequestConfig(async () => {
  // 1) the visitor's saved choice, 2) their browser language, 3) default
  const saved = (await cookies()).get(LOCALE_COOKIE)?.value;
  let locale: Locale = defaultLocale;
  if (isLocale(saved)) {
    locale = saved;
  } else {
    const accept = (await headers()).get("accept-language") ?? "";
    locale = accept.toLowerCase().startsWith("ar") ? "ar" : defaultLocale;
  }
  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
