import type { Targets } from '@/domain/nutrition';
import type { IconName } from '@/shared/icons';
import type { Tone } from '@/shared/ui';

export interface TargetTile {
  key: 'protein' | 'carbs' | 'fat' | 'water';
  icon: IconName;
  tone: Tone;
  value: number;
  unit: 'g' | 'ml';
}

/** The four small tiles under the calories line in T4 «أهدافك اليومية». */
export const targetTiles = (targets: Targets): TargetTile[] => [
  { key: 'protein', icon: 'beef', tone: 'protein', value: targets.proteinG, unit: 'g' },
  { key: 'carbs', icon: 'wheat', tone: 'carbs', value: targets.carbsG, unit: 'g' },
  { key: 'fat', icon: 'droplet', tone: 'fat', value: targets.fatG, unit: 'g' },
  { key: 'water', icon: 'glass-water', tone: 'water', value: targets.waterMl, unit: 'ml' },
];
