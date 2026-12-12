import type { StoredFoodCategory } from '@/domain/nutrition';
import type { IconName } from '@/shared/icons';
import type { Tone } from '@/shared/ui';

/** Icon + color per food category (list rows, S1 hero, chips). */
export const categoryVisuals: Record<StoredFoodCategory, { icon: IconName; tone: Tone }> = {
  proteins: { icon: 'beef', tone: 'protein' },
  breakfast: { icon: 'egg', tone: 'kcal' },
  egyptian_dishes: { icon: 'soup', tone: 'carbs' },
  carbs: { icon: 'wheat', tone: 'carbs' },
  dairy: { icon: 'milk', tone: 'water' },
  fast_food: { icon: 'sandwich', tone: 'kcal' },
  vegetables: { icon: 'carrot', tone: 'primary' },
  fruits: { icon: 'apple', tone: 'danger' },
  nuts_snacks: { icon: 'nut', tone: 'fat' },
  sweets: { icon: 'cake-slice', tone: 'fat' },
  drinks: { icon: 'cup-soda', tone: 'water' },
  extras: { icon: 'bean', tone: 'muted' },
  online: { icon: 'cloud', tone: 'protein' },
};
