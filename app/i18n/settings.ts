import { siteConfig } from "@/config/site";

export const defaultNS = "globals";
export const fallbackLng = siteConfig.defaultLocales;

export function getOptions(lng: string = fallbackLng) {
  return {
    supportedLngs: siteConfig.siteLocales,
    fallbackLng,
    lng,
    defaultNS,
    ns: defaultNS,
  };
}
