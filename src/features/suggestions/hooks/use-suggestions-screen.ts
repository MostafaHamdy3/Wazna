import { router } from 'expo-router';
import { useState } from 'react';

import { mealTimeAt, SUGGESTION_LIMITS, type MealTime } from '@/domain/nutrition';
import { foodDetailsHref } from '@/features/foods';
import { todayKey } from '@/shared/lib/date';

import { useSuggestions } from './use-suggestions';

/** S7: up to 10 suggestions for a meal, auto-selected by the hour and switchable. */
export const useSuggestionsScreen = () => {
  const date = todayKey();
  const [mealTime, setMealTime] = useState<MealTime>(() => mealTimeAt(new Date().getHours()));
  const { state, remaining, retry } = useSuggestions(date, mealTime, SUGGESTION_LIMITS.all);

  return {
    mealTime,
    setMealTime,
    state,
    remaining,
    retry,
    back: () => router.back(),
    openFood: (id: string) => router.push(foodDetailsHref(id, { mealTime, date })),
  };
};
