import type { OnlineFood, OnlineSource } from '@/features/food-search';

import type { Food, FoodSource } from './food';

/** An unsaved online result shown in S1 like any food (category «من النت», fits any meal). */
export const onlineToFood = (food: OnlineFood): Food => ({
  id: food.id,
  source: food.source,
  nameAr: food.nameAr,
  nameEn: food.nameEn,
  category: 'online',
  mealTimes: null,
  per100g: food.per100g,
  servingG: food.servingG,
  servingLabelAr: null,
  servingLabelEn: null,
  isEstimate: false,
  isFavorite: false,
});

/** Foods that came from USDA / Open Food Facts (saved or not). */
export const onlineSourceOf = (source: FoodSource): OnlineSource | null =>
  source === 'usda' || source === 'off' ? source : null;
