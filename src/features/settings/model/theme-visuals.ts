import type { IconName } from '@/shared/icons';

import type { ThemePreference } from './settings.schema';

/** S5-B tile icons (§SCREENS S5-B). */
export const themeIcon: Record<ThemePreference, IconName> = {
  system: 'monitor',
  light: 'sun',
  dark: 'moon',
};
