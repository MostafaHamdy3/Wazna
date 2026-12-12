import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { SuggestionsCard } from '@/features/suggestions';
import { WaterCard } from '@/features/water';
import type { DateKey } from '@/shared/lib/date';
import { Text } from '@/shared/ui';

import { CalorieCard } from './calorie-card';
import { MacrosCard } from './macros-card';
import { TodayHeader } from './today-header';

interface TodayOverviewProps {
  date: DateKey;
  today: DateKey;
  onSelectDate: (date: DateKey) => void;
  onOpenProfile: () => void;
}

/**
 * Everything above the meal cards. Rendered as the FlashList header (plain layout), so cards
 * that load their own data can change height freely without list cells overlapping.
 */
export const TodayOverview = ({ date, today, onSelectDate, onOpenProfile }: TodayOverviewProps) => {
  const { t } = useTranslation();
  return (
    <View className="gap-4 pb-4">
      <TodayHeader
        date={date}
        today={today}
        onSelectDate={onSelectDate}
        onOpenProfile={onOpenProfile}
      />
      <CalorieCard date={date} isToday={date === today} />
      <MacrosCard date={date} />
      <WaterCard date={date} />
      <SuggestionsCard />
      <Text variant="h3" accessibilityRole="header" className="pt-2">
        {t('today.meals.title')}
      </Text>
    </View>
  );
};
