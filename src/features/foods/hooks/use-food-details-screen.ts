import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { mealTimeAt, scale, type MealTime } from '@/domain/nutrition';
import { useFoodAmount } from '@/features/food-log';
import { useSettings } from '@/features/settings';
import { formatShortDate, todayKey } from '@/shared/lib/date';
import { formatInt } from '@/shared/lib/format';

import { isCustomFood, type Food } from '../model/food';
import { customFoodHref } from '../model/food-routes';
import { parseFoodId, parseLogTarget } from '../model/route-params';
import { useAddToLog } from './use-add-to-log';
import { useFood } from './use-food-queries';
import { useSetFavorite } from './use-set-favorite';

const NO_MACROS = { kcal: 0, protein: 0, carbs: 0, fat: 0 };

/** S1 state: the food, amount, live macros, target meal/day, and its actions. */
export const useFoodDetailsScreen = () => {
  const { t } = useTranslation();
  const language = useSettings((s) => s.language);
  const params = useLocalSearchParams();
  const id = parseFoodId(params.id);
  const target = parseLogTarget(params);
  const query = useFood(id);
  const food: Food | null = query.data ?? null;

  const amount = useFoodAmount(food?.servingG ?? 0);
  // The meal T1 asked for, else the one that fits the current hour (§15).
  const [mealTime, setMealTime] = useState<MealTime>(
    () => target.mealTime ?? mealTimeAt(new Date().getHours()),
  );
  const date = target.date ?? todayKey();
  const macros = food && amount.grams !== null ? scale(food.per100g, amount.grams) : NO_MACROS;

  const setFavorite = useSetFavorite();
  const log = useAddToLog();

  const kcal = formatInt(macros.kcal);
  const addLabel =
    date === todayKey()
      ? t('food.details.addToday', { kcal })
      : t('food.details.addDay', { kcal, date: formatShortDate(date, language) });

  return {
    status: id === null ? ('missing' as const) : query.status,
    food,
    language,
    amount,
    macros,
    mealTime,
    setMealTime,
    addLabel,
    canAdd: food !== null && amount.grams !== null && !log.isAdding,
    isAdding: log.isAdding,
    canEdit: food !== null && isCustomFood(food),
    retry: () => void query.refetch(),
    goBack: () => router.back(),
    add: () => {
      if (!food || amount.grams === null) return;
      log.add({ foodId: food.id, date, mealTime, grams: amount.grams });
    },
    toggleFavorite: (favorite: boolean) => {
      if (food) setFavorite.mutate({ id: food.id, favorite });
    },
    edit: () => {
      if (food) router.push(customFoodHref(food.id));
    },
  };
};
