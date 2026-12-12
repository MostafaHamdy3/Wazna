import { parseNumberInput } from '@/shared/lib/numeric-input';

/** S1 amount: a number of servings (0.5 steps) or grams. */
export type AmountMode = 'servings' | 'grams';

export const AMOUNT_LIMITS = {
  servings: { min: 0.5, max: 20, step: 0.5, initial: 1 },
  grams: { min: 1, max: 5000 },
} as const;

export const gramsForServings = (servings: number, servingG: number) =>
  Math.round(servings * servingG * 10) / 10;

/** Typed grams → a number in range, or null (the add button stays disabled). */
export const parseGrams = (text: string): number | null => {
  const n = parseNumberInput(text);
  const { min, max } = AMOUNT_LIMITS.grams;
  return n !== null && n >= min && n <= max ? n : null;
};

export interface InitialAmount {
  mode: AmountMode;
  servings: number;
  gramsText: string;
}

const DEFAULT_AMOUNT: InitialAmount = {
  mode: 'servings',
  servings: AMOUNT_LIMITS.servings.initial,
  gramsText: '',
};

/**
 * Where the amount editor starts. A new log starts at 1 serving; an edit (S4) starts in
 * servings when the logged grams are a whole/half number of servings in range, else grams.
 */
export const initialAmount = (servingG: number, grams?: number): InitialAmount => {
  if (grams === undefined) return DEFAULT_AMOUNT;
  const { min, max, step } = AMOUNT_LIMITS.servings;
  const count = servingG > 0 ? grams / servingG : 0;
  const steps = count / step;
  const onStep = Math.abs(steps - Math.round(steps)) < 0.01;
  if (onStep && count >= min && count <= max) {
    return { mode: 'servings', servings: Math.round(steps) * step, gramsText: '' };
  }
  return { mode: 'grams', servings: AMOUNT_LIMITS.servings.initial, gramsText: String(grams) };
};
