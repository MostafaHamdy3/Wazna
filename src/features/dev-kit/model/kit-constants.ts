import type { ThemePreference } from '@/features/settings';
import type { Language } from '@/shared/i18n';
import type { TextVariant } from '@/shared/ui';

export const swatches = [
  'bg-background',
  'bg-surface',
  'bg-surface-2',
  'bg-foreground',
  'bg-muted',
  'bg-border',
  'bg-primary',
  'bg-primary-foreground',
  'bg-primary-soft',
  'bg-success',
  'bg-warning',
  'bg-danger',
  'bg-kcal',
  'bg-protein',
  'bg-carbs',
  'bg-fat',
  'bg-water',
] as const;

export const typeScale: TextVariant[] = ['display', 'h1', 'h2', 'h3', 'body', 'body-sm', 'caption'];
export const themes: ThemePreference[] = ['system', 'light', 'dark'];
export const languages: Language[] = ['ar', 'en'];
