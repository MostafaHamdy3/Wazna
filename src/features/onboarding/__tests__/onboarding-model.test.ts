import { draftToProfile } from '../model/draft-to-profile';
import type { OnboardingDraft } from '../model/onboarding-draft';
import { basicsSchema, bodySchema } from '../model/onboarding.schema';

const complete: OnboardingDraft = {
  name: ' ',
  sex: 'male',
  age: 30,
  heightCm: 175,
  weightKg: 80,
  activity: 'moderate',
  goal: 'maintain',
};

describe('draftToProfile', () => {
  it('returns a profile when every step is answered (blank name → undefined)', () => {
    expect(draftToProfile(complete)).toEqual({
      sex: 'male',
      age: 30,
      heightCm: 175,
      weightKg: 80,
      activity: 'moderate',
      goal: 'maintain',
    });
  });

  it.each(['sex', 'activity', 'goal'] as const)('returns null when %s is missing', (key) => {
    expect(draftToProfile({ ...complete, [key]: null })).toBeNull();
  });
});

describe('step schemas', () => {
  it('O3 needs a sex and a valid age', () => {
    expect(basicsSchema.safeParse({ name: '', age: 25 }).success).toBe(false);
    expect(basicsSchema.safeParse({ name: '', sex: 'female', age: 25 }).success).toBe(true);
    expect(basicsSchema.safeParse({ name: '', sex: 'female', age: 6 }).success).toBe(false);
  });

  it('O4 enforces height and weight ranges', () => {
    expect(bodySchema.safeParse({ heightCm: 175, weightKg: 80 }).success).toBe(true);
    expect(bodySchema.safeParse({ heightCm: 251, weightKg: 80 }).success).toBe(false);
    expect(bodySchema.safeParse({ heightCm: 175, weightKg: 9 }).success).toBe(false);
  });
});
