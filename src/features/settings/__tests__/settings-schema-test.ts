import { persistedSettingsSchema } from '../model/settings.schema';

const valid = {
  language: 'ar',
  theme: 'system',
  waterGlassMl: 250,
  onboardingDone: false,
  crashReportsEnabled: true,
};

describe('persistedSettingsSchema', () => {
  it('accepts valid settings', () => {
    expect(persistedSettingsSchema.safeParse(valid).success).toBe(true);
  });

  it.each([
    ['unknown language', { ...valid, language: 'fr' }],
    ['unknown theme', { ...valid, theme: 'blue' }],
    ['unsupported glass size', { ...valid, waterGlassMl: 123 }],
    ['missing field', { language: 'en' }],
    ['not an object', 'garbage'],
  ])('rejects %s', (_label, input) => {
    expect(persistedSettingsSchema.safeParse(input).success).toBe(false);
  });
});
