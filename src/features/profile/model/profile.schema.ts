import { z } from 'zod';

import { ACTIVITIES, GOALS, PROFILE_LIMITS, SEXES } from '@/domain/nutrition';
import { cleanText } from '@/shared/lib/text';

const { age, heightCm, weightKg, nameMaxLength } = PROFILE_LIMITS;

export const nameSchema = z
  .string()
  .transform(cleanText)
  .pipe(z.string().max(nameMaxLength));

export const sexSchema = z.enum(SEXES);
export const activitySchema = z.enum(ACTIVITIES);
export const goalSchema = z.enum(GOALS);

export const ageSchema = z.number().int().min(age.min).max(age.max);
export const heightSchema = z.number().min(heightCm.min).max(heightCm.max);
export const weightSchema = z.number().min(weightKg.min).max(weightKg.max);

/** The full profile (§11.1). Used for persisted-state validation and on commit. */
export const profileSchema = z.object({
  name: nameSchema.optional(),
  sex: sexSchema,
  age: ageSchema,
  heightCm: heightSchema,
  weightKg: weightSchema,
  activity: activitySchema,
  goal: goalSchema,
});

/** What the profile store saves to MMKV (§12.1). null until onboarding is done. */
export const persistedProfileSchema = z.object({ profile: profileSchema.nullable() });
