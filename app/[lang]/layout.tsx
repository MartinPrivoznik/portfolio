import "@/styles/globals.css";
import { cn } from "@heroui/react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { dir } from "i18next";
import type { Metadata, Viewport } from "next";
import type { Person, WithContext } from "schema-dts";
import { CursorGradient } from "@/components/animations/CursorGradient";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { fontSans } from "@/config/fonts";
import { siteConfig } from "@/config/site";
import { getAge } from "@/helpers/age";
import { buildAlternates } from "@/helpers/metadata";
import { buildUrl } from "@/helpers/url";
import type { LocaleParams } from "@/types";
import { getTranslation } from "../i18n";
import { getResources } from "../i18n/resources";
import { Providers } from "../providers";

export async function generateStaticParams() {
  return siteConfig.siteLocales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
  colorScheme: "dark",
};

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { lang } = await params;
  const { t } = await getTranslation(lang);

  return {
    title: {
      default: t(siteConfig.title),
      template: `%s | ${t(siteConfig.title)}`,
    },
    description: t(siteConfig.description),
    metadataBase: new URL(siteConfig.url),
    authors: { name: t(siteConfig.name) },
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    },
    twitter: {
      card: "summary_large_image",
      title: t(siteConfig.name),
      description: t(siteConfig.description),
      images: ["/logo192.png"],
    },
    openGraph: {
      type: "website",
      url: buildUrl(lang, "/"),
      title: t(siteConfig.name),
      description: t(siteConfig.description),
      images: [{ url: "/logo192.png", alt: t(siteConfig.name) }],
      locale: lang,
      alternateLocale: siteConfig.siteLocales.filter(
        (locale) => locale !== lang,
      ),
    },
    keywords: t(siteConfig.keywords),
    robots: "index, follow",
    alternates: buildAlternates(lang, "/"),
    category: "CV",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleParams & { children: React.ReactNode }) {
  const { lang } = await params;
  const { t } = await getTranslation(lang);

  const jsonLd: WithContext<Person> = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: t(siteConfig.name),
    url: siteConfig.url,
    sameAs: [siteConfig.links.linkedIn, siteConfig.links.github],
    jobTitle: t("softwareEngineer"),
    worksFor: {
      "@type": "Organization",
      name: siteConfig.employer,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: t("uoePrague"),
    },
    description: t("basicInformationDesc", { age: getAge() }),
    address: {
      "@type": "PostalAddress",
      addressLocality: t("prague"),
      addressCountry: t("czechRepublic"),
    },
    birthDate: siteConfig.birthDate,
  };

  return (
    <html lang={lang} dir={dir(lang)} suppressHydrationWarning>
      <body
        className={cn("bg-background font-sans antialiased", fontSans.variable)}
      >
        <Providers
          lang={lang}
          resources={getResources(lang)}
          themeProps={{ attribute: "class", defaultTheme: "dark" }}
        >
          <div className="relative flex min-h-screen flex-col">
            <CursorGradient />
            <Navbar lang={lang} />
            <main className="w-full flex-grow">{children}</main>
            <Footer lang={lang} />
          </div>
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
      <GoogleAnalytics gaId={siteConfig.googleAnalyticsId} />
    </html>
  );
}
