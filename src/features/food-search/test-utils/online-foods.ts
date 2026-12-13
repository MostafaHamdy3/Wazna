/** Online foods and a fake search service for tests (not bundled: only tests import it). */
import type { FoodSearchService, OnlineSearchResult } from '../data/food-search.service';
import type { OnlineFood } from '../model/online-food';

export const usdaFood: OnlineFood = {
  id: 'usda:170379',
  source: 'usda',
  sourceRef: '170379',
  nameAr: null,
  nameEn: 'Quinoa, cooked',
  brand: null,
  per100g: { kcal: 120, protein: 4.4, carbs: 21.3, fat: 1.9 },
  servingG: 100,
};

export const offFood: OnlineFood = {
  id: 'off:3560071458720',
  source: 'off',
  sourceRef: '3560071458720',
  nameAr: 'حلوم',
  nameEn: 'Halloumi',
  brand: 'Carrefour',
  per100g: { kcal: 332, protein: 22, carbs: 2.1, fat: 26 },
  servingG: 60,
};

export const searchResult = (patch: Partial<OnlineSearchResult> = {}): OnlineSearchResult => ({
  foods: [usdaFood, offFood],
  failures: [],
  unsupported: [],
  retryAt: null,
  ...patch,
});

export const createFakeSearchService = (result: OnlineSearchResult = searchResult()) =>
  ({
    search: jest.fn(async () => result),
    getById: jest.fn<ReturnType<FoodSearchService['getById']>, [string, AbortSignal]>(
      async (id) => ({
        ok: true as const,
        data: [usdaFood, offFood].find((f) => f.id === id) ?? null,
      }),
    ),
  }) satisfies FoodSearchService;
