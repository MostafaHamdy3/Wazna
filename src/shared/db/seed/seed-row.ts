import { buildSearchText } from '@/shared/lib/arabic-normalize';

import type { SeedItem } from './seed.schema';

/** Columns written for a seed food, in the order of SEED_UPSERT_SQL's VALUES. */
const COLUMNS = [
  'id',
  'source',
  'source_ref',
  'name_ar',
  'name_en',
  'category',
  'meal_times',
  'kcal_100g',
  'protein_100g',
  'carbs_100g',
  'fat_100g',
  'serving_g',
  'serving_label_ar',
  'serving_label_en',
  'keywords',
  'search_text',
  'is_estimate',
  'created_at',
  'updated_at',
] as const;

/** Never overwritten by a re-seed: the user's favorite and the first-seen time (§12.3). */
const KEEP_ON_UPDATE = new Set<string>(['id', 'created_at']);

/**
 * Upsert for one seed food. Column names are constants from this file, never user values;
 * every value is bound (§9.3). `is_favorite` isn't listed, so it keeps its value on conflict.
 */
export const SEED_UPSERT_SQL = `INSERT INTO foods (${COLUMNS.join(', ')})
VALUES (${COLUMNS.map(() => '?').join(', ')})
ON CONFLICT(id) DO UPDATE SET ${COLUMNS.filter((c) => !KEEP_ON_UPDATE.has(c))
  .map((c) => `${c} = excluded.${c}`)
  .join(', ')}`;

export const seedFoodId = (slug: string) => `seed:${slug}`;

/** Bound values for SEED_UPSERT_SQL. */
export const seedRowParams = (item: SeedItem, now: number): (string | number)[] => [
  seedFoodId(item.id),
  'seed',
  item.id,
  item.nameAr,
  item.nameEn,
  item.category,
  item.mealTimes.join(','),
  item.per100g.kcal,
  item.per100g.protein,
  item.per100g.carbs,
  item.per100g.fat,
  item.serving.grams,
  item.serving.labelAr,
  item.serving.labelEn,
  item.keywords.join(' '),
  buildSearchText([item.nameAr, item.nameEn, ...item.keywords]),
  item.isEstimate ? 1 : 0,
  now,
  now,
];
