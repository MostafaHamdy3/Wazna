import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Icon } from '@/shared/icons';
import { PressableScale, Text } from '@/shared/ui';

interface DeleteEntryRowProps {
  onPress: () => void;
}

/** S4 «مش محتاج الصنف ده؟ — امسح من السجل»: opens the confirm dialog. */
export const DeleteEntryRow = ({ onPress }: DeleteEntryRowProps) => {
  const { t } = useTranslation();
  return (
    <View className="flex-row items-center gap-3 rounded-card border border-danger/30 bg-danger/5 p-4">
      <Icon name="trash" size={20} color="danger" />
      <Text variant="body-sm" className="flex-1 text-danger">
        {t('today.entry.deletePrompt')}
      </Text>
      <PressableScale
        accessibilityRole="button"
        onPress={onPress}
        testID="entry-delete"
        className="min-h-11 justify-center rounded-control border border-danger/30 bg-surface px-4 active:opacity-80">
        <Text variant="body-sm" weight="semibold" className="text-danger">
          {t('today.entry.delete')}
        </Text>
      </PressableScale>
    </View>
  );
};
