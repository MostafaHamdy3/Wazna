import { router } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { showToast } from '@/shared/toast';

import { useDeleteCustomFood } from './use-custom-food-mutations';

/**
 * «امسح الأكلة» (S1 / S3 edit): confirm dialog → delete → back to T2 with a toast.
 * Never deletes without the in-app confirm (§9.7).
 */
export const useDeleteFoodFlow = (id: string | null) => {
  const { t } = useTranslation();
  const [confirming, setConfirming] = useState(false);
  const deleteFood = useDeleteCustomFood();

  const confirm = () => {
    if (id === null) return;
    deleteFood.mutate(id, {
      onSuccess: () => {
        setConfirming(false);
        router.dismissTo('/foods');
        showToast({ message: t('food.details.deleted'), tone: 'danger' });
      },
      onError: () => {
        setConfirming(false);
        showToast({ message: t('errors.genericMessage'), tone: 'danger' });
      },
    });
  };

  return {
    confirming,
    isDeleting: deleteFood.isPending,
    ask: () => setConfirming(true),
    cancel: () => setConfirming(false),
    confirm,
  };
};
