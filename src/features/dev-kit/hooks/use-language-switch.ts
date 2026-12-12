import { useTranslation } from 'react-i18next';
import { Alert } from 'react-native';

import { changeLanguage, useSettings } from '@/features/settings';
import type { Language } from '@/shared/i18n';

/** Current language + a switch that asks for confirmation before reloading (§10.5). */
export const useLanguageSwitch = () => {
  const { t } = useTranslation();
  const language = useSettings((s) => s.language);

  const selectLanguage = (next: Language) => {
    if (next === language) return;
    Alert.alert(t('settings.language.confirmTitle'), t('settings.language.confirmMessage'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('common.confirm'), onPress: () => void changeLanguage(next) },
    ]);
  };

  return { language, selectLanguage };
};
