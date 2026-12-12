import type { LogEntry } from './log-entry';

/** Food name in the UI language, falling back to the other one (§17). */
export const entryName = (entry: LogEntry, language: string): string =>
  (language === 'ar' ? (entry.nameAr ?? entry.nameEn) : (entry.nameEn ?? entry.nameAr)) ?? '—';

export type EntryAmount =
  | { kind: 'serving'; label: string }
  | { kind: 'servings'; count: number; label: string }
  | { kind: 'grams'; grams: number };

/**
 * «(1 طبق)», «(2 × بيضة واحدة)» or «(150 جم)»: servings when the amount is a whole/half
 * number of the food's serving, grams otherwise.
 */
export const entryAmount = (entry: LogEntry, language: string): EntryAmount => {
  const label = language === 'ar' ? entry.servingLabelAr : entry.servingLabelEn;
  const grams = Math.round(entry.grams);
  if (!label || !entry.servingG || entry.servingG <= 0) return { kind: 'grams', grams };

  const count = entry.grams / entry.servingG;
  const isHalfStep = Math.abs(count * 2 - Math.round(count * 2)) < 0.01;
  if (!isHalfStep || count <= 0) return { kind: 'grams', grams };
  const rounded = Math.round(count * 2) / 2;
  return rounded === 1 ? { kind: 'serving', label } : { kind: 'servings', count: rounded, label };
};

/** The entry's serving label in the UI language, falling back to the other one. */
export const entryServingLabel = (entry: LogEntry, language: string): string | null =>
  (language === 'ar'
    ? (entry.servingLabelAr ?? entry.servingLabelEn)
    : (entry.servingLabelEn ?? entry.servingLabelAr)) ?? null;
