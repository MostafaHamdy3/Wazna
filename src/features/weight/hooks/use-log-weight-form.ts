import { router } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useProfile } from '@/features/profile';
import { formatLongDate, formatShortDate, shiftDays, todayKey } from '@/shared/lib/date';
import { formatSignedOneDecimal } from '@/shared/lib/format';
import { snap } from '@/shared/lib/math';
import { showToast } from '@/shared/toast';

import { roundKg, type WeightEntry } from '../model/weight-entry';
import { WEIGHT_LIMITS, WEIGHT_STEP, WEIGHT_TOAST_OFFSET } from '../model/weight-limits';
import { useSaveWeight } from './use-save-weight';
import { useWeightSummary } from './use-weight-queries';

const { min, max } = WEIGHT_LIMITS;

/**
 * S6 form: weight, the day and «احفظ». A new weigh-in starts at the profile weight on today
 * (today or earlier, never later). Editing (`entry`) starts at that day's weight and keeps its
 * day. Only a weigh-in that is the latest updates the targets.
 */
export const useLogWeightForm = (entry: WeightEntry | null) => {
  const { t, i18n } = useTranslation();
  const language = i18n.language;
  const today = todayKey();
  const profileKg = useProfile()?.weightKg ?? min;
  const summary = useWeightSummary().data ?? null;
  const [weightKg, setWeightKg] = useState(entry?.weightKg ?? profileKg);
  const [selected, setSelected] = useState(entry?.date ?? today);
  const save = useSaveWeight();
  // A day picked as "today" stays valid past midnight; never let it be in the future.
  const date = selected > today ? today : selected;

  const updatesTargets = !summary || date >= summary.latestDate;
  // On the first weigh-in's own day there is nothing earlier to compare with.
  const fromStart =
    summary && date > summary.startDate
      ? t('progress.weight.kg', { kg: formatSignedOneDecimal(roundKg(weightKg - summary.startKg)) })
      : null;

  const submit = () => {
    save.mutate(
      { date, weightKg },
      {
        onSuccess: (isLatest) => {
          router.back();
          showToast({
            message: t(
              isLatest ? 'progress.weight.log.targetsUpdated' : 'progress.weight.log.saved',
            ),
            bottomOffset: WEIGHT_TOAST_OFFSET,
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
    date,
    dateLabel:
      date === today
        ? t('progress.weight.log.todayDate', { date: formatShortDate(date, language) })
        : formatLongDate(date, language),
    // Editing keeps its day: to move a weigh-in, delete it and log it again.
    dayPicker: entry
      ? null
      : {
          onPreviousDay: () => setSelected(shiftDays(date, -1)),
          onNextDay: () => setSelected(shiftDays(date, 1)),
          canGoForward: date < today,
        },
    fromStart,
    updatesTargets,
    // The only weigh-in left can't be deleted: the log keeps its baseline (owner decision 2026-12-19).
    canDelete: summary !== null && summary.startDate !== summary.latestDate,
    saveLabel: t(updatesTargets ? 'progress.weight.log.saveAndUpdate' : 'progress.weight.log.save'),
    canSave: !save.isPending && weightKg !== entry?.weightKg,
    isSaving: save.isPending,
    submit,
    close: () => router.back(),
  };
};
