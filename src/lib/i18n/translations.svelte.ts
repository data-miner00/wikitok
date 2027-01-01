import { localStorageLanguageKey, localStoragePrefix } from '$lib/constants';
import type { Language } from '$lib/types';

import DE from './translations/de.json';
import EN from './translations/en.json';
import ES from './translations/es.json';
import FR from './translations/fr.json';
import ID from './translations/id.json';
import IT from './translations/it.json';
import JA from './translations/ja.json';
import KO from './translations/ko.json';
import MS from './translations/ms.json';
import PL from './translations/pl.json';
import PT from './translations/pt.json';
import RU from './translations/ru.json';
import SV from './translations/sv.json';
import ZH from './translations/zh.json';

export { COMMON, SIDEBAR, HEADER, ITEM } from './translations/keys';

export type Translations = {
  [key: string]: string;
};

export type I18n = {
  [locale in Language]: Translations;
};

const translations: I18n = {
  en: EN,
  zh: ZH,
  ja: JA,
  ms: MS,
  ko: KO,
  pt: PT,
  es: ES,
  fr: FR,
  de: DE,
  it: IT,
  ru: RU,
  sv: SV,
  pl: PL,
  id: ID,
};

export function getTranslation(locale: keyof I18n, key: string): string {
  return translations[locale]?.[key] ?? translations.en[key] ?? key;
}

export let locale = $state<{ current: keyof I18n }>({
  current:
    (localStorage.getItem(
      localStoragePrefix + localStorageLanguageKey
    ) as Language) || 'en',
});

export const t = (key: string, vars = {}) => {
  const translation = getTranslation(locale.current, key);
  if (vars && Object.keys(vars).length > 0) {
    let result = translation;
    for (const [k, v] of Object.entries<string>(vars)) {
      result = result.replace(`{${k}}`, v);
    }
    return result;
  }
  return translation;
};
