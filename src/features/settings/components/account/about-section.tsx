import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { IconBadge, Text } from '@/shared/ui';

import { appVersion } from '../../model/app-version';
import { SettingsSection } from './settings-section';

/** T4 «عن التطبيق»: medical disclaimer (§11.5) and version. */
export const AboutSection = () => {
  const { t } = useTranslation();

  return (
    <SettingsSection title={t('settings.sections.about')} testID="settings-about">
      <View className="flex-row items-start gap-3 py-3">
        <IconBadge icon="info" tone="warning" shape="square" size="sm" />
        <Text variant="body-sm" className="flex-1 text-muted">
          {t('onboarding.disclaimer')}
        </Text>
      </View>
      <View className="min-h-14 flex-row items-center gap-3 py-2">
        <IconBadge icon="sparkles" tone="muted" shape="square" size="sm" />
        <Text variant="body" weight="medium" className="flex-1">
          {t('settings.about.version')}
        </Text>
        <Text variant="body-sm" className="text-muted" testID="settings-version">
          {appVersion}
        </Text>
      </View>
    </SettingsSection>
  );
};
