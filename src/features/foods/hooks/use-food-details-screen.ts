import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { mealTimeAt, scale, type MealTime } from '@/domain/nutrition';
import { useFoodAmount } from '@/features/food-log';
import { useSettings } from '@/features/settings';
import { formatShortDate, todayKey } from '@/shared/lib/date';
import { formatInt } from '@/shared/lib/format';
import { logger } from '@/shared/lib/logger';
import { showToast } from '@/shared/toast';

import { isCustomFood } from '../model/food';
import { customFoodHref } from '../model/food-routes';
import { parseFoodId, parseLogTarget } from '../model/route-params';
import { useAddToLog } from './use-add-to-log';
import { useResolvedFood } from './use-resolved-food';
import { useSaveOnlineFood } from './use-save-online-food';
import { useSetFavorite } from './use-set-favorite';

const NO_MACROS = { kcal: 0, protein: 0, carbs: 0, fat: 0 };

/** S1 state: the food, amount, live macros, target meal/day, and its actions. */
export const useFoodDetailsScreen = () => {
  const { t } = useTranslation();
  const language = useSettings((s) => s.language);
  const params = useLocalSearchParams();
  const id = parseFoodId(params.id);
  const target = parseLogTarget(params);
  const resolved = useResolvedFood(id);
  const { food, unsaved } = resolved;

  const amount = useFoodAmount(food?.servingG ?? 0);
  // The meal T1 asked for, else the one that fits the current hour (§15).
  const [mealTime, setMealTime] = useState<MealTime>(
    () => target.mealTime ?? mealTimeAt(new Date().getHours()),
  );
  const date = target.date ?? todayKey();
  const macros = food && amount.grams !== null ? scale(food.per100g, amount.grams) : NO_MACROS;

  const setFavorite = useSetFavorite();
  const saveOnline = useSaveOnlineFood();
  const log = useAddToLog();
  const isBusy = log.isAdding || saveOnline.isPending;

  const kcal = formatInt(macros.kcal);
  const addLabel =
    date === todayKey()
      ? t('food.details.addToday', { kcal })
      : t('food.details.addDay', { kcal, date: formatShortDate(date, language) });

  const showSaveError = (error: unknown) => {
    logger.warn('Saving an online food failed', error);
    showToast({ message: t('food.details.saveError'), tone: 'danger' });
  };

  return {
    status: resolved.status,
    food,
    language,
    amount,
    macros,
    mealTime,
    setMealTime,
    addLabel,
    canAdd: food !== null && amount.grams !== null && !isBusy,
    isAdding: log.isAdding,
    canEdit: food !== null && isCustomFood(food),
    /** An online result not in «أكلاتي» yet: no heart, and «احفظ في أكلاتي» is offered. */
    isUnsavedOnline: unsaved !== null,
    isSaving: saveOnline.isPending,
    retry: resolved.retry,
    goBack: () => router.back(),
    add: async () => {
      if (!food || amount.grams === null) return;
      const entry = { foodId: food.id, date, mealTime, grams: amount.grams };
      if (!unsaved) return log.add(entry);
      // A log entry references its food, so an online result is saved first (§13.1).
      try {
        await saveOnline.mutateAsync(unsaved);
        log.add(entry);
      } catch (error) {
        showSaveError(error);
      }
    },
    saveToMine: () => {
      if (!unsaved) return;
      saveOnline.mutate(unsaved, {
        onSuccess: () => showToast({ message: t('food.details.savedToMine') }),
        onError: showSaveError,
      });
    },
    toggleFavorite: (favorite: boolean) => {
      if (food) setFavorite.mutate({ id: food.id, favorite });
    },
    edit: () => {
      if (food) router.push(customFoodHref(food.id));
    },
  };
};
