import type { SQLiteDatabase } from 'expo-sqlite';

import { roundKg, type WeightEntry } from '../model/weight-entry';
import type { WeightRepository } from './weight.repository';

interface WeightRow {
  date: string;
  weight_kg: number;
}

interface HistoryRow extends WeightRow {
  previous_kg: number | null;
}

const toEntry = (row: WeightRow): WeightEntry => ({ date: row.date, weightKg: row.weight_kg });

/** SQLite implementation. Parameterized statements only (§9.3). `date` is the primary key, so every query is indexed. */
export const createSqliteWeightRepository = (db: SQLiteDatabase): WeightRepository => ({
  upsert: async (date, weightKg) => {
    await db.runAsync(
      `INSERT INTO weight_logs (date, weight_kg, created_at) VALUES (?, ?, ?)
       ON CONFLICT(date) DO UPDATE SET weight_kg = excluded.weight_kg`,
      [date, roundKg(weightKg), Date.now()],
    );
  },

  addFirstIfEmpty: async (date, weightKg) => {
    // One statement, so the emptiness check and the insert can't interleave with another write.
    const result = await db.runAsync(
      `INSERT INTO weight_logs (date, weight_kg, created_at)
       SELECT ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM weight_logs)`,
      [date, roundKg(weightKg), Date.now()],
    );
    return result.changes > 0;
  },

  byDate: async (date) => {
    const row = await db.getFirstAsync<WeightRow>(
      'SELECT date, weight_kg FROM weight_logs WHERE date = ?',
      [date],
    );
    return row ? toEntry(row) : null;
  },

  remove: async (date) => {
    // One statement, so "another weigh-in exists" can't change between the check and the delete.
    const result = await db.runAsync(
      `DELETE FROM weight_logs
       WHERE date = ? AND EXISTS (SELECT 1 FROM weight_logs WHERE date <> ?)`,
      [date, date],
    );
    return result.changes > 0;
  },

  latest: async () => {
    const row = await db.getFirstAsync<WeightRow>(
      'SELECT date, weight_kg FROM weight_logs ORDER BY date DESC LIMIT 1',
    );
    return row ? toEntry(row) : null;
  },

  first: async () => {
    const row = await db.getFirstAsync<WeightRow>(
      'SELECT date, weight_kg FROM weight_logs ORDER BY date ASC LIMIT 1',
    );
    return row ? toEntry(row) : null;
  },

  list: async ({ limit, cursor }) => {
    // The previous weigh-in comes from a correlated lookup on the primary key: one indexed
    // step per row of the page, never a scan of the whole history.
    const rows = await db.getAllAsync<HistoryRow>(
      `SELECT w.date, w.weight_kg,
         (SELECT p.weight_kg FROM weight_logs p WHERE p.date < w.date ORDER BY p.date DESC LIMIT 1)
           AS previous_kg
       FROM weight_logs w
       WHERE (? IS NULL OR w.date < ?)
       ORDER BY w.date DESC
       LIMIT ?`,
      [cursor, cursor, Math.max(1, Math.floor(limit))],
    );
    return rows.map((row) => ({
      ...toEntry(row),
      diffKg: row.previous_kg === null ? null : roundKg(row.weight_kg - row.previous_kg),
    }));
  },

  since: async (from) => {
    const rows = await db.getAllAsync<WeightRow>(
      'SELECT date, weight_kg FROM weight_logs WHERE (? IS NULL OR date >= ?) ORDER BY date ASC',
      [from, from],
    );
    return rows.map(toEntry);
  },
});
