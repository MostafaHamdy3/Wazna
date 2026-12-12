import { randomUUID } from 'expo-crypto';
import type { SQLiteDatabase } from 'expo-sqlite';

import type { WaterRepository } from './water.repository';

/** SQLite implementation. Parameterized statements only (§9.3). */
export const createSqliteWaterRepository = (db: SQLiteDatabase): WaterRepository => ({
  add: async (date, ml, count = 1) => {
    const now = Date.now();
    // One transaction for several glasses (§7.5).
    await db.withTransactionAsync(async () => {
      for (let i = 0; i < count; i++) {
        await db.runAsync('INSERT INTO water_logs (id, date, ml, created_at) VALUES (?, ?, ?, ?)', [
          randomUUID(),
          date,
          Math.round(ml),
          now + i,
        ]);
      }
    });
  },

  undoLast: async (date, count = 1) => {
    await db.runAsync(
      `DELETE FROM water_logs WHERE id IN (
         SELECT id FROM water_logs WHERE date = ? ORDER BY created_at DESC, rowid DESC LIMIT ?
       )`,
      [date, Math.max(0, Math.floor(count))],
    );
  },

  totalByDate: async (date) => {
    const row = await db.getFirstAsync<{ total: number }>(
      'SELECT COALESCE(SUM(ml), 0) AS total FROM water_logs WHERE date = ?',
      [date],
    );
    return row?.total ?? 0;
  },
});
