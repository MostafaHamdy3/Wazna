import { RecoveryScreen } from '@/features/settings';
import { isUnreadableDataError } from '@/shared/db';

import { hideSplash } from '../model/splash';
import { StartupErrorScreen } from '../screens/startup-error-screen';

/** E1 for data that can't be decrypted (§9.1); a generic error otherwise. */
export const StartupFallback = ({ error }: { error: Error }) => {
  return isUnreadableDataError(error) ? (
    <RecoveryScreen onShown={hideSplash} />
  ) : (
    <StartupErrorScreen />
  );
};
