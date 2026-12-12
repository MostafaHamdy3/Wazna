// T1 — temporary placeholder until Phase 9 (Today).
import { Link } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useProfile, useTargets } from '@/features/profile';
import { formatInt } from '@/shared/lib/format';
import { Text } from '@/shared/ui';

const TodayPlaceholder = () => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const name = useProfile()?.name;
  const targets = useTargets();

  return (
    <View className="flex-1 gap-3 bg-background px-5" style={{ paddingTop: insets.top + 24 }}>
      <Text variant="h1">
        {name ? t('today.placeholderTitle', { name }) : t('today.placeholderTitleNoName')}
      </Text>
      <Text variant="body" className="text-muted">
        {t('today.placeholderBody', { kcal: formatInt(targets?.calories ?? 0) })}
      </Text>
      {__DEV__ ? (
        <Link href="/dev/kit" className="py-3 text-primary">
          /dev/kit
        </Link>
      ) : null}
    </View>
  );
};

export default TodayPlaceholder;
