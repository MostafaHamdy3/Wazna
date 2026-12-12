import type { Activity, Goal, Sex } from '@/domain/nutrition';

/** Temporary answers while the user walks through O3–O6. Not persisted. */
export interface OnboardingDraft {
  name: string;
  sex: Sex | null;
  age: number;
  heightCm: number;
  weightKg: number;
  activity: Activity | null;
  goal: Goal | null;
}

/** Defaults from docs/SCREENS.md (age 25, 170 cm, 70 kg). */
export const initialDraft: OnboardingDraft = {
  name: '',
  sex: null,
  age: 25,
  heightCm: 170,
  weightKg: 70,
  activity: null,
  goal: null,
};
