"use client";

import { HeroUIProvider } from "@heroui/react";
import type { Resource } from "i18next";
import { useRouter } from "next/navigation";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { I18nProvider } from "./i18n/client";

type ProvidersProps = {
  children: React.ReactNode;
  lang: string;
  /** Translations of the current language, for client components. */
  resources: Resource;
  themeProps?: React.ComponentProps<typeof NextThemesProvider>;
};

export function Providers({
  children,
  lang,
  resources,
  themeProps,
}: ProvidersProps) {
  const router = useRouter();

  return (
    <I18nProvider lang={lang} resources={resources}>
      <HeroUIProvider navigate={router.push}>
        <NextThemesProvider {...themeProps}>{children}</NextThemesProvider>
      </HeroUIProvider>
    </I18nProvider>
  );
}
