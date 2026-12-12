import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Icon } from '@/shared/icons';
import { Card, Text } from '@/shared/ui';

/** «ليه حصل كده؟»: explains why the old data can't be opened. */
export const RecoveryWhyCard = () => {
  const { t } = useTranslation();
  return (
    <Card inset className="gap-2">
      <View className="flex-row items-center gap-2">
        <Icon name="info" size={20} color="primary" />
        <Text variant="body" className="font-semibold ltr:font-en-semibold">
          {t('settings.recovery.whyTitle')}
        </Text>
      </View>
      <Text variant="body-sm" className="text-muted">
        {t('settings.recovery.why')}
      </Text>
    </Card>
  );
};
