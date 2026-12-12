import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';

import { Text } from '@/shared/ui';

import type { WeekDay } from '../../hooks/use-week-strip';

interface DayPillProps {
  day: WeekDay;
  onPress: () => void;
}

export const DayPill = ({ day, onPress }: DayPillProps) => {
  const { t } = useTranslation();
  const tone = day.isSelected ? 'text-primary-foreground' : 'text-foreground';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${day.label} ${day.dayNumber}`}
      accessibilityHint={day.hasLogs ? t('today.week.hasLogs') : undefined}
      accessibilityState={{ selected: day.isSelected, disabled: day.isFuture }}
      disabled={day.isFuture}
      onPress={onPress}
      testID={`day-${day.date}`}
      className={`min-h-16 flex-1 items-center justify-center gap-0.5 rounded-control border py-2 ${
        day.isSelected
          ? 'border-primary bg-primary'
          : day.isToday
            ? 'border-primary bg-surface'
            : 'border-border bg-surface-2'
      } ${day.isFuture ? 'opacity-40' : ''}`}>
      <Text
        variant="caption"
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.8}
        className={day.isSelected ? tone : 'text-muted'}>
        {day.label}
      </Text>
      <Text variant="h3" className={tone}>
        {day.dayNumber}
      </Text>
      <View
        className={`size-1.5 rounded-chip ${
          day.hasLogs ? (day.isSelected ? 'bg-primary-foreground' : 'bg-primary') : 'bg-transparent'
        }`}
      />
    </Pressable>
  );
};
