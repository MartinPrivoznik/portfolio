"use client";

import { createInstance, type Resource } from "i18next";
import { useMemo } from "react";
import {
  I18nextProvider,
  initReactI18next,
  useTranslation as useTranslationOrg,
} from "react-i18next";
import { getOptions } from "./settings";

/**
 * Provides translations to client components. The server passes in the
 * resources for the current language and the instance is initialised
 * synchronously, so the first client render matches the server HTML.
 */
export function I18nProvider({
  lang,
  resources,
  children,
}: {
  lang: string;
  resources: Resource;
  children: React.ReactNode;
}) {
  const i18n = useMemo(() => {
    const instance = createInstance();
    instance.use(initReactI18next).init({
      ...getOptions(lang),
      resources,
      initAsync: false,
    });
    return instance;
  }, [lang, resources]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}

/** Translations for client components, in the language of the current page. */
export function useTranslation() {
  return useTranslationOrg();
}
