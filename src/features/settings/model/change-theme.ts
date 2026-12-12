import { Uniwind } from 'uniwind';

import type { ThemePreference } from './settings.schema';
import { useSettings } from './settings.store';

/** Apply and persist the theme. Takes effect immediately (no reload). */
export const changeTheme = (theme: ThemePreference): void => {
  Uniwind.setTheme(theme);
  useSettings.getState().setTheme(theme);
};
