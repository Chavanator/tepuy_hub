import type { Locale } from '../i18n/types';

export type LocalizedText = Record<Locale, string>;

export function pickLocalized(text: LocalizedText, lang: Locale): string {
  return text[lang];
}
