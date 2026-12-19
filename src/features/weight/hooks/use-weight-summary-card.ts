import { useTranslation } from 'react-i18next';

import type { Goal } from '@/domain/nutrition';
import { formatOneDecimal, formatSignedOneDecimal } from '@/shared/lib/format';

import { trendStyle } from '../model/trend-style';
import type { WeightSummary } from '../model/weight-summary';

/** Display strings and tone for the T3-A summary card. */
export const useWeightSummaryCard = (summary: WeightSummary, goal: Goal) => {
  const { t } = useTranslation();
  const style = trendStyle(summary.trend, goal);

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
    trendIcon: style.icon,
    tone: style.tone,
  };
};
