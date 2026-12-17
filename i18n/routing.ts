// Language is NOT part of the URL. It lives in the NEXT_LOCALE cookie (see i18n/request.ts),
// so these are thin wrappers over Next's own navigation.
import NextLink from "next/link";
import { redirect as nextRedirect } from "next/navigation";

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const Link = NextLink;
export { usePathname, useRouter } from "next/navigation";

/** `redirect("/x")` or `redirect({ href: "/x" })`. */
export function redirect(target: string | { href: string }): never {
  return nextRedirect(typeof target === "string" ? target : target.href);
}
