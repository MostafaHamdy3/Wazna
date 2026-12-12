import { z } from 'zod';

/** The `[sheet]` route param of S5 (§9.2). */
export const settingsSheetSchema = z.enum(['language', 'theme', 'glass']);

export type SettingsSheet = z.infer<typeof settingsSheetSchema>;

/** `[sheet]` route param → a known sheet, or null (never a crash). */
export const parseSettingsSheet = (value: unknown): SettingsSheet | null => {
  const result = settingsSheetSchema.safeParse(value);
  return result.success ? result.data : null;
};

/** S5-A / S5-B / S5-C. */
export const settingsSheetHref = (sheet: SettingsSheet) =>
  ({ pathname: '/settings/[sheet]', params: { sheet } }) as const;

/** Sheet height as a fraction of the screen: just enough for each sheet's content. */
export const settingsSheetDetent: Record<SettingsSheet, number> = {
  language: 0.55,
  theme: 0.62,
  glass: 0.66,
};

/** Height for a raw `[sheet]` param (unknown params get the smallest). */
export const settingsSheetDetentFor = (value: unknown): number => {
  const sheet = parseSettingsSheet(value);
  return sheet ? settingsSheetDetent[sheet] : settingsSheetDetent.language;
};
