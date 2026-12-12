import { randomUUID } from 'expo-crypto';
import type { SQLiteDatabase } from 'expo-sqlite';

import { EMPTY_TOTALS, isMealTime } from '@/domain/nutrition';

import type { LogEntry } from '../model/log-entry';
import type { LogsRepository } from './logs.repository';

interface LogRow {
  id: string;
  food_id: string | null;
  date: string;
  food_name_ar: string | null;
  food_name_en: string | null;
  meal_time: string;
  grams: number;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  created_at: number;
  serving_g: number | null;
  serving_label_ar: string | null;
  serving_label_en: string | null;
}

const toEntry = (row: LogRow): LogEntry => ({
  id: row.id,
  foodId: row.food_id,
  date: row.date,
  nameAr: row.food_name_ar,
  nameEn: row.food_name_en,
  // The CHECK constraint guarantees a valid value; the guard keeps the type honest.
  mealTime: isMealTime(row.meal_time) ? row.meal_time : 'snack',
  grams: row.grams,
  kcal: row.kcal,
  protein: row.protein,
  carbs: row.carbs,
  fat: row.fat,
  createdAt: row.created_at,
  servingG: row.serving_g,
  servingLabelAr: row.serving_label_ar,
  servingLabelEn: row.serving_label_en,
});

/** An entry + its food's serving (NULL once the food is deleted). */
const SELECT_ENTRY = `
  SELECT l.id, l.food_id, l.date, l.food_name_ar, l.food_name_en, l.meal_time, l.grams,
         l.kcal, l.protein, l.carbs, l.fat, l.created_at,
         f.serving_g, f.serving_label_ar, f.serving_label_en
    FROM food_logs l
    LEFT JOIN foods f ON f.id = l.food_id`;

/**
 * One macro for `?` grams: from the food when it still exists, else the entry's own snapshot
 * rescaled (SET expressions read the row's old values). Same 1-decimal rounding as `add`.
 */
const rescaled = (column: 'kcal' | 'protein' | 'carbs' | 'fat') =>
  `${column} = COALESCE(
     (SELECT ROUND(f.${column}_100g * ? / 100, 1) FROM foods f WHERE f.id = food_logs.food_id),
     ROUND(${column} * ? / grams, 1))`;

/** SQLite implementation. Parameterized statements only; sums in SQL (§7.5, §9.3). */
export const createSqliteLogsRepository = (db: SQLiteDatabase): LogsRepository => ({
  add: async ({ foodId, date, mealTime, grams }) => {
    const id = randomUUID();
    // Snapshot copied from the food in SQL: same 1-decimal scaling as domain `scale()` (§11.3).
    const result = await db.runAsync(
      `INSERT INTO food_logs (id, food_id, food_name_ar, food_name_en, date, meal_time, grams,
                              kcal, protein, carbs, fat, created_at)
       SELECT ?, id, name_ar, name_en, ?, ?, ?,
              ROUND(kcal_100g * ? / 100, 1), ROUND(protein_100g * ? / 100, 1),
              ROUND(carbs_100g * ? / 100, 1), ROUND(fat_100g * ? / 100, 1), ?
         FROM foods WHERE id = ?`,
      [id, date, mealTime, grams, grams, grams, grams, grams, Date.now(), foodId],
    );
    return result.changes > 0 ? id : null;
  },

  update: async (id, { grams, mealTime }) => {
    const result = await db.runAsync(
      `UPDATE food_logs
          SET meal_time = ?, grams = ?,
              ${rescaled('kcal')}, ${rescaled('protein')}, ${rescaled('carbs')}, ${rescaled('fat')}
        WHERE id = ?`,
      [mealTime, grams, grams, grams, grams, grams, grams, grams, grams, grams, id],
    );
    return result.changes > 0;
  },

  remove: async (id) => {
    await db.runAsync('DELETE FROM food_logs WHERE id = ?', [id]);
  },

  listByDate: async (date) => {
    const rows = await db.getAllAsync<LogRow>(
      `${SELECT_ENTRY} WHERE l.date = ? ORDER BY l.created_at ASC, l.rowid ASC`,
      [date],
    );
    return rows.map(toEntry);
  },

  getById: async (id) => {
    const row = await db.getFirstAsync<LogRow>(`${SELECT_ENTRY} WHERE l.id = ?`, [id]);
    return row ? toEntry(row) : null;
  },

  dailyTotals: async (date) => {
    const row = await db.getFirstAsync<typeof EMPTY_TOTALS>(
      `SELECT COALESCE(SUM(kcal), 0) AS kcal, COALESCE(SUM(protein), 0) AS protein,
              COALESCE(SUM(carbs), 0) AS carbs, COALESCE(SUM(fat), 0) AS fat
         FROM food_logs WHERE date = ?`,
      [date],
    );
    return row ?? EMPTY_TOTALS;
  },

  loggedDates: async (from, to) => {
    const rows = await db.getAllAsync<{ date: string }>(
      'SELECT DISTINCT date FROM food_logs WHERE date BETWEEN ? AND ? ORDER BY date',
      [from, to],
    );
    return rows.map((r) => r.date);
  },
});
