import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { WaterCard } from '@/features/water';
import type { DateKey } from '@/shared/lib/date';
import { FadeIn, Text } from '@/shared/ui';

import { CalorieCard } from './calorie-card';
import { MacrosCard } from './macros-card';
import { TodayHeader } from './today-header';

interface TodayOverviewProps {
  date: DateKey;
  today: DateKey;
  onSelectDate: (date: DateKey) => void;
  onOpenProfile: () => void;
  /** Composed by the route (§4.2). Shown for today only: suggestions are about the rest of today. */
  suggestions?: ReactNode;
}

/**
 * Everything above the meal cards. Rendered as the FlashList header (plain layout), so cards
 * that load their own data can change height freely without list cells overlapping.
 */
export const TodayOverview = ({
  date,
  today,
  onSelectDate,
  onOpenProfile,
  suggestions,
}: TodayOverviewProps) => {
  const { t } = useTranslation();
  return (
    <View className="gap-4 pb-4">
      <TodayHeader
        date={date}
        today={today}
        onSelectDate={onSelectDate}
        onOpenProfile={onOpenProfile}
      />
      <FadeIn index={0}>
        <CalorieCard date={date} isToday={date === today} />
      </FadeIn>
      <FadeIn index={1}>
        <MacrosCard date={date} />
      </FadeIn>
      <FadeIn index={2}>
        <WaterCard date={date} />
      </FadeIn>
      {date === today ? suggestions : null}
      <Text variant="h3" accessibilityRole="header" className="pt-2">
        {t('today.meals.title')}
      </Text>
    </View>
  );
};
