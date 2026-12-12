import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';

import { formatLongDate, type DateKey } from '@/shared/lib/date';
import { Text } from '@/shared/ui';

import { useGreeting } from '../../hooks/use-greeting';

interface GreetingProps {
  date: DateKey;
  onOpenProfile: () => void;
}

/** «صباح الخير يا أحمد» + the selected day's date + avatar (→ T4). */
export const Greeting = ({ date, onOpenProfile }: GreetingProps) => {
  const { t, i18n } = useTranslation();
  const greeting = useGreeting();
  const initial = greeting.name?.charAt(0).toUpperCase();

  return (
    <View className="flex-row items-center gap-3">
      <View className="flex-1 gap-0.5">
        <Text variant="h2" accessibilityRole="header">
          {greeting.text}
        </Text>
        <Text variant="body-sm" className="text-muted" testID="today-date">
          {formatLongDate(date, i18n.language)}
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('today.profileLabel')}
        onPress={onOpenProfile}
        hitSlop={4}
        className="size-11 items-center justify-center rounded-chip bg-primary active:opacity-80">
        {initial ? (
          <Text variant="h3" className="text-primary-foreground">
            {initial}
          </Text>
        ) : null}
      </Pressable>
    </View>
  );
};
