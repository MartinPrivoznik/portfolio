import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { buildUrl } from "@/helpers/url";

/** Joke locales are kept out of search engines. */
const indexedLocales = siteConfig.siteLocales.filter(
  (locale) => locale !== "chewbacca" && locale !== "groot",
);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date().toISOString().split("T")[0];

  return indexedLocales.flatMap((locale) =>
    siteConfig.navItems.map((item) => {
      const isHome = item.href === "/";
      return {
        url: `${siteConfig.url}${buildUrl(locale, item.href)}`,
        lastModified,
        changeFrequency: isHome ? "daily" : "monthly",
        priority: isHome ? 1.0 : 0.8,
      } as const;
    }),
  );
}
