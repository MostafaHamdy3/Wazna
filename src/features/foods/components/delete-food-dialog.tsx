import { useTranslation } from 'react-i18next';

import { ConfirmDialog } from '@/shared/ui';

interface DeleteFoodDialogProps {
  visible: boolean;
  loading: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** «تمسح الأكلة؟» confirm, shared by S1 and S3. */
export const DeleteFoodDialog = ({ visible, loading, onConfirm, onCancel }: DeleteFoodDialogProps) => {
  const { t } = useTranslation();
  return (
    <ConfirmDialog
      visible={visible}
      destructive
      title={t('food.details.deleteTitle')}
      message={t('food.details.deleteMessage')}
      confirmLabel={t('food.details.deleteConfirm')}
      cancelLabel={t('common.cancel')}
      onConfirm={onConfirm}
      onCancel={onCancel}
      loading={loading}
      testID="delete-food-dialog"
    />
  );
};
