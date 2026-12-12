import { scale, type SuggestionCandidate } from '@/domain/nutrition';
import type { Food } from '@/features/foods';

/** Foods → suggestion candidates at their default serving (§15 step 3). */
export const toCandidates = (
  foods: readonly Food[],
  loggedIds: readonly string[],
): SuggestionCandidate[] => {
  const logged = new Set(loggedIds);
  return foods.map((food) => ({
    id: food.id,
    serving: scale(food.per100g, food.servingG),
    isFavorite: food.isFavorite,
    loggedToday: logged.has(food.id),
  }));
};
