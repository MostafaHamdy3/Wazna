import { useTranslation } from 'react-i18next';

import {
  remainingMacros,
  suggestFoods,
  type MealTime,
  type SuggestionReason,
} from '@/domain/nutrition';
import { useDailyTotals, useLoggedFoodIds } from '@/features/food-log';
import { foodName, useMealFoods } from '@/features/foods';
import { useTargets } from '@/features/profile';
import { useSettings } from '@/features/settings';
import type { DateKey } from '@/shared/lib/date';
import { formatInt, formatNumber } from '@/shared/lib/format';

import { reasonTones } from '../model/reason-tones';
import { toCandidates } from '../model/to-candidates';

/** One row as the UI shows it. */
export interface SuggestionView {
  id: string;
  name: string;
  /** «139 سعر · 31 جم بروتين» */
  details: string;
  /** Badge at the row's start: «31g». */
  proteinBadge: string;
  reason: SuggestionReason;
  reasonLabel: string;
  reasonTone: (typeof reasonTones)[SuggestionReason];
}

export type SuggestionsState =
  { status: 'loading' | 'error' | 'done' } | { status: 'ready'; items: SuggestionView[] };

/** What's left today, never below 0. Independent of the meal, so it stays put while switching. */
export interface RemainingView {
  kcal: number;
  protein: number;
}

/**
 * Suggestions for `date` and `mealTime` (§15): targets, what's eaten, the meal's foods and the
 * day's logged foods, combined on render (nothing stored, §7.2).
 */
export const useSuggestions = (date: DateKey, mealTime: MealTime, limit: number) => {
  const { t } = useTranslation();
  const language = useSettings((s) => s.language);
  const targets = useTargets();
  const totals = useDailyTotals(date);
  const foods = useMealFoods(mealTime);
  const logged = useLoggedFoodIds(date);

  const retry = () => {
    if (totals.isError) void totals.refetch();
    if (foods.isError) void foods.refetch();
    if (logged.isError) void logged.refetch();
  };

  const left = targets && totals.data ? remainingMacros(targets, totals.data) : null;
  const remaining: RemainingView | null = left
    ? { kcal: Math.max(left.kcal, 0), protein: Math.max(left.protein, 0) }
    : null;

  const state = ((): SuggestionsState => {
    if (totals.isError || foods.isError || logged.isError) return { status: 'error' };
    if (!targets || !foods.data || !totals.data || !logged.data) return { status: 'loading' };

    const result = suggestFoods({
      targets,
      consumed: totals.data,
      mealTime,
      candidates: toCandidates(foods.data, logged.data),
      limit,
    });
    if (result.status === 'done') return { status: 'done' };

    const byId = new Map(foods.data.map((food) => [food.id, food]));
    const items = result.items.map((s): SuggestionView => {
      const food = byId.get(s.id);
      const protein = formatNumber(Math.round(s.serving.protein));
      return {
        id: s.id,
        name: food ? foodName(food, language) : '—',
        details: t('today.suggestions.details', { kcal: formatInt(s.serving.kcal), protein }),
        proteinBadge: t('today.suggestions.proteinBadge', { value: protein }),
        reason: s.reason,
        reasonLabel: t(`today.suggestions.reasons.${s.reason}`),
        reasonTone: reasonTones[s.reason],
      };
    });
    return { status: 'ready', items };
  })();

  return { state, remaining, retry };
};
