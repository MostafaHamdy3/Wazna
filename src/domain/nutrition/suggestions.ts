import type { MacroTotals } from './daily-progress';
import type { MealTime } from './meal-time';
import type { Macros } from './scaling';
import type { Targets } from './types';

/**
 * Meal suggestions (§15, with the owner change of 2026-12-12): a suggestion never takes the
 * day past any remaining target (kcal, protein, carbs, fat), and once the calories are
 * (almost) used up nothing is suggested.
 */

export type SuggestionReason = 'favorite' | 'high_protein' | 'light' | 'fits_calories';

/** One food at its default serving, already filtered to the meal time (SQL). */
export interface SuggestionCandidate {
  id: string;
  serving: Macros;
  isFavorite: boolean;
  loggedToday: boolean;
}

export interface Suggestion {
  id: string;
  serving: Macros;
  reason: SuggestionReason;
  score: number;
}

export type SuggestionsResult =
  /** Fewer than `DONE_KCAL` calories left: the day is done, suggest nothing. */
  | { status: 'done'; remaining: Macros }
  /** `items` may be empty when no candidate fits what's left. */
  | { status: 'ready'; remaining: Macros; items: Suggestion[] };

/** Below this many kcal left, the user is told they're done for the day. */
export const DONE_KCAL = 100;
/** Share of the day's calories one meal aims for (§15 step 5). */
export const MEAL_SHARE: Record<MealTime, number> = {
  breakfast: 0.25,
  lunch: 0.35,
  dinner: 0.3,
  snack: 0.1,
};
/** Protein comes first while more than this share of its target is left. */
export const PROTEIN_PRIORITY_SHARE = 0.2;
export const FAVORITE_BONUS = 0.05;
export const LOGGED_TODAY_PENALTY = 0.1;
/** ≥ 30% of the serving's calories from protein → «غني بالبروتين». */
export const HIGH_PROTEIN_DENSITY = 0.3;
/** A serving at or under this many kcal → «خفيف وسريع». */
export const LIGHT_SERVING_KCAL = 100;
/** How many suggestions each place shows (T1 card, S7). */
export const SUGGESTION_LIMITS = { card: 3, all: 10 } as const;

const clamp01 = (n: number) => Math.min(Math.max(n, 0), 1);

/** target − consumed for each value. Negative when over. */
export const remainingMacros = (targets: Targets, consumed: MacroTotals): Macros => ({
  kcal: targets.calories - consumed.kcal,
  protein: targets.proteinG - consumed.protein,
  carbs: targets.carbsG - consumed.carbs,
  fat: targets.fatG - consumed.fat,
});

/** True when eating the serving keeps every value within what's left. */
const fitsRemaining = (serving: Macros, remaining: Macros) =>
  serving.kcal <= remaining.kcal &&
  serving.protein <= Math.max(remaining.protein, 0) &&
  serving.carbs <= Math.max(remaining.carbs, 0) &&
  serving.fat <= Math.max(remaining.fat, 0);

const proteinDensity = (serving: Macros) => (serving.protein * 4) / Math.max(serving.kcal, 1);

const reasonFor = (candidate: SuggestionCandidate): SuggestionReason => {
  if (candidate.isFavorite) return 'favorite';
  if (proteinDensity(candidate.serving) >= HIGH_PROTEIN_DENSITY) return 'high_protein';
  if (candidate.serving.kcal <= LIGHT_SERVING_KCAL) return 'light';
  return 'fits_calories';
};

interface SuggestInput {
  targets: Targets;
  consumed: MacroTotals;
  mealTime: MealTime;
  candidates: readonly SuggestionCandidate[];
  limit: number;
}

export const suggestFoods = ({
  targets,
  consumed,
  mealTime,
  candidates,
  limit,
}: SuggestInput): SuggestionsResult => {
  const remaining = remainingMacros(targets, consumed);
  if (remaining.kcal < DONE_KCAL) return { status: 'done', remaining };

  const mealBudget = Math.min(remaining.kcal, targets.calories * MEAL_SHARE[mealTime]);
  const proteinPriority = remaining.protein > PROTEIN_PRIORITY_SHARE * targets.proteinG;

  const items = candidates
    .filter((c) => fitsRemaining(c.serving, remaining))
    .map((c): Suggestion => {
      const { serving } = c;
      const proteinFit = Math.min(serving.protein / Math.max(remaining.protein, 1), 1);
      const density = proteinDensity(serving);
      const kcalFit = clamp01(1 - Math.abs(serving.kcal - mealBudget) / mealBudget);
      const base = proteinPriority
        ? 0.5 * proteinFit + 0.3 * density + 0.2 * kcalFit
        : 0.6 * kcalFit + 0.4 * density;
      const score =
        base + (c.isFavorite ? FAVORITE_BONUS : 0) - (c.loggedToday ? LOGGED_TODAY_PENALTY : 0);
      return { id: c.id, serving, reason: reasonFor(c), score };
    })
    // Highest score first; the id breaks ties so the order is deterministic.
    .sort((a, b) => b.score - a.score || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
    .slice(0, limit);

  return { status: 'ready', remaining, items };
};
