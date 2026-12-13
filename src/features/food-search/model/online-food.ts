import { z } from 'zod';

import type { Macros } from '@/domain/nutrition';

export type OnlineSource = 'usda' | 'off';

/** Provider order: also the order results are interleaved in. */
export const ONLINE_SOURCES = ['usda', 'off'] as const satisfies readonly OnlineSource[];

/** A food from an online provider, already validated and clamped (§9.2, §13.6). Values per 100 g. */
export interface OnlineFood {
  /** `usda:<fdcId>` | `off:<barcode>`, the same id it gets in `foods` once saved. */
  id: string;
  source: OnlineSource;
  sourceRef: string;
  nameAr: string | null;
  nameEn: string | null;
  brand: string | null;
  per100g: Macros;
  servingG: number;
}

export type SearchError = 'offline' | 'rate_limited' | 'timeout' | 'bad_response' | 'unknown';

/** Source refs are safe to put in a URL path and in a food id (`foodIdSchema` in foods). */
export const SOURCE_REF_PATTERN = /^[A-Za-z0-9._-]{1,100}$/;

const macrosSchema = z.object({
  kcal: z.number().finite(),
  protein: z.number().finite(),
  carbs: z.number().finite(),
  fat: z.number().finite(),
});

/** Validates cached payloads on read: the cache is a trust boundary too (§9.2). */
export const onlineFoodSchema = z.object({
  id: z.string(),
  source: z.enum(ONLINE_SOURCES),
  sourceRef: z.string().regex(SOURCE_REF_PATTERN),
  nameAr: z.string().nullable(),
  nameEn: z.string().nullable(),
  brand: z.string().nullable(),
  per100g: macrosSchema,
  servingG: z.number().positive(),
});

export const onlineFoodId = (source: OnlineSource, ref: string) => `${source}:${ref}`;

/** Splits `usda:123` into its source and ref, or null for any other id. */
export const parseOnlineFoodId = (id: string): { source: OnlineSource; ref: string } | null => {
  const [source, ref, ...rest] = id.split(':');
  if (rest.length > 0 || !ref || !SOURCE_REF_PATTERN.test(ref)) return null;
  return source === 'usda' || source === 'off' ? { source, ref } : null;
};

export const isOnlineFoodId = (id: string) => parseOnlineFoodId(id) !== null;
