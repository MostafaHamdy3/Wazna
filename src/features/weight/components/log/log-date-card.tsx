import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Icon } from '@/shared/icons';
import { Card, IconButton, Text } from '@/shared/ui';

export interface DayPicker {
  onPreviousDay: () => void;
  onNextDay: () => void;
  canGoForward: boolean;
}

interface LogDateCardProps {
  dateLabel: string;
  /** null = the day is fixed (editing a weigh-in): no ‹ › arrows. */
  dayPicker: DayPicker | null;
  /** «−2.5 كجم», or null when there is no earlier weigh-in to compare with. */
  fromStart: string | null;
  /** False for a past day that has a later weigh-in: the targets stay as they are. */
  updatesTargets: boolean;
}

/** S6 day picker (‹ day ›, never in the future) + the change from the first weigh-in. */
export const LogDateCard = ({
  dateLabel,
  dayPicker,
  fromStart,
  updatesTargets,
}: LogDateCardProps) => {
  const { t } = useTranslation();

  return (
    <Card className="gap-4">
      <Text variant="body" weight="semibold">
        {t('progress.weight.log.dateTitle')}
      </Text>
      <View className="min-h-11 flex-row items-center gap-2 rounded-control bg-surface-2 p-1">
        {dayPicker ? (
          <IconButton
            icon="chevron-left"
            variant="plain"
            accessibilityLabel={t('progress.weight.log.previousDay')}
            onPress={dayPicker.onPreviousDay}
            testID="weight-date-prev"
          />
        ) : null}
        <View className="flex-1 flex-row items-center justify-center gap-2">
          <Icon name="calendar" size={16} color="primary" />
          <Text variant="body-sm" weight="semibold" testID="weight-date">
            {dateLabel}
          </Text>
        </View>
        {dayPicker ? (
          <IconButton
            icon="chevron-right"
            variant="plain"
            accessibilityLabel={t('progress.weight.log.nextDay')}
            onPress={dayPicker.onNextDay}
            disabled={!dayPicker.canGoForward}
            testID="weight-date-next"
          />
        ) : null}
      </View>
      <View className="flex-row items-center justify-between gap-3 rounded-control border border-border px-4 py-3">
        <Text variant="body-sm" className="text-muted">
          {t('progress.weight.log.fromStart')}
        </Text>
        <Text variant="body-sm" weight="semibold" testID="weight-from-start">
          {fromStart ?? t('progress.weight.log.firstEntry')}
        </Text>
      </View>
      {updatesTargets ? null : (
        <Text variant="caption" className="text-muted" testID="weight-past-note">
          {t('progress.weight.log.pastNote')}
        </Text>
      )}
    </Card>
  );
};
