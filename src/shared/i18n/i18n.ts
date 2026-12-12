import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import type { Language } from './language';
import ar from './locales/ar.json';
import en from './locales/en.json';

export const resources = { ar: { translation: ar }, en: { translation: en } } as const;

/** App-wide i18next instance (registered with react-i18next in initI18n). */
export const i18n = createInstance();

/** Initialize i18next synchronously with bundled resources. Call once at startup. */
export const initI18n = (language: Language) => {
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
};
