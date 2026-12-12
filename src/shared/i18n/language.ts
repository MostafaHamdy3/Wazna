import { getLocales } from 'expo-localization';

export type Language = 'ar' | 'en';

/** Device language: `ar*` → Arabic, anything else → English (§10.5). */
export const getDeviceLanguage = (): Language => {
  const code = getLocales()[0]?.languageCode ?? 'en';
  return code.toLowerCase().startsWith('ar') ? 'ar' : 'en';
};

export const isRtlLanguage = (lang: Language) => lang === 'ar';
