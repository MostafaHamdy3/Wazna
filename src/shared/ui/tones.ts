import type { ColorToken } from '@/shared/types/color-token';

/**
 * Semantic color tones shared by badges, chips, tiles and banners.
 * Every tone is also a ColorToken, so `<Icon color={tone} />` needs no mapping.
 * Class names are written out in full so Tailwind/Uniwind can detect them (no string building).
 */
export type Tone = Extract<
  ColorToken,
  'primary' | 'muted' | 'kcal' | 'protein' | 'carbs' | 'fat' | 'water' | 'warning' | 'danger'
>;

/** Soft background for icon badges and chips. */
export const softBg: Record<Tone, string> = {
  primary: 'bg-primary-soft',
  muted: 'bg-surface-2',
  kcal: 'bg-kcal/15',
  protein: 'bg-protein/15',
  carbs: 'bg-carbs/15',
  fat: 'bg-fat/15',
  water: 'bg-water/15',
  warning: 'bg-warning/15',
  danger: 'bg-danger/15',
};

/** Very light tint for whole cards/tiles. */
export const tintBg: Record<Tone, string> = {
  primary: 'bg-primary/5',
  muted: 'bg-surface-2',
  kcal: 'bg-kcal/5',
  protein: 'bg-protein/5',
  carbs: 'bg-carbs/5',
  fat: 'bg-fat/5',
  water: 'bg-water/5',
  warning: 'bg-warning/10',
  danger: 'bg-danger/5',
};

export const solidBg: Record<Tone, string> = {
  primary: 'bg-primary',
  muted: 'bg-muted',
  kcal: 'bg-kcal',
  protein: 'bg-protein',
  carbs: 'bg-carbs',
  fat: 'bg-fat',
  water: 'bg-water',
  warning: 'bg-warning',
  danger: 'bg-danger',
};

export const toneBorder: Record<Tone, string> = {
  primary: 'border-primary/30',
  muted: 'border-border',
  kcal: 'border-kcal/30',
  protein: 'border-protein/30',
  carbs: 'border-carbs/30',
  fat: 'border-fat/30',
  water: 'border-water/30',
  warning: 'border-warning/40',
  danger: 'border-danger/30',
};

export const toneText: Record<Tone, string> = {
  primary: 'text-primary',
  muted: 'text-muted',
  kcal: 'text-kcal',
  protein: 'text-protein',
  carbs: 'text-carbs',
  fat: 'text-fat',
  water: 'text-water',
  warning: 'text-warning',
  danger: 'text-danger',
};
