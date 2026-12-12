import { useState } from 'react';

import { logger } from '@/shared/lib/logger';

import { resetAllData } from '../model/reset';

/** Confirm → wipe → reload flow (§9.1), with its busy / failed states. */
export const useResetAllData = () => {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const confirm = async () => {
    setBusy(true);
    setFailed(false);
    try {
      await resetAllData(); // reloads the app on success
    } catch (error) {
      logger.error('resetAllData failed', (error as Error)?.name);
      setBusy(false);
      setConfirming(false);
      setFailed(true);
    }
  };

  return {
    confirming,
    busy,
    failed,
    ask: () => setConfirming(true),
    cancel: () => setConfirming(false),
    confirm: () => void confirm(),
  };
};
