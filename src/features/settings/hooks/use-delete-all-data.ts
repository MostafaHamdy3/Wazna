import { useState } from 'react';

import { useResetAllData } from './use-reset-all-data';

/**
 * T4 «امسح كل البيانات» with a double confirm (§14): a warning, then a final confirm that
 * wipes everything and reloads into onboarding (§9.1).
 */
export const useDeleteAllData = () => {
  const reset = useResetAllData();
  const [warning, setWarning] = useState(false);

  return {
    warning,
    final: reset.confirming,
    busy: reset.busy,
    failed: reset.failed,
    ask: () => setWarning(true),
    continueToFinal: () => {
      setWarning(false);
      reset.ask();
    },
    cancel: () => {
      setWarning(false);
      reset.cancel();
    },
    confirm: reset.confirm,
  };
};
