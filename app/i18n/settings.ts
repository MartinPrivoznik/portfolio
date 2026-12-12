import { siteConfig } from "@/config/site";

export const defaultNS = "globals";
export const fallbackLng = siteConfig.defaultLocale;

export function getOptions(lng: string = fallbackLng) {
  return {
    supportedLngs: siteConfig.siteLocales,
    fallbackLng,
    lng,
    defaultNS,
    ns: defaultNS,
    // React already escapes rendered strings.
    interpolation: { escapeValue: false },
  };
}
