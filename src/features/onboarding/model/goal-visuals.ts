import type { Goal } from '@/domain/nutrition';
import type { IconName } from '@/shared/icons';
import type { Tone } from '@/shared/ui';

export const goalVisual: Record<Goal, { icon: IconName; tone: Tone }> = {
  lose: { icon: 'trending-down', tone: 'kcal' },
  maintain: { icon: 'target', tone: 'primary' },
  gain: { icon: 'trending-up', tone: 'protein' },
};
