import type { Goal } from '@/domain/nutrition';
import type { IconName } from '@/shared/icons';
import type { Tone } from '@/shared/ui';

import { isTowardGoal, type WeightTrend } from './weight-summary';

const trendIcons: Record<WeightTrend, IconName> = {
  down: 'trending-down',
  up: 'trending-up',
  flat: 'scale',
};

/** Icon + tone for a weight change: green when it goes the goal's way, amber against it. */
export const trendStyle = (trend: WeightTrend, goal: Goal): { icon: IconName; tone: Tone } => {
  const towardGoal = isTowardGoal(trend, goal);
  return {
    icon: trendIcons[trend],
    tone: towardGoal === null ? 'muted' : towardGoal ? 'primary' : 'warning',
  };
};
