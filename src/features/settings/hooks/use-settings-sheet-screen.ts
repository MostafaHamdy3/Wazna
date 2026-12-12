import { router, useLocalSearchParams } from 'expo-router';

import { parseSettingsSheet } from '../model/settings-sheet';

/** S5 shell: the validated `[sheet]` param. */
export const useSettingsSheetScreen = () => {
  const { sheet } = useLocalSearchParams();
  return { sheet: parseSettingsSheet(sheet), close: () => router.back() };
};
