import { PROFILE_LIMITS } from '@/domain/nutrition';

/** Same range as the profile weight (§11.1). */
export const WEIGHT_LIMITS = PROFILE_LIMITS.weightKg;

/** S6 stepper step (§14). */
export const WEIGHT_STEP = 0.1;

/** S6 quick-adjust chips (design). */
export const WEIGHT_QUICK_STEPS = [-0.5, -0.2, 0.2, 0.5] as const;

/** T3-A chart ranges (§14). */
export const WEIGHT_RANGES = ['30', '90', 'all'] as const;
export type WeightRange = (typeof WEIGHT_RANGES)[number];

/** Days covered by each bounded range (today included). */
export const WEIGHT_RANGE_DAYS: Record<Exclude<WeightRange, 'all'>, number> = {
  '30': 30,
  '90': 90,
};

/** The chart never draws more points than this (§7.5). */
export const WEIGHT_CHART_MAX_POINTS = 120;

/** S6 toasts show on T3-A: lift them above its sticky «سجّل وزنك» (52 high, plus room for large fonts). */
export const WEIGHT_TOAST_OFFSET = 60;

/** History rows per page (§7.3). */
export const WEIGHT_HISTORY_PAGE_SIZE = 30;
