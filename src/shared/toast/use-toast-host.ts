import { useEffect } from 'react';

import { TOAST_DURATION_MS, useToastStore } from './toast.store';

/** The current toast, auto-hidden after TOAST_DURATION_MS (timer cleared on change/unmount). */
export const useToastHost = () => {
  const toast = useToastStore((s) => s.current);
  const hide = useToastStore((s) => s.hide);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => hide(toast.id), TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [toast, hide]);

  const dismiss = () => {
    if (toast) hide(toast.id);
  };

  const runAction = () => {
    if (!toast?.action) return;
    toast.action.onPress();
    hide(toast.id);
  };

  return { toast, dismiss, runAction };
};
