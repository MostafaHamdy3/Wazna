import { clamp } from '@/shared/lib/math';

import {
  onlineFoodId,
  SOURCE_REF_PATTERN,
  type OnlineFood,
  type OnlineSource,
} from '../model/online-food';

/** Validation and clamping limits for API values (§9.2). */
export const ONLINE_LIMITS = {
  nameLength: 120,
  kcalPer100g: 900,
  macroPer100g: 100,
  minServingG: 1,
  maxServingG: 2000,
  defaultServingG: 100,
} as const;

// C0/C1 control characters, zero-width marks and bidi overrides (they can disguise text).
const UNSAFE_CHARS = /[\u0000-\u001F\u007F-\u009F​-‏‪-‮⁦-⁩]/g;

/** API text as plain text: unsafe characters removed, spaces collapsed, at most 120 chars. */
export const cleanText = (value: unknown): string | null => {
  if (typeof value !== 'string') return null;
  const text = value
    .replace(UNSAFE_CHARS, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, ONLINE_LIMITS.nameLength)
    .trim();
  return text === '' ? null : text;
};

/** A finite number from a number or a numeric string, else null. */
export const toNumber = (value: unknown): number | null => {
  const n = typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
  return typeof n === 'number' && Number.isFinite(n) ? n : null;
};

const round1 = (n: number) => Math.round(n * 10) / 10;

export interface RawOnlineFood {
  source: OnlineSource;
  ref: string;
  nameAr: unknown;
  nameEn: unknown;
  brand: unknown;
  kcal: number | null;
  protein: number | null;
  carbs: number | null;
  fat: number | null;
  servingG: number | null;
}

/**
 * The single exit point of every provider: returns a clean OnlineFood, or null to drop the item
 * (bad ref, no name, no kcal). Missing carbs/fat count as 0.
 */
export const toOnlineFood = (raw: RawOnlineFood): OnlineFood | null => {
  if (!SOURCE_REF_PATTERN.test(raw.ref) || raw.kcal === null) return null;
  const nameAr = cleanText(raw.nameAr);
  const nameEn = cleanText(raw.nameEn);
  if (!nameAr && !nameEn) return null;

  const macro = (n: number | null) => round1(clamp(n ?? 0, 0, ONLINE_LIMITS.macroPer100g));
  const serving = raw.servingG;
  return {
    id: onlineFoodId(raw.source, raw.ref),
    source: raw.source,
    sourceRef: raw.ref,
    nameAr,
    nameEn,
    brand: cleanText(raw.brand),
    per100g: {
      kcal: Math.round(clamp(raw.kcal, 0, ONLINE_LIMITS.kcalPer100g)),
      protein: macro(raw.protein),
      carbs: macro(raw.carbs),
      fat: macro(raw.fat),
    },
    servingG:
      serving !== null &&
      serving >= ONLINE_LIMITS.minServingG &&
      serving <= ONLINE_LIMITS.maxServingG
        ? round1(serving)
        : ONLINE_LIMITS.defaultServingG,
  };
};

/** Parses each item on its own: one malformed item is dropped, never the whole response. */
export const mapValid = <T>(items: readonly unknown[], map: (item: unknown) => T | null): T[] =>
  items.flatMap((item) => {
    const mapped = map(item);
    return mapped === null ? [] : [mapped];
  });
