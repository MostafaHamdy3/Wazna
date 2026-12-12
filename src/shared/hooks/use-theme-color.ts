import { useCSSVariable } from 'uniwind';

import type { ColorToken } from '@/shared/types/color-token';

/** Raw color of a theme token, for JS consumers (SVG, rings). Never duplicate hex in TS. */
export const useThemeColor = (token: ColorToken): string => {
  const value = useCSSVariable(`--color-${token}`);
  return typeof value === 'string' ? value : 'transparent';
};
