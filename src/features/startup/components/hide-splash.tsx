import { useOnMount } from '@/shared/hooks/use-on-mount';

import { hideSplash } from '../model/splash';

/** Hides the native splash once mounted (i.e. after the key, stores and the DB are ready). */
export const HideSplash = () => {
  useOnMount(hideSplash);
  return null;
};
