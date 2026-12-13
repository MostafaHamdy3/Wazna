import { z } from 'zod';

import { ARABIC_LETTER } from '../../model/ar-en-terms';
import type { OnlineFood } from '../../model/online-food';
import { cleanText, toNumber, toOnlineFood } from '../sanitize';

const KJ_PER_KCAL = 4.184;

const productSchema = z.object({
  code: z.union([z.string(), z.number()]).transform(String),
  product_name: z.unknown().optional(),
  product_name_ar: z.unknown().optional(),
  product_name_en: z.unknown().optional(),
  brands: z.unknown().optional(),
  nutriments: z.record(z.string(), z.unknown()).default({}),
  serving_quantity: z.unknown().optional(),
});

export const offSearchResponseSchema = z.object({ products: z.array(z.unknown()) });
export const offProductResponseSchema = z.object({ product: z.unknown() });

/** The first brand of «Brand A, Brand B». */
const firstBrand = (brands: unknown) => {
  const text = cleanText(brands);
  return text ? (text.split(',')[0]?.trim() ?? null) : null;
};

/** Energy in kcal; falls back to `energy_100g` (kJ) ÷ 4.184 (§13.5). */
const kcalOf = (nutriments: Record<string, unknown>) => {
  const kcal = toNumber(nutriments['energy-kcal_100g']);
  if (kcal !== null) return kcal;
  const kj = toNumber(nutriments['energy_100g']);
  return kj === null ? null : kj / KJ_PER_KCAL;
};

/** One OFF product → OnlineFood, or null when kcal or protein is missing (§13.5). */
export const normalizeOffProduct = (item: unknown): OnlineFood | null => {
  const parsed = productSchema.safeParse(item);
  if (!parsed.success) return null;
  const p = parsed.data;
  const protein = toNumber(p.nutriments['proteins_100g']);
  if (protein === null) return null;

  // The generic name fills whichever language it is written in.
  const generic = cleanText(p.product_name);
  const genericIsArabic = generic !== null && ARABIC_LETTER.test(generic);
  return toOnlineFood({
    source: 'off',
    ref: p.code,
    nameAr: cleanText(p.product_name_ar) ?? (genericIsArabic ? generic : null),
    nameEn: cleanText(p.product_name_en) ?? (genericIsArabic ? null : generic),
    brand: firstBrand(p.brands),
    kcal: kcalOf(p.nutriments),
    protein,
    carbs: toNumber(p.nutriments['carbohydrates_100g']),
    fat: toNumber(p.nutriments['fat_100g']),
    servingG: toNumber(p.serving_quantity),
  });
};
