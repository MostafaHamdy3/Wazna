import { useTranslation } from 'react-i18next';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProfileCard, TargetsCard } from '@/features/profile';
import { Text, useTabBarInset } from '@/shared/ui';

import { AboutSection } from '../components/account/about-section';
import { DataSection } from '../components/account/data-section';
import { PreferencesSection } from '../components/account/preferences-section';

/** T4 — My account: profile, targets, settings, data, about. */
export const AccountScreen = () => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const bottomInset = useTabBarInset();

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="gap-6 px-5"
      contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: bottomInset + 24 }}
      testID="account-screen">
      <Text variant="h1" accessibilityRole="header">
        {t('common.tabs.profile')}
      </Text>
      <ProfileCard />
      <TargetsCard />
      <PreferencesSection />
      <DataSection />
      <AboutSection />
    </ScrollView>
  );
};
