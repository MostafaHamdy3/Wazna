import { router } from 'expo-router';

import { changeTheme } from '../model/change-theme';
import { useSettings } from '../model/settings.store';

/** S5-B: tapping a theme applies it right away. */
export const useThemeSheet = () => {
  const current = useSettings((s) => s.theme);
  return { current, select: changeTheme, close: () => router.back() };
};
