import * as Updates from 'expo-updates';
import { DevSettings } from 'react-native';

import { logger } from './logger';

/** Restarts the JS app (language/direction change, delete-all) (§10.5). */
export const reloadApp = async (): Promise<void> => {
  if (__DEV__) {
    DevSettings.reload();
    return;
  }
  try {
    await Updates.reloadAsync();
  } catch (error) {
    logger.error('reloadApp failed', error);
  }
};
