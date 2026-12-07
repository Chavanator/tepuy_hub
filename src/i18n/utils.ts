import { es } from './es';
import { en } from './en';
import { fr } from './fr';
import { defaultLocale, isLocale, locales, type Locale } from './types';

export type Dictionary = typeof es;

const dictionaries: Record<Locale, Dictionary> = { es, en, fr };

/** Devuelve el diccionario completo del idioma solicitado. */
export function useTranslations(lang: Locale): Dictionary {
  return dictionaries[lang];
}

/** Extrae el idioma del primer segmento de la URL. */
export function getLangFromUrl(url: URL): Locale {
  const [, first] = url.pathname.split('/');
  return isLocale(first) ? first : defaultLocale;
}

/** Quita el prefijo de idioma de una ruta. */
export function stripLocalePrefix(pathname: string): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return clean.replace(/^\/(es|en|fr)(?=\/|$)/, '') || '/';
}

/** Añade el prefijo de idioma a una ruta interna. */
export function localizePath(pathname: string, lang: Locale): string {
  const stripped = stripLocalePrefix(pathname);
  return stripped === '/' ? `/${lang}/` : `/${lang}${stripped}`;
}

/** Cambia el idioma conservando ruta, query string y hash. */
export function switchLangUrl(pathname: string, search: string, lang: Locale): string {
  return `${localizePath(pathname, lang)}${search}`;
}

/** Enlaces alternativos para SEO (hreflang). */
export function getAlternateLinks(pathname: string): Array<{ lang: Locale; path: string }> {
  return locales.map((lang) => ({ lang, path: localizePath(pathname, lang) }));
}
