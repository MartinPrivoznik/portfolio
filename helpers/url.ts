import { siteConfig } from "@/config/site";

/** Localised internal URL; the default locale has no prefix (see proxy.ts). */
export function buildUrl(lang: string, path: string) {
  if (lang === siteConfig.defaultLocale) {
    return path;
  }
  return `/${lang}${path === "/" ? "" : path}`;
}

/** The same page as `pathname` (a localised URL) in another locale. */
export function switchLocale(pathname: string, lang: string) {
  const current = siteConfig.siteLocales.find(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  const path = current ? pathname.slice(current.length + 1) || "/" : pathname;
  return buildUrl(lang, path);
}
