import { router } from 'expo-router';

import { waterGlasses } from '@/domain/nutrition';
import { useTargets } from '@/features/profile';

import { useSettings } from '../model/settings.store';

/** S5-C: tapping a size saves it right away; the estimate follows it. */
export const useGlassSheet = () => {
  const current = useSettings((s) => s.waterGlassMl);
  const select = useSettings((s) => s.setWaterGlassMl);
  const targetMl = useTargets()?.waterMl ?? 0;

  return {
    current,
    select,
    targetMl,
    glassCount: waterGlasses(targetMl, current, 0).total,
    close: () => router.back(),
  };
};
