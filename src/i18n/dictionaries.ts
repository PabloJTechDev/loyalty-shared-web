import { defaultLocale, type Locale } from './config.js';

export type Dictionary = Record<string, any>;
export type Dictionaries = Record<Locale, Dictionary>;

const emptyDictionaries: Dictionaries = {
  es: {},
  en: {},
};

export function getDictionary(
  locale: Locale,
  dictionaries: Partial<Dictionaries> = emptyDictionaries,
): Dictionary {
  return (
    dictionaries[locale] ??
    dictionaries[defaultLocale] ??
    emptyDictionaries[defaultLocale]
  );
}
