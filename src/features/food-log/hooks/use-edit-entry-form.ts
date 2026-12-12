import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { per100g, scale, type MealTime } from '@/domain/nutrition';
import { formatShortDate, todayKey } from '@/shared/lib/date';
import { formatInt } from '@/shared/lib/format';
import { showToast } from '@/shared/toast';

import { entryName, entryServingLabel } from '../model/entry-display';
import type { LogEntry } from '../model/log-entry';
import { useFoodAmount } from './use-food-amount';
import { useUpdateLogEntry } from './use-log-mutations';

/**
 * S4 form for a loaded entry: amount (starting from what was logged), meal, live kcal and
 * «احفظ التعديل». When the food was deleted, its own snapshot stands in for the serving.
 */
export const useEditEntryForm = (entry: LogEntry) => {
  const { t, i18n } = useTranslation();
  const language = i18n.language;
  const amount = useFoodAmount(entry.servingG ?? entry.grams, entry.grams);
  const [mealTime, setMealTime] = useState<MealTime>(entry.mealTime);
  const update = useUpdateLogEntry();

  const macros = amount.grams === null ? null : scale(per100g(entry, entry.grams), amount.grams);
  const changed = amount.grams !== entry.grams || mealTime !== entry.mealTime;
  const date =
    entry.date === todayKey() ? t('today.entry.todayDate') : formatShortDate(entry.date, language);

  const fail = () => showToast({ message: t('today.entry.saveError'), tone: 'danger' });

  const save = () => {
    if (amount.grams === null) return;
    update.mutate(
      { id: entry.id, patch: { grams: amount.grams, mealTime } },
      {
        onSuccess: (found) => {
          if (!found) return fail();
          void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          router.back();
          showToast({ message: t('today.entry.saved') });
        },
        onError: fail,
      },
    );
  };

  return {
    name: entryName(entry, language),
    subtitle: t('today.entry.loggedIn', { meal: t(`mealTimes.${entry.mealTime}`), date }),
    date,
    servingLabel: entryServingLabel(entry, language),
    amount,
    mealTime,
    setMealTime,
    saveLabel: t('today.entry.save', { kcal: formatInt(macros?.kcal ?? 0) }),
    // Nothing to save until the amount is valid and something changed.
    canSave: macros !== null && changed && !update.isPending,
    isSaving: update.isPending,
    save,
  };
};
