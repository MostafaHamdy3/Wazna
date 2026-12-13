import type { Language } from '@/shared/i18n';

/** Data text in the UI language, falling back to the other one (§17). */
export const localized = (
  ar: string | null | undefined,
  en: string | null | undefined,
  language: Language,
): string | null => (language === 'ar' ? (ar ?? en) : (en ?? ar)) ?? null;
