import { keepPreviousData, useQuery } from '@tanstack/react-query';

import type { MealTime } from '@/domain/nutrition';

import type { FoodQuery } from '../model/food';
import { foodKeys } from '../data/foods.keys';
import { useFoodsRepository } from '../data/foods.repository';

/** Local search results. Keeps the previous list while a new query loads (§7.2). */
export const useFoodSearch = (query: FoodQuery) => {
  const repository = useFoodsRepository();
  return useQuery({
    queryKey: foodKeys.list(query),
    queryFn: () => repository.search(query),
    staleTime: Infinity,
    placeholderData: keepPreviousData,
  });
};

/** Totals shown on the T2 tabs. */
export const useFoodCounts = () => {
  const repository = useFoodsRepository();
  return useQuery({
    queryKey: foodKeys.counts,
    queryFn: () => repository.counts(),
    staleTime: Infinity,
  });
};

/** One food (S1, S3 edit). Disabled when the id is invalid. */
export const useFood = (id: string | null) => {
  const repository = useFoodsRepository();
  return useQuery({
    queryKey: foodKeys.detail(id ?? ''),
    queryFn: () => repository.getById(id ?? ''),
    enabled: id !== null,
    staleTime: Infinity,
  });
};

/** Foods that fit a meal time, for suggestions (§15). */
export const useMealFoods = (mealTime: MealTime) => {
  const repository = useFoodsRepository();
  return useQuery({
    queryKey: foodKeys.meal(mealTime),
    queryFn: () => repository.listForMeal(mealTime),
    staleTime: Infinity,
  });
};
