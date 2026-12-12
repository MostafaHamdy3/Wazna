/** Arabic diacritics (tashkeel, U+064B–U+0652) and the superscript alef (U+0670). */
const DIACRITICS = /[ً-ْٰ]/g;
const TATWEEL = /ـ/g;
const ALEF_FORMS = /[أإآ]/g;
const SPACES = /\s+/g;

/** The most search tokens used from one query (keeps the SQL small). */
export const MAX_SEARCH_TOKENS = 5;

/**
 * Search normalization (§13.2), applied to the query AND to the stored `search_text`:
 * strip diacritics and tatweel, unify alef/taa marbuta/yaa/hamza forms, lowercase, collapse
 * spaces. «كشرى» and «كشري» become the same text.
 */
export const normalizeArabic = (text: string): string =>
  text
    .replace(DIACRITICS, '')
    .replace(TATWEEL, '')
    .replace(ALEF_FORMS, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .toLowerCase()
    .replace(SPACES, ' ')
    .trim();

/** The stored `foods.search_text`: normalized names + keywords, computed at write time (§7.5). */
export const buildSearchText = (parts: readonly (string | null | undefined)[]): string =>
  normalizeArabic(parts.filter((part): part is string => !!part).join(' '));

/** A query split into normalized tokens; every token must match (AND). */
export const searchTokens = (query: string): string[] => {
  const normalized = normalizeArabic(query);
  return normalized === '' ? [] : normalized.split(' ').slice(0, MAX_SEARCH_TOKENS);
};
