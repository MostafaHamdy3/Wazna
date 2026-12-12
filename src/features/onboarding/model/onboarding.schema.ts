import { z } from 'zod';

import {
  activitySchema,
  ageSchema,
  goalSchema,
  heightSchema,
  nameSchema,
  sexSchema,
  weightSchema,
} from '@/features/profile';

/** One schema per onboarding step (O3–O6). S8 combines them into one form. */
export const basicsSchema = z.object({ name: nameSchema, sex: sexSchema, age: ageSchema });
export const bodySchema = z.object({ heightCm: heightSchema, weightKg: weightSchema });
export const activityStepSchema = z.object({ activity: activitySchema });
export const goalStepSchema = z.object({ goal: goalSchema });

export type BasicsValues = z.input<typeof basicsSchema>;
export type BodyValues = z.input<typeof bodySchema>;
export type ActivityValues = z.input<typeof activityStepSchema>;
export type GoalValues = z.input<typeof goalStepSchema>;
