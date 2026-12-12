import type { Href } from 'expo-router';
import type { z } from 'zod';

import type { OnboardingDraft } from './onboarding-draft';
import { activityStepSchema, basicsSchema, bodySchema, goalStepSchema } from './onboarding.schema';

/** O3–O6 are steps 1..4 of the indicator; O7 has no step. */
export const ONBOARDING_STEPS = 4;

export interface StepConfig<Schema extends z.ZodObject> {
  /** 1-based position in the step indicator. */
  index: number;
  schema: Schema;
  /** Form defaults taken from the draft (primitives only, so useShallow can compare). */
  defaults: (draft: OnboardingDraft) => Partial<z.input<Schema>>;
  next: Href;
}

const defineStep = <Schema extends z.ZodObject>(step: StepConfig<Schema>) => step;

export const basicsStep = defineStep({
  index: 1,
  schema: basicsSchema,
  defaults: (d) => ({ name: d.name, sex: d.sex ?? undefined, age: d.age }),
  next: '/body',
});

export const bodyStep = defineStep({
  index: 2,
  schema: bodySchema,
  defaults: (d) => ({ heightCm: d.heightCm, weightKg: d.weightKg }),
  next: '/activity',
});

export const activityStep = defineStep({
  index: 3,
  schema: activityStepSchema,
  defaults: (d) => ({ activity: d.activity ?? undefined }),
  next: '/goal',
});

export const goalStep = defineStep({
  index: 4,
  schema: goalStepSchema,
  defaults: (d) => ({ goal: d.goal ?? undefined }),
  next: '/results',
});
