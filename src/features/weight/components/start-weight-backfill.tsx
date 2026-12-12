import { useStartWeightBackfill } from '../hooks/use-start-weight-backfill';

/** Mounted once at the app root: logs the profile weight as the first weigh-in when needed. */
export const StartWeightBackfill = () => {
  useStartWeightBackfill();
  return null;
};
