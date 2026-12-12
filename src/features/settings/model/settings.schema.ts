import { z } from 'zod';

export const themeSchema = z.enum(['system', 'light', 'dark']);
export const languageSchema = z.enum(['ar', 'en']);
export const glassSizes = [200, 250, 300, 500] as const;

export const themes = themeSchema.options;
export const languages = languageSchema.options;

export type ThemePreference = z.infer<typeof themeSchema>;

/** Persisted settings shape (§12.1). Validated on every rehydrate (§9.2). */
export const persistedSettingsSchema = z.object({
  language: languageSchema,
  theme: themeSchema,
  waterGlassMl: z.union(glassSizes.map((n) => z.literal(n))),
  onboardingDone: z.boolean(),
});

export type PersistedSettings = z.infer<typeof persistedSettingsSchema>;
