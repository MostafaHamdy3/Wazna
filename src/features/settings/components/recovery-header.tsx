import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { IconBadge, Text } from '@/shared/ui';

export const RecoveryHeader = () => {
  const { t } = useTranslation();
  return (
    <View className="items-center gap-4">
      <IconBadge icon="rotate-ccw" tone="primary" size="xl" />
      <Text variant="h2" className="text-center" accessibilityRole="header">
        {t('settings.recovery.title')}
      </Text>
      <Text variant="body" className="text-center text-muted">
        {t('settings.recovery.message')}
      </Text>
    </View>
  );
};
