import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Button, Text } from '@/shared/ui';

interface DeleteWeightSectionProps {
  /** False for the only weigh-in left: it can be edited, not deleted. */
  canDelete: boolean;
  onDelete: () => void;
}

/** S6 edit mode only: red «امسح الوزن», or why it's off. */
export const DeleteWeightSection = ({ canDelete, onDelete }: DeleteWeightSectionProps) => {
  const { t } = useTranslation();
  return (
    <View className="gap-2">
      <Button
        label={t('progress.weight.edit.delete')}
        variant="destructive"
        size="md"
        leadingIcon="trash"
        onPress={onDelete}
        disabled={!canDelete}
        testID="weight-delete"
      />
      {canDelete ? null : (
        <Text variant="caption" className="text-center text-muted" testID="weight-delete-note">
          {t('progress.weight.edit.onlyEntry')}
        </Text>
      )}
    </View>
  );
};
