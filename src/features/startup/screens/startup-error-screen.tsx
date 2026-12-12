import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Text } from '@/shared/ui';

import { HideSplash } from '../components/hide-splash';

/** Generic startup failure (not a decryption problem). */
export const StartupErrorScreen = () => {
  const { t } = useTranslation();
  return (
    <View className="flex-1 items-center justify-center gap-2 bg-background p-5">
      <HideSplash />
      <Text variant="h3">{t('errors.generic')}</Text>
      <Text variant="body-sm" className="text-center text-muted">
        {t('errors.genericMessage')}
      </Text>
    </View>
  );
};
