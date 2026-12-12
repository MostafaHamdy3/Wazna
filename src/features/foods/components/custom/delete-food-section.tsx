import { useTranslation } from 'react-i18next';

import { Button } from '@/shared/ui';

interface DeleteFoodSectionProps {
  onDelete: () => void;
}

/** S3 edit mode only: red «امسح الأكلة». */
export const DeleteFoodSection = ({ onDelete }: DeleteFoodSectionProps) => {
  const { t } = useTranslation();
  return (
    <Button
      label={t('food.details.delete')}
      variant="destructive"
      size="md"
      leadingIcon="trash"
      onPress={onDelete}
      testID="custom-delete"
    />
  );
};
