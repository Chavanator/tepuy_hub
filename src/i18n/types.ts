export const locales = ['es', 'en', 'fr'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'es';

export function isLocale(value: string | undefined | null): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

export const ogLocales: Record<Locale, string> = {
  es: 'es_PE',
  en: 'en_US',
  fr: 'fr_FR',
};

export const languageNames: Record<Locale, string> = {
  es: 'Español',
  en: 'English',
  fr: 'Français',
};
