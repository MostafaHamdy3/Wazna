import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useProfile } from '@/features/profile';
import { formatLongDate, formatShortDate, shiftDays, todayKey } from '@/shared/lib/date';
import { formatSignedOneDecimal } from '@/shared/lib/format';
import { snap } from '@/shared/lib/math';
import { showToast } from '@/shared/toast';

import { roundKg } from '../model/weight-entry';
import { WEIGHT_LIMITS, WEIGHT_STEP } from '../model/weight-limits';
import { useSaveWeight } from './use-save-weight';
import { useWeightSummary } from './use-weight-queries';

const { min, max } = WEIGHT_LIMITS;

/** Lifts the toast above T3-A's sticky «سجّل وزنك» button (52 high, plus room for large fonts). */
const LOG_BUTTON_CLEARANCE = 60;

/**
 * S6 form: weight (starts at the current profile weight), the day (today or earlier, never
 * later) and «احفظ». Only a weigh-in that is the latest updates the targets.
 */
export const useLogWeightForm = () => {
  const { t, i18n } = useTranslation();
  const language = i18n.language;
  const today = todayKey();
  const profileKg = useProfile()?.weightKg ?? min;
  const summary = useWeightSummary().data ?? null;
  const [weightKg, setWeightKg] = useState(profileKg);
  const [selected, setSelected] = useState(today);
  const save = useSaveWeight();
  // A day picked as "today" stays valid past midnight; never let it be in the future.
  const date = selected > today ? today : selected;

  const updatesTargets = !summary || date >= summary.latestDate;
  const fromStart =
    summary && date >= summary.startDate
      ? t('progress.weight.kg', { kg: formatSignedOneDecimal(roundKg(weightKg - summary.startKg)) })
      : null;

  const submit = () => {
    save.mutate(
      { date, weightKg },
      {
        onSuccess: (isLatest) => {
          void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          router.back();
          showToast({
            message: t(
              isLatest ? 'progress.weight.log.targetsUpdated' : 'progress.weight.log.saved',
            ),
            bottomOffset: LOG_BUTTON_CLEARANCE,
          });
        },
        onError: () => showToast({ message: t('progress.weight.log.saveError'), tone: 'danger' }),
      },
    );
  };

  return {
    weightKg,
    setWeightKg,
    adjust: (delta: number) => setWeightKg((kg) => snap(kg + delta, WEIGHT_STEP, min, max)),
    dateLabel:
      date === today
        ? t('progress.weight.log.todayDate', { date: formatShortDate(date, language) })
        : formatLongDate(date, language),
    previousDay: () => setSelected(shiftDays(date, -1)),
    nextDay: () => setSelected(shiftDays(date, 1)),
    canGoForward: date < today,
    fromStart,
    updatesTargets,
    saveLabel: t(updatesTargets ? 'progress.weight.log.saveAndUpdate' : 'progress.weight.log.save'),
    isSaving: save.isPending,
    submit,
    close: () => router.back(),
  };
};
