import type { SQLiteDatabase } from 'expo-sqlite';

import seed from '@/data/meals.seed.json';

import { pruneOnlineSearchCache } from './online-cache';
import { runMigrations } from './run-migrations';
import { runSeed } from './seed/run-seed';
import { mmkvSeedVersionStore } from './seed/seed-version-store';
import { unlockDatabase } from './unlock';

/**
 * SQLiteProvider `onInit` (§12.2): unlock → WAL + foreign keys → migrate → seed → prune cache.
 */
export const initDatabase = async (db: SQLiteDatabase, keyHex: string): Promise<void> => {
  await unlockDatabase(db, keyHex); // first statement on the connection
  await db.execAsync('PRAGMA journal_mode = WAL;');
  await db.execAsync('PRAGMA foreign_keys = ON;');
  await runMigrations(db);
  await runSeed(db, seed, mmkvSeedVersionStore);
  await pruneOnlineSearchCache(db, Date.now());
};
