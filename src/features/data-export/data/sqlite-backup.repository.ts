import type { SQLiteBindValue, SQLiteDatabase } from 'expo-sqlite';

import { isMealTime } from '@/domain/nutrition';
import { buildSearchText } from '@/shared/lib/arabic-normalize';

import type { BackupFood, BackupFoodLog } from '../model/backup.schema';
import type { BackupRepository, PageRequest } from './backup.repository';

interface FoodLogRow {
  id: string;
  food_id: string | null;
  food_name_ar: string | null;
  food_name_en: string | null;
  date: string;
  meal_time: string;
  grams: number;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  created_at: number;
}

interface FoodRow {
  id: string;
  source: 'custom' | 'usda' | 'off';
  source_ref: string | null;
  name_ar: string | null;
  name_en: string | null;
  category: BackupFood['category'];
  meal_times: string | null;
  kcal_100g: number;
  protein_100g: number;
  carbs_100g: number;
  fat_100g: number;
  serving_g: number;
  serving_label_ar: string | null;
  serving_label_en: string | null;
  keywords: string | null;
  is_estimate: number;
  created_at: number;
  updated_at: number;
}

const toFoodLog = (row: FoodLogRow): BackupFoodLog => ({
  id: row.id,
  foodId: row.food_id,
  nameAr: row.food_name_ar,
  nameEn: row.food_name_en,
  date: row.date,
  // The CHECK constraint guarantees a valid value; the guard keeps the type honest.
  mealTime: isMealTime(row.meal_time) ? row.meal_time : 'snack',
  grams: row.grams,
  kcal: row.kcal,
  protein: row.protein,
  carbs: row.carbs,
  fat: row.fat,
  createdAt: row.created_at,
});

const toFood = (row: FoodRow): BackupFood => ({
  id: row.id,
  source: row.source,
  sourceRef: row.source_ref,
  nameAr: row.name_ar,
  nameEn: row.name_en,
  category: row.category,
  mealTimes: row.meal_times ? row.meal_times.split(',').filter(isMealTime) : null,
  per100g: {
    kcal: row.kcal_100g,
    protein: row.protein_100g,
    carbs: row.carbs_100g,
    fat: row.fat_100g,
  },
  servingG: row.serving_g,
  servingLabelAr: row.serving_label_ar,
  servingLabelEn: row.serving_label_en,
  keywords: row.keywords,
  isEstimate: row.is_estimate === 1,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const pageParams = ({ offset, limit }: PageRequest) => [
  Math.max(1, Math.floor(limit)),
  Math.max(0, Math.floor(offset)),
];

const INSERT_FOOD_SQL = `INSERT OR REPLACE INTO foods (id, source, source_ref, name_ar, name_en,
  category, meal_times, kcal_100g, protein_100g, carbs_100g, fat_100g, serving_g,
  serving_label_ar, serving_label_en, keywords, search_text, is_estimate, is_favorite,
  created_at, updated_at)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)`;

const foodParams = (food: BackupFood): SQLiteBindValue[] => [
  food.id,
  food.source,
  food.sourceRef,
  food.nameAr,
  food.nameEn,
  food.category,
  food.mealTimes && food.mealTimes.length > 0 ? food.mealTimes.join(',') : null,
  food.per100g.kcal,
  food.per100g.protein,
  food.per100g.carbs,
  food.per100g.fat,
  food.servingG,
  food.servingLabelAr,
  food.servingLabelEn,
  food.keywords,
  buildSearchText([food.nameAr, food.nameEn, food.keywords]),
  food.isEstimate ? 1 : 0,
  food.createdAt,
  food.updatedAt,
];

// A log keeps its food link only when that food exists here (a built-in food missing from this
// app version, or an online food that was never saved): otherwise NULL, like a deleted food.
const INSERT_LOG_SQL = `INSERT OR REPLACE INTO food_logs (id, food_id, food_name_ar, food_name_en,
  date, meal_time, grams, kcal, protein, carbs, fat, created_at)
VALUES (?, (SELECT id FROM foods WHERE id = ?), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

const logParams = (log: BackupFoodLog): SQLiteBindValue[] => [
  log.id,
  log.foodId,
  log.nameAr,
  log.nameEn,
  log.date,
  log.mealTime,
  log.grams,
  log.kcal,
  log.protein,
  log.carbs,
  log.fat,
  log.createdAt,
];

/** Runs one prepared statement for every item (much faster than a new statement per row). */
const insertAll = async <T>(
  db: SQLiteDatabase,
  sql: string,
  items: readonly T[],
  params: (item: T) => SQLiteBindValue[],
) => {
  if (items.length === 0) return;
  const statement = await db.prepareAsync(sql);
  try {
    for (const item of items) await statement.executeAsync(params(item));
  } finally {
    await statement.finalizeAsync();
  }
};

/** SQLite implementation. Parameterized statements only (§9.3). */
export const createSqliteBackupRepository = (db: SQLiteDatabase): BackupRepository => ({
  counts: async () => {
    const row = await db.getFirstAsync<{
      food_logs: number;
      weight: number;
      water_days: number;
      water_entries: number;
    }>(
      `SELECT (SELECT COUNT(*) FROM food_logs) AS food_logs,
              (SELECT COUNT(*) FROM weight_logs) AS weight,
              (SELECT COUNT(DISTINCT date) FROM water_logs) AS water_days,
              (SELECT COUNT(*) FROM water_logs) AS water_entries`,
    );
    return {
      foodLogs: row?.food_logs ?? 0,
      weight: row?.weight ?? 0,
      water: row?.water_days ?? 0,
      waterEntries: row?.water_entries ?? 0,
    };
  },

  foodLogs: async (page) => {
    const rows = await db.getAllAsync<FoodLogRow>(
      `SELECT id, food_id, food_name_ar, food_name_en, date, meal_time, grams, kcal, protein,
              carbs, fat, created_at
         FROM food_logs ORDER BY date, created_at, id LIMIT ? OFFSET ?`,
      pageParams(page),
    );
    return rows.map(toFoodLog);
  },

  weights: async (page) => {
    const rows = await db.getAllAsync<{ date: string; weight_kg: number; created_at: number }>(
      'SELECT date, weight_kg, created_at FROM weight_logs ORDER BY date LIMIT ? OFFSET ?',
      pageParams(page),
    );
    return rows.map((row) => ({
      date: row.date,
      weightKg: row.weight_kg,
      createdAt: row.created_at,
    }));
  },

  water: async (page) => {
    const rows = await db.getAllAsync<{ id: string; date: string; ml: number; created_at: number }>(
      'SELECT id, date, ml, created_at FROM water_logs ORDER BY date, created_at, id LIMIT ? OFFSET ?',
      pageParams(page),
    );
    return rows.map((row) => ({
      id: row.id,
      date: row.date,
      ml: row.ml,
      createdAt: row.created_at,
    }));
  },

  waterByDay: async (page) => {
    const rows = await db.getAllAsync<{ date: string; total_ml: number }>(
      `SELECT date, SUM(ml) AS total_ml FROM water_logs
        GROUP BY date ORDER BY date LIMIT ? OFFSET ?`,
      pageParams(page),
    );
    return rows.map((row) => ({ date: row.date, totalMl: row.total_ml }));
  },

  ownFoods: async () => {
    const rows = await db.getAllAsync<FoodRow>(
      `SELECT id, source, source_ref, name_ar, name_en, category, meal_times, kcal_100g,
              protein_100g, carbs_100g, fat_100g, serving_g, serving_label_ar, serving_label_en,
              keywords, is_estimate, created_at, updated_at
         FROM foods WHERE source <> 'seed' ORDER BY created_at, id`,
    );
    return rows.map(toFood);
  },

  favoriteIds: async () => {
    const rows = await db.getAllAsync<{ id: string }>(
      'SELECT id FROM foods WHERE is_favorite = 1 ORDER BY id',
    );
    return rows.map((row) => row.id);
  },

  replaceAll: async ({ foodLogs, weights, water, customFoods, onlineFoods, favorites }) => {
    await db.withTransactionAsync(async () => {
      await db.execAsync(`
        DELETE FROM food_logs;
        DELETE FROM weight_logs;
        DELETE FROM water_logs;
        DELETE FROM foods WHERE source <> 'seed';
        UPDATE foods SET is_favorite = 0 WHERE is_favorite = 1;
      `);
      await insertAll(db, INSERT_FOOD_SQL, [...customFoods, ...onlineFoods], foodParams);
      // A favorite whose food doesn't exist here matches no row and is skipped.
      await insertAll(db, 'UPDATE foods SET is_favorite = 1 WHERE id = ?', favorites, (id) => [id]);
      await insertAll(db, INSERT_LOG_SQL, foodLogs, logParams);
      await insertAll(
        db,
        'INSERT OR REPLACE INTO weight_logs (date, weight_kg, created_at) VALUES (?, ?, ?)',
        weights,
        (entry) => [entry.date, entry.weightKg, entry.createdAt],
      );
      await insertAll(
        db,
        'INSERT OR REPLACE INTO water_logs (id, date, ml, created_at) VALUES (?, ?, ?, ?)',
        water,
        (entry) => [entry.id, entry.date, entry.ml, entry.createdAt],
      );
    });
  },
});
