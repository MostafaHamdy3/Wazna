import { router } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { DateKey } from '@/shared/lib/date';
import { showToast } from '@/shared/toast';

import { WEIGHT_TOAST_OFFSET } from '../model/weight-limits';
import { useDeleteWeight } from './use-delete-weight';

/** S6 edit mode «امسح الوزن»: confirm dialog → delete → close the sheet (§9.7: never without confirm). */
export const useDeleteWeightFlow = (date: DateKey) => {
  const { t } = useTranslation();
  const [confirming, setConfirming] = useState(false);
  const remove = useDeleteWeight();

  const confirm = () =>
    remove.mutate(date, {
      onSuccess: (newLatest) => {
        setConfirming(false);
        router.back();
        showToast({
          message: t(
            newLatest ? 'progress.weight.log.targetsUpdated' : 'progress.weight.edit.deleted',
          ),
          tone: 'danger',
          bottomOffset: WEIGHT_TOAST_OFFSET,
        });
      },
      onError: () => {
        setConfirming(false);
        showToast({ message: t('errors.genericMessage'), tone: 'danger' });
      },
    });

  return {
    confirming,
    isDeleting: remove.isPending,
    ask: () => setConfirming(true),
    cancel: () => setConfirming(false),
    confirm,
  };
};
