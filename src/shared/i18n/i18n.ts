import { getLocales } from 'expo-localization';
import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import ar from './locales/ar.json';
import en from './locales/en.json';

export type Language = 'ar' | 'en';

export const resources = { ar: { translation: ar }, en: { translation: en } } as const;

/** Device language: `ar*` → Arabic, anything else → English (§10.5). */
export function getDeviceLanguage(): Language {
  const code = getLocales()[0]?.languageCode ?? 'en';
  return code.toLowerCase().startsWith('ar') ? 'ar' : 'en';
}

export const isRtlLanguage = (lang: Language) => lang === 'ar';

/** App-wide i18next instance (registered with react-i18next in initI18n). */
export const i18n = createInstance();

/** Initialize i18next synchronously with bundled resources. Call once at startup. */
export function initI18n(language: Language) {
  if (i18n.isInitialized) return i18n;
  void i18n.use(initReactI18next).init({
    resources,
    lng: language,
    fallbackLng: language === 'ar' ? 'en' : 'ar',
    initAsync: false,
    returnNull: false,
    interpolation: { escapeValue: false }, // React already escapes
  });
  return i18n;
}
