import { z } from 'zod';

import type { OnlineFood } from '../../model/online-food';
import { mapValid, toNumber, toOnlineFood } from '../sanitize';

/** FDC nutrient ids (§13.4). kcal falls back to the Atwater values, KCAL units only. */
const NUTRIENT = { kcal: [1008, 2047, 2048], protein: 1003, fat: 1004, carbs: 1005 } as const;

interface Nutrient {
  id: number;
  amount: number;
  unit: string;
}

// Search results: { nutrientId, value, unitName }.
const searchNutrientSchema = z
  .object({ nutrientId: z.number(), value: z.unknown(), unitName: z.string().optional() })
  .transform((n): Nutrient | null => {
    const amount = toNumber(n.value);
    return amount === null ? null : { id: n.nutrientId, amount, unit: n.unitName ?? '' };
  });

// Food details: { nutrient: { id, unitName }, amount }.
const detailNutrientSchema = z
  .object({
    nutrient: z.object({ id: z.number(), unitName: z.string().optional() }),
    amount: z.unknown(),
  })
  .transform((n): Nutrient | null => {
    const amount = toNumber(n.amount);
    return amount === null ? null : { id: n.nutrient.id, amount, unit: n.nutrient.unitName ?? '' };
  });

const nutrientSchema = z.union([searchNutrientSchema, detailNutrientSchema]);

const foodSchema = z.object({
  fdcId: z.number().int().positive(),
  description: z.string(),
  brandOwner: z.string().nullish(),
  foodNutrients: z.array(z.unknown()).default([]),
});

export const usdaSearchResponseSchema = z.object({ foods: z.array(z.unknown()) });

const readNutrients = (items: readonly unknown[]): Nutrient[] =>
  mapValid(items, (item) => {
    const parsed = nutrientSchema.safeParse(item);
    return parsed.success ? parsed.data : null;
  });

const amountOf = (nutrients: Nutrient[], id: number) =>
  nutrients.find((n) => n.id === id)?.amount ?? null;

const kcalOf = (nutrients: Nutrient[]) => {
  for (const id of NUTRIENT.kcal) {
    const found = nutrients.find((n) => n.id === id && n.unit.toUpperCase() === 'KCAL');
    if (found) return found.amount;
  }
  return null;
};

/** One FDC food (search item or details) → OnlineFood, or null to drop it. Default serving 100 g. */
export const normalizeUsdaFood = (item: unknown): OnlineFood | null => {
  const parsed = foodSchema.safeParse(item);
  if (!parsed.success) return null;
  const food = parsed.data;
  const nutrients = readNutrients(food.foodNutrients);
  return toOnlineFood({
    source: 'usda',
    ref: String(food.fdcId),
    nameAr: null,
    nameEn: food.description,
    brand: food.brandOwner,
    kcal: kcalOf(nutrients),
    protein: amountOf(nutrients, NUTRIENT.protein),
    carbs: amountOf(nutrients, NUTRIENT.carbs),
    fat: amountOf(nutrients, NUTRIENT.fat),
    servingG: null,
  });
};
