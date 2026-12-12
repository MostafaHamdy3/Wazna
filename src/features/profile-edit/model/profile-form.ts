import { z } from 'zod';

import type { Profile } from '@/domain/nutrition';
import {
  activitySchema,
  ageSchema,
  goalSchema,
  heightSchema,
  nameSchema,
  sexSchema,
  weightSchema,
} from '@/features/profile';

/** S8: the O3–O6 fields in one form. Field names match the onboarding field groups. */
export const profileFormSchema = z.object({
  name: nameSchema,
  sex: sexSchema,
  age: ageSchema,
  heightCm: heightSchema,
  weightKg: weightSchema,
  activity: activitySchema,
  goal: goalSchema,
});

export type ProfileFormInput = z.input<typeof profileFormSchema>;
export type ProfileFormOutput = z.output<typeof profileFormSchema>;

/** The stored profile → form values (an empty name field when there's no name). */
export const profileToForm = (profile: Profile): ProfileFormInput => ({
  ...profile,
  name: profile.name ?? '',
});

/** Valid form values → the profile to store (an empty name is dropped). */
export const formToProfile = ({ name, ...rest }: ProfileFormOutput): Profile =>
  name === '' ? rest : { ...rest, name };
