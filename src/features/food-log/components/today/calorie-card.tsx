import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import type { DateKey } from '@/shared/lib/date';
import { formatInt, formatOneDecimal } from '@/shared/lib/format';
import { AnimatedNumber, Card, ProgressRing, Text } from '@/shared/ui';

import { useDayProgress } from '../../hooks/use-day-progress';
import { CalorieStatRow } from './calorie-stat-row';

interface CalorieCardProps {
  date: DateKey;
  isToday: boolean;
}

const RING_SIZE = 184;

/** Remaining-kcal ring (red when over), eaten vs. goal, completion %. */
export const CalorieCard = ({ date, isToday }: CalorieCardProps) => {
  const { t } = useTranslation();
  const progress = useDayProgress(date);
  if (!progress) return null;

  const { kcal, isOver, remainingKcal } = progress;
  const shown = formatInt(Math.abs(remainingKcal));
  const target = formatInt(kcal.target);

  return (
    <Card className="gap-5" testID="calorie-card">
      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={
          isOver
            ? t('today.calories.ringOverLabel', { over: shown, target })
            : t('today.calories.ringLabel', { remaining: shown, target })
        }
        className="items-center pt-1">
        <ProgressRing
          progress={kcal.ratio}
          size={RING_SIZE}
          strokeWidth={14}
          color={isOver ? 'danger' : 'primary'}>
          <AnimatedNumber
            value={Math.abs(remainingKcal)}
            variant="h1"
            className={`text-center ${isOver ? 'text-danger' : ''}`}
            testID="kcal-remaining"
          />
          <Text
            variant="body-sm"
            weight="medium"
            className={`text-center ${isOver ? 'text-danger' : 'text-primary'}`}>
            {isOver ? t('today.calories.over') : t('today.calories.remaining')}
          </Text>
          <Text variant="caption" className="text-center text-muted">
            {t('today.calories.of', { target })}
          </Text>
        </ProgressRing>
      </View>

      <View className="gap-2">
        <CalorieStatRow
          label={isToday ? t('today.calories.eatenToday') : t('today.calories.eaten')}
          kcal={kcal.consumed}
          dotClassName={isOver ? 'bg-danger' : 'bg-primary'}
          testID="kcal-eaten"
        />
        <CalorieStatRow
          label={t('today.calories.goal')}
          kcal={kcal.target}
          dotClassName="bg-muted"
        />
      </View>

      <View className="flex-row items-center justify-between">
        <Text variant="caption" className="text-muted">
          {t('today.calories.completion')}
        </Text>
        <Text
          variant="caption"
          weight="semibold"
          className={isOver ? 'text-danger' : 'text-primary'}>
          {formatOneDecimal(kcal.ratio * 100)}%
        </Text>
      </View>
    </Card>
  );
};
