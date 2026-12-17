/** Languages the guest menu ships in. English is the fallback for everything. */
export const LOCALES = ['en', 'de', 'it', 'fr', 'es', 'el', 'pl', 'zh'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_NAMES: Readonly<Record<Locale, string>> = {
  en: 'English',
  de: 'Deutsch',
  it: 'Italiano',
  fr: 'Français',
  es: 'Español',
  el: 'Ελληνικά',
  pl: 'Polski',
  zh: '中文',
};

export type Localized = Readonly<Partial<Record<Locale, string>>> & { readonly en: string };

const isLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);

/**
 * Pick the first supported language from the browser's preference list
 * (e.g. `navigator.languages`), matching on the primary subtag: "de-AT" -> "de".
 */
export const resolveLocale = (preferences: readonly string[]): Locale => {
  for (const tag of preferences) {
    const primary = tag.toLowerCase().split('-')[0] ?? '';
    if (isLocale(primary)) return primary;
  }
  return 'en';
};

export const localize = (text: Localized, locale: Locale): string => text[locale] ?? text.en;
