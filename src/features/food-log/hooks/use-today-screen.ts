import { router } from 'expo-router';
import { useState } from 'react';

import type { MealTime } from '@/domain/nutrition';
import { todayKey, type DateKey } from '@/shared/lib/date';
import { useTabBarInset } from '@/shared/ui';

import { useMealSections } from './use-meal-sections';

/** T1 state: the selected day (local, defaults to today) and the meal sections. */
export const useTodayScreen = () => {
  const today = todayKey();
  const [selected, setSelected] = useState<DateKey>(today);
  // A day selected as "today" stays valid past midnight; never let it be in the future.
  const date = selected > today ? today : selected;
  const meals = useMealSections(date);
  const bottomInset = useTabBarInset();

  const openFoods = (mealTime?: MealTime) =>
    router.navigate({ pathname: '/foods', params: mealTime ? { mealTime, date } : { date } });

  return {
    date,
    today,
    sections: meals.data ?? [],
    mealsStatus: meals.status,
    bottomInset,
    selectDate: setSelected,
    retryMeals: () => void meals.refetch(),
    openFoods,
    openProfile: () => router.navigate('/profile'),
  };
};
