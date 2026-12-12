import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useShallow } from 'zustand/react/shallow';

import { formatInt } from '@/shared/lib/format';

import { settingsSheetHref, type SettingsSheet } from '../model/settings-sheet';
import { useSettings } from '../model/settings.store';

/** T4 preference rows: their current values and where they open. */
export const usePreferencesSection = () => {
  const { t } = useTranslation();
  const settings = useSettings(
    useShallow((s) => ({ language: s.language, theme: s.theme, waterGlassMl: s.waterGlassMl })),
  );

  return {
    languageLabel: t(`settings.language.${settings.language}`),
    themeLabel: t(`settings.theme.${settings.theme}`),
    glassLabel: `${formatInt(settings.waterGlassMl)} ${t('units.ml')}`,
    open: (sheet: SettingsSheet) => router.push(settingsSheetHref(sheet)),
  };
};
