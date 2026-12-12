import { profileSchema } from '../model/profile.schema';

const valid = {
  name: '  أحمد ',
  sex: 'male',
  age: 30,
  heightCm: 175,
  weightKg: 80,
  activity: 'moderate',
  goal: 'maintain',
} as const;

describe('profileSchema', () => {
  it('accepts a valid profile and trims the name', () => {
    const parsed = profileSchema.parse(valid);
    expect(parsed.name).toBe('أحمد');
  });

  it('accepts the range edges', () => {
    expect(profileSchema.safeParse({ ...valid, age: 7, heightCm: 30, weightKg: 10 }).success).toBe(
      true,
    );
    expect(
      profileSchema.safeParse({ ...valid, age: 100, heightCm: 250, weightKg: 250 }).success,
    ).toBe(true);
  });

  it.each([
    ['age', 6],
    ['age', 101],
    ['age', 30.5],
    ['heightCm', 29],
    ['heightCm', 251],
    ['weightKg', 9.5],
    ['weightKg', 250.5],
  ])('rejects %s = %d', (field, value) => {
    expect(profileSchema.safeParse({ ...valid, [field]: value }).success).toBe(false);
  });

  it('rejects unknown enums and long names', () => {
    expect(profileSchema.safeParse({ ...valid, sex: 'other' }).success).toBe(false);
    expect(profileSchema.safeParse({ ...valid, activity: 'extreme' }).success).toBe(false);
    expect(profileSchema.safeParse({ ...valid, name: 'a'.repeat(41) }).success).toBe(false);
  });
});
