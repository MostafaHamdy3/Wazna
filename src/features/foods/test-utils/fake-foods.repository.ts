/** In-memory FoodsRepository for component tests (not bundled: only tests import it). */
import type { MealTime } from '@/domain/nutrition';
import type { OnlineFood } from '@/features/food-search';
import { buildSearchText, searchTokens } from '@/shared/lib/arabic-normalize';

import type { FoodsRepository } from '../data/foods.repository';
import { MY_FOOD_SOURCES, type Food } from '../model/food';
import { onlineToFood } from '../model/online-food-mapping';

export const koshary: Food = {
  id: 'seed:koshary',
  source: 'seed',
  nameAr: 'كشري',
  nameEn: 'Koshary',
  category: 'egyptian_dishes',
  mealTimes: ['lunch', 'dinner'],
  per100g: { kcal: 160, protein: 5, carbs: 28, fat: 3.5 },
  servingG: 350,
  servingLabelAr: 'طبق متوسط',
  servingLabelEn: '1 medium plate',
  isEstimate: true,
  isFavorite: false,
};

export const chicken: Food = {
  id: 'seed:grilled-chicken',
  source: 'seed',
  nameAr: 'صدر فراخ مشوي',
  nameEn: 'Grilled chicken breast',
  category: 'proteins',
  mealTimes: null,
  per100g: { kcal: 165, protein: 31, carbs: 0, fat: 3.6 },
  servingG: 150,
  servingLabelAr: 'قطعة متوسطة',
  servingLabelEn: '1 medium piece',
  isEstimate: false,
  isFavorite: false,
};

/** In-memory fake honoring the repository contract (same filters, favorites first). */
export const createFakeFoods = (initial: Food[] = [koshary, chicken]) => {
  let foods = [...initial];
  const repo = {
    search: jest.fn<ReturnType<FoodsRepository['search']>, Parameters<FoodsRepository['search']>>(
      async ({ text, category, tab }) => {
        const tokens = searchTokens(text);
        return foods
          .filter((f) => !category || f.category === category)
          .filter((f) => tab !== 'favorites' || f.isFavorite)
          .filter(
            (f) => tab !== 'mine' || (MY_FOOD_SOURCES as readonly string[]).includes(f.source),
          )
          .filter((f) => {
            const haystack = buildSearchText([f.nameAr, f.nameEn]);
            return tokens.every((token) => haystack.includes(token));
          })
          .sort((a, b) => Number(b.isFavorite) - Number(a.isFavorite));
      },
    ),
    counts: jest.fn(async () => ({
      all: foods.length,
      favorites: foods.filter((f) => f.isFavorite).length,
      mine: foods.filter((f) => f.source !== 'seed').length,
    })),
    listForMeal: jest.fn(async (mealTime: MealTime) =>
      foods.filter((f) => !f.mealTimes || f.mealTimes.includes(mealTime)),
    ),
    getById: jest.fn(async (id: string) => foods.find((f) => f.id === id) ?? null),
    setFavorite: jest.fn(async (id: string, favorite: boolean) => {
      foods = foods.map((f) => (f.id === id ? { ...f, isFavorite: favorite } : f));
    }),
    createCustom: jest.fn(async () => 'custom:new'),
    updateCustom: jest.fn(async () => {}),
    upsertOnline: jest.fn(async (online: OnlineFood) => {
      const saved = foods.find((f) => f.id === online.id);
      foods = [
        ...foods.filter((f) => f.id !== online.id),
        { ...onlineToFood(online), isFavorite: saved?.isFavorite ?? false },
      ];
    }),
    deleteCustom: jest.fn(async (id: string) => {
      foods = foods.filter((f) => f.id !== id || f.source !== 'custom');
    }),
  } satisfies FoodsRepository;
  return repo;
};
