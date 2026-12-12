import { createInstance } from "i18next";
import { getResources } from "./resources";
import { getOptions } from "./settings";

/**
 * Translations for server components and server code (metadata, actions).
 * Every call creates its own i18next instance; client components use
 * `useTranslation` from `./client` instead.
 */
export async function getTranslation(lng: string) {
  const i18n = createInstance();
  await i18n.init({ ...getOptions(lng), resources: getResources(lng) });
  return { t: i18n.getFixedT(lng), i18n };
}
