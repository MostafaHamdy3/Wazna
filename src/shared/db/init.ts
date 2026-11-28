import type { SQLiteDatabase } from 'expo-sqlite';

import { unlockDatabase } from './encryption';
import { runMigrations } from './migrations';

export const DATABASE_NAME = 'wazna.db';

/**
 * SQLiteProvider `onInit` (§12.2): unlock → WAL + foreign keys → migrate.
 * Seeding and cache pruning are added in Phase 5.
 */
export async function initDatabase(db: SQLiteDatabase, keyHex: string): Promise<void> {
  await unlockDatabase(db, keyHex); // first statement on the connection
  await db.execAsync('PRAGMA journal_mode = WAL;');
  await db.execAsync('PRAGMA foreign_keys = ON;');
  await runMigrations(db);
}
