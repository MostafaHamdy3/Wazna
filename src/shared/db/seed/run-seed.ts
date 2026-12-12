import type { SQLiteDatabase } from 'expo-sqlite';

import { logger } from '@/shared/lib/logger';

import { SEED_UPSERT_SQL, seedRowParams } from './seed-row';
import { seedFileSchema } from './seed.schema';

/** Where the last applied seed version is kept (MMKV `wazna.seedVersion` in the app). */
export interface SeedVersionStore {
  get: () => number;
  set: (version: number) => void;
}

/**
 * §12.3: when the bundled seed is newer than the applied one (or no seed food exists, e.g. the
 * DB was recreated), upsert every item in one transaction, keeping favorites. The JSON is only
 * validated when a seed actually runs (§7.5). Returns true when it seeded.
 */
export const runSeed = async (
  db: SQLiteDatabase,
  seed: { seedVersion: number },
  versions: SeedVersionStore,
  now: number = Date.now(),
): Promise<boolean> => {
  if (seed.seedVersion <= versions.get() && (await hasSeedFoods(db))) return false;

  const parsed = seedFileSchema.safeParse(seed);
  if (!parsed.success) {
    // The seed unit test guards this; never brick startup over it.
    logger.error('seed is invalid, skipped', parsed.error.issues.length);
    return false;
  }

  await db.withTransactionAsync(async () => {
    const statement = await db.prepareAsync(SEED_UPSERT_SQL);
    try {
      for (const item of parsed.data.items) {
        await statement.executeAsync(seedRowParams(item, now));
      }
    } finally {
      await statement.finalizeAsync();
    }
  });
  versions.set(parsed.data.seedVersion);
  return true;
};

const hasSeedFoods = async (db: SQLiteDatabase): Promise<boolean> => {
  const row = await db.getFirstAsync<{ found: number }>(
    "SELECT EXISTS (SELECT 1 FROM foods WHERE source = 'seed') AS found",
  );
  return (row?.found ?? 0) === 1;
};
