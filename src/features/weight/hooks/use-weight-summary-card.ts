import { useTranslation } from 'react-i18next';

import type { Goal } from '@/domain/nutrition';
import type { IconName } from '@/shared/icons';
import { formatOneDecimal, formatSignedOneDecimal } from '@/shared/lib/format';
import type { Tone } from '@/shared/ui';

import { isTowardGoal, type WeightSummary, type WeightTrend } from '../model/weight-summary';

const trendIcon: Record<WeightTrend, IconName> = {
  down: 'trending-down',
  up: 'trending-up',
  flat: 'scale',
};

/** Green when the change goes the goal's way, amber when it goes against it. */
const toneFor = (towardGoal: boolean | null): Tone =>
  towardGoal === null ? 'muted' : towardGoal ? 'primary' : 'warning';

/** Display strings and tone for the T3-A summary card. */
export const useWeightSummaryCard = (summary: WeightSummary, goal: Goal) => {
  const { t } = useTranslation();

  return {
    current: formatOneDecimal(summary.currentKg),
    goalLabel: t('progress.weight.goalChip', { goal: t(`goals.${goal}.short`) }),
    change:
      summary.trend === 'flat'
        ? t('progress.weight.noChange')
        : t('progress.weight.changeFromStart', {
            change: formatSignedOneDecimal(summary.changeKg),
          }),
    start: t('progress.weight.startedAt', { kg: formatOneDecimal(summary.startKg) }),
    trendIcon: trendIcon[summary.trend],
    tone: toneFor(isTowardGoal(summary.trend, goal)),
  };
};
