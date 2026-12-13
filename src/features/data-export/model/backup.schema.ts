import { z } from 'zod';

import { FOOD_CATEGORIES, MEAL_TIMES, PROFILE_LIMITS } from '@/domain/nutrition';
import { profileSchema } from '@/features/profile';
import { isDateKey } from '@/shared/lib/date';
import { cleanText } from '@/shared/lib/text';

import { EXPORT_VERSION } from './export-options';

/**
 * The JSON backup (§20.5) and its validation on restore (§9.2). The file comes from outside
 * the app, so every value is bounded: names trimmed to 120 chars, numbers finite and in range,
 * ids shaped like ours. Anything else rejects the whole file.
 */

const NAME_MAX = 120;
const LABEL_MAX = 60;
const KEYWORDS_MAX = 500;
const ID_MAX = 100;
/** Generous caps: years of daily logs fit well inside them. */
const MAX_ROWS = 200_000;
const MAX_FOODS = 20_000;

const text = (max: number) => z.string().transform(cleanText).pipe(z.string().max(max));
const nullableText = (max: number) =>
  text(max)
    .nullable()
    .transform((value) => (value === '' ? null : value));

const amount = (max: number) => z.number().min(0).max(max);
const dateKey = z.string().refine(isDateKey);
const timestamp = z.number().int().nonnegative();
const id = z.string().min(1).max(ID_MAX);

const foodSchema = z.object({
  id,
  source: z.enum(['custom', 'usda', 'off']),
  sourceRef: nullableText(ID_MAX),
  nameAr: nullableText(NAME_MAX),
  nameEn: nullableText(NAME_MAX),
  category: z.enum([...FOOD_CATEGORIES, 'online'] as const),
  mealTimes: z.array(z.enum(MEAL_TIMES)).max(MEAL_TIMES.length).nullable(),
  // Per 100 g. Custom foods are entered per serving, so tiny servings scale up a lot.
  per100g: z.object({
    kcal: amount(1_000_000),
    protein: amount(100_000),
    carbs: amount(100_000),
    fat: amount(100_000),
  }),
  servingG: z.number().positive().max(10_000),
  servingLabelAr: nullableText(LABEL_MAX),
  servingLabelEn: nullableText(LABEL_MAX),
  keywords: nullableText(KEYWORDS_MAX),
  isEstimate: z.boolean(),
  createdAt: timestamp,
  updatedAt: timestamp,
});

const foodLogSchema = z.object({
  id,
  foodId: id.nullable(),
  nameAr: nullableText(NAME_MAX),
  nameEn: nullableText(NAME_MAX),
  date: dateKey,
  mealTime: z.enum(MEAL_TIMES),
  grams: z.number().positive().max(100_000),
  kcal: amount(1_000_000),
  protein: amount(100_000),
  carbs: amount(100_000),
  fat: amount(100_000),
  createdAt: timestamp,
});

const weightSchema = z.object({
  date: dateKey,
  weightKg: z.number().min(PROFILE_LIMITS.weightKg.min).max(PROFILE_LIMITS.weightKg.max),
  createdAt: timestamp,
});

const waterSchema = z.object({
  id,
  date: dateKey,
  ml: z.number().int().positive().max(10_000),
  createdAt: timestamp,
});

/** Own foods must carry their source in the id, and never a built-in (`seed:`) id. */
const ownFoodId = (food: z.infer<typeof foodSchema>) => food.id.startsWith(`${food.source}:`);

export const backupSchema = z.object({
  exportVersion: z.literal(EXPORT_VERSION),
  exportedAt: z.iso.datetime(),
  profile: profileSchema,
  foodLogs: z.array(foodLogSchema).max(MAX_ROWS),
  weights: z.array(weightSchema).max(MAX_ROWS),
  water: z.array(waterSchema).max(MAX_ROWS),
  customFoods: z
    .array(foodSchema.refine((food) => food.source === 'custom' && ownFoodId(food)))
    .max(MAX_FOODS),
  onlineFoods: z
    .array(foodSchema.refine((food) => food.source !== 'custom' && ownFoodId(food)))
    .max(MAX_FOODS),
  favorites: z.array(id).max(MAX_FOODS),
});

export type Backup = z.infer<typeof backupSchema>;
export type BackupFood = Backup['customFoods'][number];
export type BackupFoodLog = Backup['foodLogs'][number];
export type BackupWeight = Backup['weights'][number];
export type BackupWater = Backup['water'][number];
/** Everything restore writes to SQLite (the profile goes to its store). */
export type BackupRecords = Omit<Backup, 'exportVersion' | 'exportedAt' | 'profile'>;
