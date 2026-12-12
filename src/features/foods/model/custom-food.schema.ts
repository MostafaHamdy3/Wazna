import { z } from 'zod';

import { FOOD_CATEGORIES } from '@/domain/nutrition';
import { parseNumberInput } from '@/shared/lib/numeric-input';

/** S3 input ranges. Values are entered per serving. */
export const CUSTOM_FOOD_LIMITS = {
  nameMax: 120,
  servingLabelMax: 60,
  servingG: { min: 1, max: 2000 },
  kcal: { min: 0, max: 5000 },
  macroG: { min: 0, max: 1000 },
} as const;

// Strip control characters before storing user text (§9.2).
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/g;
const cleanText = (s: string) => s.replace(CONTROL_CHARS, '').trim();

/** Error messages are i18n keys under `food.form.errors`. */
const requiredText = (max: number) =>
  z.string().transform(cleanText).pipe(z.string().min(1, 'required').max(max, 'tooLong'));

const optionalText = (max: number) =>
  z.string().transform(cleanText).pipe(z.string().max(max, 'tooLong'));

/** A typed number (Arabic digits and `٫` accepted) within [min, max]. */
const numberText = (range: { min: number; max: number }, rangeKey: string) =>
  z
    .string()
    .transform((raw, ctx) => {
      const n = parseNumberInput(raw);
      if (n === null) {
        ctx.addIssue({ code: 'custom', message: raw.trim() === '' ? 'required' : 'number' });
        return z.NEVER;
      }
      return n;
    })
    .pipe(z.number().min(range.min, rangeKey).max(range.max, rangeKey));

const { nameMax, servingLabelMax, servingG, kcal, macroG } = CUSTOM_FOOD_LIMITS;

export const customFoodSchema = z.object({
  /** In the UI language (required). */
  name: requiredText(nameMax),
  /** In the other language (optional). */
  otherName: optionalText(nameMax),
  servingLabel: optionalText(servingLabelMax),
  servingG: numberText(servingG, 'servingRange'),
  kcal: numberText(kcal, 'kcalRange'),
  protein: numberText(macroG, 'macroRange'),
  carbs: numberText(macroG, 'macroRange'),
  fat: numberText(macroG, 'macroRange'),
  category: z.enum(FOOD_CATEGORIES, 'category'),
});

/** What the form holds: text for every number field, no category until one is picked. */
export type CustomFoodFormValues = Omit<z.input<typeof customFoodSchema>, 'category'> & {
  category: z.input<typeof customFoodSchema>['category'] | undefined;
};
export type CustomFoodValues = z.output<typeof customFoodSchema>;

export const emptyCustomFoodForm: CustomFoodFormValues = {
  name: '',
  otherName: '',
  servingLabel: '',
  servingG: '',
  kcal: '',
  protein: '',
  carbs: '',
  fat: '',
  category: undefined,
};

/** Every error message the schema can produce (keys under `food.form.errors`). */
export const CUSTOM_FOOD_ERRORS = [
  'required',
  'tooLong',
  'number',
  'servingRange',
  'kcalRange',
  'macroRange',
  'category',
] as const;
export type CustomFoodErrorKey = (typeof CUSTOM_FOOD_ERRORS)[number];

/** Maps a zod message to its i18n key; unknown messages read as «اكتب رقم صحيح». */
export const customFoodErrorKey = (message: string | undefined): CustomFoodErrorKey | null => {
  if (!message) return null;
  return (CUSTOM_FOOD_ERRORS as readonly string[]).includes(message)
    ? (message as CustomFoodErrorKey)
    : 'number';
};
