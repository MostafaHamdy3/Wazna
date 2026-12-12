import type { SuggestionReason } from '@/domain/nutrition';
import type { Tone } from '@/shared/ui';

/** Chip color per suggestion reason (S7 design). */
export const reasonTones: Record<SuggestionReason, Tone> = {
  high_protein: 'primary',
  fits_calories: 'protein',
  light: 'warning',
  favorite: 'primary',
};
