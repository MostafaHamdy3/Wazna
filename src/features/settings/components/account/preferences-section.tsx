import { useTranslation } from 'react-i18next';

import { usePreferencesSection } from '../../hooks/use-preferences-section';
import { SettingsRow } from './settings-row';
import { SettingsSection } from './settings-section';

/** T4 «الإعدادات»: language, theme, glass size. */
export const PreferencesSection = () => {
  const { t } = useTranslation();
  const section = usePreferencesSection();

  return (
    <SettingsSection title={t('settings.sections.preferences')} testID="settings-preferences">
      <SettingsRow
        icon="globe"
        title={t('settings.language.title')}
        value={section.languageLabel}
        onPress={() => section.open('language')}
        testID="settings-language"
      />
      <SettingsRow
        icon="moon"
        tone="fat"
        title={t('settings.theme.title')}
        value={section.themeLabel}
        onPress={() => section.open('theme')}
        testID="settings-theme"
      />
      <SettingsRow
        icon="glass-water"
        tone="water"
        title={t('settings.glass.title')}
        value={section.glassLabel}
        onPress={() => section.open('glass')}
        testID="settings-glass"
      />
    </SettingsSection>
  );
};
