// Phase 1 token preview screen. Replaced by the real routes in later phases.
import { useQuery } from '@tanstack/react-query';
import { useSQLiteContext } from 'expo-sqlite';
import { useTranslation } from 'react-i18next';
import { Alert, I18nManager, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  changeLanguage,
  changeTheme,
  useSettings,
  type ThemePreference,
} from '@/features/settings';
import type { Language } from '@/shared/i18n';
import { Text, type TextVariant } from '@/shared/ui/text';

const swatches = [
  'bg-background',
  'bg-surface',
  'bg-surface-2',
  'bg-foreground',
  'bg-muted',
  'bg-border',
  'bg-primary',
  'bg-primary-foreground',
  'bg-primary-soft',
  'bg-success',
  'bg-warning',
  'bg-danger',
  'bg-kcal',
  'bg-protein',
  'bg-carbs',
  'bg-fat',
  'bg-water',
] as const;

const typeScale: TextVariant[] = ['display', 'h1', 'h2', 'h3', 'body', 'body-sm', 'caption'];
const themes: ThemePreference[] = ['system', 'light', 'dark'];
const languages: Language[] = ['ar', 'en'];

function Option({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      onPress={onPress}
      className={`min-h-11 flex-1 items-center justify-center rounded-control border px-4 ${
        selected ? 'border-primary bg-primary-soft' : 'border-border bg-surface-2'
      }`}>
      <Text variant="body-sm">{label}</Text>
    </Pressable>
  );
}

/** Dev check: SQLCipher is linked and migrations ran. */
function DbStatus() {
  const db = useSQLiteContext();
  const { data, error } = useQuery({
    queryKey: ['dev', 'db-status'],
    staleTime: Infinity,
    queryFn: async () => {
      const cipher = await db.getFirstAsync<{ cipher_version: string }>('PRAGMA cipher_version;');
      const schema = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version;');
      return { cipher: cipher?.cipher_version ?? '—', schema: schema?.user_version ?? 0 };
    },
  });
  return (
    <Text variant="caption" className={error ? 'text-danger' : 'text-muted'}>
      SQLCipher: {data?.cipher ?? '…'} · schema v{data?.schema ?? '…'}
    </Text>
  );
}

export default function TokenPreview() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const theme = useSettings((s) => s.theme);
  const language = useSettings((s) => s.language);

  const onLanguage = (next: Language) => {
    if (next === language) return;
    Alert.alert(t('settings.language.confirmTitle'), t('settings.language.confirmMessage'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('common.confirm'), onPress: () => void changeLanguage(next) },
    ]);
  };

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="gap-4 px-5"
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 }}>
      <Text variant="h1">{t('common.appName')}</Text>
      <Text variant="body" className="text-muted">
        {t('common.tagline')}
      </Text>

      <View className="gap-3 rounded-card bg-surface p-4">
        <Text variant="h3">{t('settings.language.title')}</Text>
        <View className="flex-row gap-2">
          {languages.map((lang) => (
            <Option
              key={lang}
              label={t(`settings.language.${lang}`)}
              selected={language === lang}
              onPress={() => onLanguage(lang)}
            />
          ))}
        </View>
        <Text variant="caption" className="text-muted">
          {t('settings.language.restartNote')}
        </Text>
      </View>

      <View className="gap-3 rounded-card bg-surface p-4">
        <Text variant="h3">{t('settings.theme.title')}</Text>
        <View className="flex-row gap-2">
          {themes.map((item) => (
            <Option
              key={item}
              label={t(`settings.theme.${item}`)}
              selected={theme === item}
              onPress={() => changeTheme(item)}
            />
          ))}
        </View>
      </View>

      {/* RTL check: the bar must start at the reading start (right in Arabic). */}
      <View className="gap-2 rounded-card bg-surface p-4">
        <Text variant="caption" className="text-muted">
          isRTL: {String(I18nManager.isRTL)} · ms-8 / ps-4
        </Text>
        <DbStatus />
        <View className="h-3 rounded-chip bg-surface-2">
          <View className="h-3 w-1/2 rounded-chip bg-primary" />
        </View>
        <View className="ms-8 rounded-control bg-primary-soft ps-4">
          <Text variant="body-sm">← ms-8 ps-4</Text>
        </View>
      </View>

      <View className="gap-1 rounded-card bg-surface p-4">
        {typeScale.map((variant) => (
          <Text key={variant} variant={variant}>
            {variant} · {t('common.appName')} 2,710 {t('units.kcal')}
          </Text>
        ))}
      </View>

      <View className="flex-row flex-wrap gap-2 rounded-card bg-surface p-4">
        {swatches.map((cls) => (
          <View key={cls} className="w-[30%] items-center gap-1">
            <View className={`h-10 w-full rounded-control border border-border ${cls}`} />
            <Text variant="caption" className="text-muted">
              {cls.replace('bg-', '')}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
