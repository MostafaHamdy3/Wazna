import type { Backup, BackupFood } from '../model/backup.schema';

export const customFood: BackupFood = {
  id: 'custom:1111',
  source: 'custom',
  sourceRef: null,
  nameAr: 'فول بالزيت',
  nameEn: null,
  category: 'breakfast',
  mealTimes: null,
  per100g: { kcal: 120, protein: 7, carbs: 15, fat: 4 },
  servingG: 200,
  servingLabelAr: 'طبق',
  servingLabelEn: 'Plate',
  keywords: null,
  isEstimate: false,
  createdAt: 1_700_000_000_000,
  updatedAt: 1_700_000_000_000,
};

export const onlineFood: BackupFood = {
  ...customFood,
  id: 'usda:2345',
  source: 'usda',
  sourceRef: '2345',
  nameAr: null,
  nameEn: 'Quinoa, cooked',
  category: 'online',
  servingLabelAr: null,
  servingLabelEn: null,
};

/** A valid v1 backup, as JSON-ready data. A fresh deep copy on every call: tests mutate it. */
export const validBackup = (): Backup => structuredClone(backup);

const backup: Backup = {
  exportVersion: 1,
  exportedAt: '2026-12-13T10:00:00.000Z',
  profile: {
    name: 'Ahmed',
    sex: 'male',
    age: 30,
    heightCm: 175,
    weightKg: 80,
    activity: 'moderate',
    goal: 'maintain',
  },
  foodLogs: [
    {
      id: 'log-1',
      foodId: 'seed:koshary',
      nameAr: 'كشري',
      nameEn: 'Koshary',
      date: '2026-12-01',
      mealTime: 'lunch',
      grams: 350,
      kcal: 560,
      protein: 17.5,
      carbs: 98,
      fat: 12,
      createdAt: 1_700_000_000_000,
    },
  ],
  weights: [{ date: '2026-12-01', weightKg: 80.4, createdAt: 1_700_000_000_000 }],
  water: [
    { id: 'w-1', date: '2026-12-01', ml: 250, createdAt: 1 },
    { id: 'w-2', date: '2026-12-01', ml: 250, createdAt: 2 },
    { id: 'w-3', date: '2026-12-02', ml: 300, createdAt: 3 },
  ],
  customFoods: [customFood],
  onlineFoods: [onlineFood],
  favorites: ['seed:koshary', 'custom:1111'],
};
