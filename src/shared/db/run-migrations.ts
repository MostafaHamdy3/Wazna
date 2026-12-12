import type { SQLiteDatabase } from 'expo-sqlite';

import { migrations, type Migration } from './migrations';

/** Runs pending migrations, each in its own transaction, bumping user_version. */
export const runMigrations = async (
  db: SQLiteDatabase,
  list: readonly Migration[] = migrations,
): Promise<number> => {
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version;');
  let current = row?.user_version ?? 0;

  const pending = list.filter((m) => m.version > current).sort((a, b) => a.version - b.version);
  for (const migration of pending) {
    await db.withTransactionAsync(async () => {
      await db.execAsync(migration.sql);
      // user_version can't be bound; the value is a trusted integer from this file.
      await db.execAsync(`PRAGMA user_version = ${Math.trunc(migration.version)};`);
    });
    current = migration.version;
  }
  return current;
};
