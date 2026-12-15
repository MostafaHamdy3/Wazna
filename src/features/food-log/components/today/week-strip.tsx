import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import type { DateKey } from '@/shared/lib/date';
import { Icon } from '@/shared/icons';
import { IconButton, PressableScale, Text } from '@/shared/ui';

import { useWeekStrip } from '../../hooks/use-week-strip';
import { DayPill } from './day-pill';

interface WeekStripProps {
  date: DateKey;
  today: DateKey;
  onSelect: (date: DateKey) => void;
}

/** 7 day pills (Sat → Fri), week paging, and «رجوع للنهاردة» on past days. */
export const WeekStrip = ({ date, today, onSelect }: WeekStripProps) => {
  const { t } = useTranslation();
  const week = useWeekStrip(date, today, onSelect);

  return (
    <View className="gap-3">
      <View className="flex-row items-center gap-1">
        <Text variant="body-sm" weight="semibold" className="flex-1">
          {t('today.week.title')}
        </Text>
        {week.isToday ? (
          <Text variant="caption" className="text-primary">
            {week.todayLabel}
          </Text>
        ) : (
          <PressableScale
            accessibilityRole="button"
            onPress={week.backToToday}
            hitSlop={8}
            testID="back-to-today"
            className="min-h-8 flex-row items-center gap-1 rounded-chip bg-primary-soft px-3 active:opacity-70">
            <Icon name="rotate-ccw" size={14} color="primary" />
            <Text variant="caption" className="text-primary">
              {t('today.week.backToToday')}
            </Text>
          </PressableScale>
        )}
        <IconButton
          icon="chevron-left"
          variant="plain"
          color="muted"
          accessibilityLabel={t('today.week.previous')}
          onPress={week.previousWeek}
          testID="week-previous"
        />
        <IconButton
          icon="chevron-right"
          variant="plain"
          color="muted"
          accessibilityLabel={t('today.week.next')}
          onPress={week.nextWeek}
          disabled={!week.canGoNext}
          testID="week-next"
        />
      </View>
      <View className="flex-row gap-1.5">
        {week.days.map((day) => (
          <DayPill key={day.date} day={day} onPress={() => week.select(day.date)} />
        ))}
      </View>
    </View>
  );
};
