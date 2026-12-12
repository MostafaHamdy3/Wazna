import type { SQLiteDatabase } from 'expo-sqlite';

import seed from '@/data/meals.seed.json';

import { runSeed, type SeedVersionStore } from '../seed/run-seed';
import { SEED_UPSERT_SQL, seedRowParams } from '../seed/seed-row';
import { seedFileSchema, type SeedItem } from '../seed/seed.schema';

const item: SeedItem = {
  id: 'koshary',
  nameAr: 'كشري',
  nameEn: 'Koshary',
  category: 'egyptian_dishes',
  mealTimes: ['lunch', 'dinner'],
  per100g: { kcal: 160, protein: 5, carbs: 28, fat: 3.5 },
  serving: { grams: 350, labelAr: 'طبق متوسط', labelEn: '1 medium plate' },
  keywords: ['كشرى', 'koshari'],
  isEstimate: true,
  source: 'estimate:egyptian-recipe',
};

const fakeDb = (hasSeedFoods: boolean) => {
  const statement = {
    executeAsync: jest.fn(async () => ({})),
    finalizeAsync: jest.fn(async () => {}),
  };
  const db = {
    statement,
    getFirstAsync: jest.fn(async () => ({ found: hasSeedFoods ? 1 : 0 })),
    prepareAsync: jest.fn(async () => statement),
    withTransactionAsync: jest.fn(async (task: () => Promise<void>) => task()),
  };
  return db as typeof db & SQLiteDatabase;
};

const memoryVersions = (initial: number): SeedVersionStore & { value: number } => {
  const store = {
    value: initial,
    get: () => store.value,
    set: (v: number) => {
      store.value = v;
    },
  };
  return store;
};

describe('meals.seed.json (§9.2)', () => {
  it('is valid', () => {
    const result = seedFileSchema.safeParse(seed);
    expect(result.error?.issues).toBeUndefined();
  });

  it('has unique ids', () => {
    const ids = seed.items.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('seed upsert', () => {
  it('keeps favorites and created_at on conflict (§12.3)', () => {
    const [, update] = SEED_UPSERT_SQL.split('DO UPDATE SET');
    expect(update).toBeDefined();
    expect(update).not.toContain('is_favorite');
    expect(update).not.toContain('created_at');
    expect(update).toContain('search_text = excluded.search_text');
  });

  it('binds one value per column, with a normalized search_text', () => {
    const params = seedRowParams(item, 7);
    const placeholders = (SEED_UPSERT_SQL.match(/\?/g) ?? []).length;
    expect(params).toHaveLength(placeholders);
    expect(params[0]).toBe('seed:koshary');
    expect(params).toContain('lunch,dinner');
    expect(params).toContain('كشري koshary كشري koshari');
  });
});

describe('runSeed', () => {
  it('seeds every item in one transaction and saves the version', async () => {
    const db = fakeDb(false);
    const versions = memoryVersions(0);
    await expect(runSeed(db, seed, versions)).resolves.toBe(true);
    expect(db.withTransactionAsync).toHaveBeenCalledTimes(1);
    expect(db.statement.executeAsync).toHaveBeenCalledTimes(seed.items.length);
    expect(db.statement.finalizeAsync).toHaveBeenCalled();
    expect(versions.value).toBe(seed.seedVersion);
  });

  it('skips when the version is current and seed foods exist', async () => {
    const db = fakeDb(true);
    await expect(runSeed(db, seed, memoryVersions(seed.seedVersion))).resolves.toBe(false);
    expect(db.prepareAsync).not.toHaveBeenCalled();
  });

  it('re-seeds when the foods are gone even if the version is current', async () => {
    await expect(runSeed(fakeDb(false), seed, memoryVersions(seed.seedVersion))).resolves.toBe(
      true,
    );
  });

  it('re-seeds when the bundled seed is newer', async () => {
    await expect(
      runSeed(fakeDb(true), { ...seed, seedVersion: seed.seedVersion + 1 }, memoryVersions(1)),
    ).resolves.toBe(true);
  });

  it('skips an invalid seed without throwing', async () => {
    const db = fakeDb(false);
    await expect(runSeed(db, { seedVersion: 9 }, memoryVersions(0))).resolves.toBe(false);
    expect(db.withTransactionAsync).not.toHaveBeenCalled();
  });
});
