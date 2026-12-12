import chewbacca from "./locales/chewbacca/globals.json";
import cs from "./locales/cs/globals.json";
import en from "./locales/en/globals.json";
import groot from "./locales/groot/globals.json";
import { defaultNS, fallbackLng } from "./settings";

export type Messages = Record<string, string>;

const messages: Record<string, Messages> = { en, cs, chewbacca, groot };

/**
 * i18next resources for `lng` plus the fallback language, so keys missing
 * in a joke locale fall back to English.
 */
export const getResources = (lng: string) => ({
  [fallbackLng]: { [defaultNS]: messages[fallbackLng] },
  [lng]: { [defaultNS]: messages[lng] ?? messages[fallbackLng] },
});
