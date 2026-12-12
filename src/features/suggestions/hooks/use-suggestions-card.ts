import { router } from 'expo-router';

import { mealTimeAt, SUGGESTION_LIMITS } from '@/domain/nutrition';
import { foodDetailsHref } from '@/features/foods';
import { todayKey } from '@/shared/lib/date';

import { useSuggestions } from './use-suggestions';

/** T1 card: today's top suggestions for the meal that fits the current hour (§15 step 2). */
export const useSuggestionsCard = () => {
  const date = todayKey();
  const mealTime = mealTimeAt(new Date().getHours());
  const { state, remaining, retry } = useSuggestions(date, mealTime, SUGGESTION_LIMITS.card);

  return {
    state,
    remaining,
    retry,
    openAll: () => router.push('/suggestions'),
    openFood: (id: string) => router.push(foodDetailsHref(id, { mealTime, date })),
  };
};
