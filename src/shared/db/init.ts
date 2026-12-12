import type { SQLiteDatabase } from 'expo-sqlite';

import { runMigrations } from './run-migrations';
import { unlockDatabase } from './unlock';

/**
 * SQLiteProvider `onInit` (§12.2): unlock → WAL + foreign keys → migrate.
 * Seeding and cache pruning are added in Phase 5.
 */
export const initDatabase = async (db: SQLiteDatabase, keyHex: string): Promise<void> => {
  await unlockDatabase(db, keyHex); // first statement on the connection
  await db.execAsync('PRAGMA journal_mode = WAL;');
  await db.execAsync('PRAGMA foreign_keys = ON;');
  await runMigrations(db);
};
