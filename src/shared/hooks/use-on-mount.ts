import { useEffect } from 'react';

/** Calls `callback` once the component is on screen (and again if the callback changes). */
export const useOnMount = (callback?: () => void) => {
  useEffect(() => {
    callback?.();
  }, [callback]);
};
