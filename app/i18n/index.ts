import { createInstance } from "i18next";
import { getResources } from "./resources";
import { getOptions } from "./settings";

/**
 * Translations for server components. It is not a React hook: every call
 * creates its own i18next instance, so it is safe to call anywhere on the server.
 */
export async function useTranslation(lng: string) {
  const i18n = createInstance();
  await i18n.init({ ...getOptions(lng), resources: getResources(lng) });
  return { t: i18n.getFixedT(lng), i18n };
}
