import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import type { MealTime } from '@/domain/nutrition';
import { useAddLogEntry, useRemoveLogEntry } from '@/features/food-log';
import type { DateKey } from '@/shared/lib/date';
import { showToast } from '@/shared/toast';

interface AddToLog {
  foodId: string;
  date: DateKey;
  mealTime: MealTime;
  grams: number;
}

/**
 * S1 «أضف للسجل»: logs the food, goes back to T1 and shows «اتضافت لـ…» with «تراجع» (§14).
 */
export const useAddToLog = () => {
  const { t } = useTranslation();
  const addEntry = useAddLogEntry();
  const removeEntry = useRemoveLogEntry();

  const add = (entry: AddToLog) =>
    addEntry.mutate(entry, {
      onSuccess: (id) => {
        if (id === null) {
          showToast({ message: t('food.details.addError'), tone: 'danger' });
          return;
        }
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.dismissTo('/');
        showToast({
          message: t('food.details.added', { meal: t(`mealTimes.${entry.mealTime}`) }),
          action: { label: t('common.undo'), onPress: () => removeEntry.mutate(id) },
        });
      },
      onError: () => showToast({ message: t('food.details.addError'), tone: 'danger' }),
    });

  return { add, isAdding: addEntry.isPending };
};
