import { changeTheme, useSettings } from '@/features/settings';

/** Current theme preference + an immediate switch. */
export const useThemeSwitch = () => {
  const theme = useSettings((s) => s.theme);
  return { theme, selectTheme: changeTheme };
};
