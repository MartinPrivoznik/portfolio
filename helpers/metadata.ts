import type { Metadata } from "next";
import { getTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import { buildUrl } from "./url";

/** Canonical URL of `path` in `lang` plus its alternates in every locale. */
export const buildAlternates = (
  lang: string,
  path: string,
): Metadata["alternates"] => ({
  canonical: buildUrl(lang, path),
  languages: Object.fromEntries(
    siteConfig.siteLocales.map((locale) => [locale, buildUrl(locale, path)]),
  ),
});

/** Title, description and alternates of a subpage, from translation keys. */
export async function buildPageMetadata({
  lang,
  path,
  titleKey,
  descriptionKey,
}: {
  lang: string;
  path: string;
  titleKey: string;
  descriptionKey: string;
}): Promise<Metadata> {
  const { t } = await getTranslation(lang);
  return {
    title: t(titleKey),
    description: t(descriptionKey),
    alternates: buildAlternates(lang, path),
  };
}
