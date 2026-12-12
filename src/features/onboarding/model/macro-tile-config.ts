import type { Targets } from '@/domain/nutrition';
import type { IconName } from '@/shared/icons';
import type { Tone } from '@/shared/ui';

export interface MacroTileConfig {
  key: 'protein' | 'carbs' | 'fat';
  tone: Tone;
  icon: IconName;
  grams: (targets: Targets) => number;
}

/** O7 macro tiles, each in its nutrient color. */
export const macroTiles: readonly MacroTileConfig[] = [
  { key: 'protein', tone: 'protein', icon: 'beef', grams: (t) => t.proteinG },
  { key: 'carbs', tone: 'carbs', icon: 'wheat', grams: (t) => t.carbsG },
  { key: 'fat', tone: 'fat', icon: 'droplet', grams: (t) => t.fatG },
];
