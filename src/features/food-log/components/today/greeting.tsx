import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { formatLongDate, type DateKey } from '@/shared/lib/date';
import { PressableScale, Text } from '@/shared/ui';

import { useGreeting } from '../../hooks/use-greeting';

interface GreetingProps {
  date: DateKey;
  onOpenProfile: () => void;
}

/** Avatar (→ T4, only when there is a name) beside «مرحبا يا أحمد» + the selected day's date. */
export const Greeting = ({ date, onOpenProfile }: GreetingProps) => {
  const { t, i18n } = useTranslation();
  const greeting = useGreeting();
  const initial = greeting.name?.charAt(0).toUpperCase();

  return (
    <View className="flex-row items-center gap-3">
      {initial ? (
        <PressableScale
          accessibilityRole="button"
          accessibilityLabel={t('today.profileLabel')}
          onPress={onOpenProfile}
          hitSlop={4}
          testID="today-avatar"
          className="size-11 items-center justify-center rounded-chip bg-primary active:opacity-80">
          <Text variant="h3" className="text-primary-foreground">
            {initial}
          </Text>
        </PressableScale>
      ) : null}
      <View className="flex-1 gap-0.5">
        <Text variant="h2" accessibilityRole="header">
          {greeting.text}
        </Text>
        <Text variant="body-sm" className="text-muted" testID="today-date">
          {formatLongDate(date, i18n.language)}
        </Text>
      </View>
    </View>
  );
};
