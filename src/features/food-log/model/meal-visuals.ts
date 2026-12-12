import type { MealTime } from '@/domain/nutrition';
import type { IconName } from '@/shared/icons';
import type { Tone } from '@/shared/ui';

/** Icon + color per meal section (SCREENS.md T1). */
export const mealVisuals: Record<MealTime, { icon: IconName; tone: Tone }> = {
  breakfast: { icon: 'coffee', tone: 'kcal' },
  lunch: { icon: 'soup', tone: 'protein' },
  dinner: { icon: 'moon-star', tone: 'fat' },
  snack: { icon: 'cookie', tone: 'carbs' },
};
