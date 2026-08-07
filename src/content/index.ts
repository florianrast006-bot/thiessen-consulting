import type { Locale, Dictionary } from "./types";
import de from "./de";
import en from "./en";

export const locales: Locale[] = ["de", "en"];
export const defaultLocale: Locale = "de";

const dictionaries: Record<Locale, Dictionary> = { de, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export * from "./types";
