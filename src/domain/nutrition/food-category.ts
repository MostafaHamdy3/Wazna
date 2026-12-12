/** Categories of the built-in food list, in display order (seed `categories`, §17). */
export const FOOD_CATEGORIES = [
  'proteins',
  'breakfast',
  'egyptian_dishes',
  'carbs',
  'dairy',
  'fast_food',
  'vegetables',
  'fruits',
  'nuts_snacks',
  'sweets',
  'drinks',
  'extras',
] as const;

export type FoodCategory = (typeof FOOD_CATEGORIES)[number];

/** Every value of `foods.category`: seed categories + saved online foods. */
export type StoredFoodCategory = FoodCategory | 'online';

export const isFoodCategory = (value: unknown): value is FoodCategory =>
  typeof value === 'string' && (FOOD_CATEGORIES as readonly string[]).includes(value);
