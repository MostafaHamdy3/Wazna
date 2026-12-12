import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Button } from '@/shared/ui';

import { useLanguageSwitch } from '../hooks/use-language-switch';
import { useThemeSwitch } from '../hooks/use-theme-switch';
import { languages, themes } from '../model/kit-constants';
import { KitSection } from './kit-section';

export const PreferencesSection = () => {
  const { t } = useTranslation();
  const { language, selectLanguage } = useLanguageSwitch();
  const { theme, selectTheme } = useThemeSwitch();

  return (
    <KitSection title="Language / Theme">
      <View className="flex-row gap-2">
        {languages.map((lang) => (
          <View key={lang} className="flex-1">
            <Button
              size="md"
              variant={language === lang ? 'primary' : 'secondary'}
              label={t(`settings.language.${lang}`)}
              onPress={() => selectLanguage(lang)}
            />
          </View>
        ))}
      </View>
      <View className="flex-row gap-2">
        {themes.map((item) => (
          <View key={item} className="flex-1">
            <Button
              size="md"
              variant={theme === item ? 'primary' : 'secondary'}
              label={t(`settings.theme.${item}`)}
              onPress={() => selectTheme(item)}
            />
          </View>
        ))}
      </View>
    </KitSection>
  );
};
