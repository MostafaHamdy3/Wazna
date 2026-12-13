import { normalizeArabic } from '@/shared/lib/arabic-normalize';

import { ARABIC_LETTER, translateToEnglish } from './ar-en-terms';

/** Longest query sent to a provider; longer input is cut. */
export const MAX_ONLINE_QUERY_LENGTH = 100;

export interface NormalizedQuery {
  /** Trimmed user text with collapsed spaces (what OFF searches). */
  text: string;
  /** `normalizeArabic(text)`: the cache key. */
  normalized: string;
  hasArabic: boolean;
  /** English text for English-only providers; null when an Arabic query could not be translated. */
  english: string | null;
}

export const normalizeQuery = (raw: string): NormalizedQuery => {
  const text = raw.replace(/\s+/g, ' ').trim().slice(0, MAX_ONLINE_QUERY_LENGTH);
  const normalized = normalizeArabic(text);
  const hasArabic = ARABIC_LETTER.test(text);
  return {
    text,
    normalized,
    hasArabic,
    english: hasArabic ? translateToEnglish(normalized) : normalized || null,
  };
};
