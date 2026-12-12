import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { showToast } from '@/shared/toast';

import { useRemoveLogEntry } from './use-log-mutations';

/** S4 «امسح من السجل»: confirm dialog → delete → close the sheet (§9.7: never without confirm). */
export const useDeleteEntryFlow = (id: string) => {
  const { t } = useTranslation();
  const [confirming, setConfirming] = useState(false);
  const remove = useRemoveLogEntry();

  const confirm = () =>
    remove.mutate(id, {
      onSuccess: () => {
        setConfirming(false);
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        router.back();
        showToast({ message: t('today.entry.deleted'), tone: 'danger' });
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
