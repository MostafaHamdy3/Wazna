import { z } from 'zod';

import { FOOD_CATEGORIES, MEAL_TIMES } from '@/domain/nutrition';

/** Sanity limits for per-100 g values (§9.2). */
const KCAL_100G_MAX = 900;
const MACRO_100G_MAX = 100;
const SERVING_G_MAX = 2000;
const TEXT_MAX = 120;

const text = z.string().trim().min(1).max(TEXT_MAX);

export const seedItemSchema = z.object({
  /** Stored as `seed:<id>`; lowercase slug. */
  id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  nameAr: text,
  nameEn: text,
  category: z.enum(FOOD_CATEGORIES),
  mealTimes: z.array(z.enum(MEAL_TIMES)).min(1),
  per100g: z.object({
    kcal: z.number().min(0).max(KCAL_100G_MAX),
    protein: z.number().min(0).max(MACRO_100G_MAX),
    carbs: z.number().min(0).max(MACRO_100G_MAX),
    fat: z.number().min(0).max(MACRO_100G_MAX),
  }),
  serving: z.object({
    grams: z.number().positive().max(SERVING_G_MAX),
    labelAr: text,
    labelEn: text,
  }),
  keywords: z.array(text),
  isEstimate: z.boolean(),
  /** Where the values come from (USDA reference, recipe estimate…). */
  source: text,
});

export const seedFileSchema = z.object({
  seedVersion: z.number().int().positive(),
  items: z.array(seedItemSchema).min(1),
});

export type SeedItem = z.infer<typeof seedItemSchema>;
export type SeedFile = z.infer<typeof seedFileSchema>;
