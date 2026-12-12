import * as Haptics from 'expo-haptics';

import { waterGlasses } from '@/domain/nutrition';
import { useTargets } from '@/features/profile';
import { useSettings } from '@/features/settings';
import type { DateKey } from '@/shared/lib/date';

import { useChangeWaterGlasses } from './use-water-mutations';
import { useWaterTotal } from './use-water-total';

/**
 * Water card state. Tapping glass `index` sets the level: an empty glass fills up to it,
 * a filled glass empties down to it (tapping the last filled glass removes one).
 */
export const useWaterCard = (date: DateKey) => {
  const targetMl = useTargets()?.waterMl ?? 0;
  const glassMl = useSettings((s) => s.waterGlassMl);
  const consumedMl = useWaterTotal(date).data ?? 0;
  const changeGlasses = useChangeWaterGlasses();
  const glasses = waterGlasses(targetMl, glassMl, consumedMl);

  const toggleGlass = (index: number) => {
    const next = index < glasses.filled ? index : index + 1;
    const delta = next - glasses.filled;
    if (delta === 0) return;
    changeGlasses.mutate({ date, delta, glassMl });
    void Haptics.selectionAsync();
  };

  return { consumedMl, targetMl, glassMl, glasses, toggleGlass };
};
