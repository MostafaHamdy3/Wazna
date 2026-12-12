import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Icon } from '@/shared/icons';
import { Text } from '@/shared/ui';

/** O7 header: «تم الحساب بنجاح». */
export const CalculatedBadge = () => {
  const { t } = useTranslation();
  return (
    <View className="flex-row items-center gap-1.5">
      <Icon name="circle-check" size={18} color="primary" />
      <Text variant="body-sm" className="text-primary">
        {t('onboarding.results.calculated')}
      </Text>
    </View>
  );
};
