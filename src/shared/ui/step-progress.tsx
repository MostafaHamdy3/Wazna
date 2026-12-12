import { View } from 'react-native';

import { clamp } from '@/shared/lib/math';

export interface StepProgressProps {
  current: number;
  total: number;
  /** Spoken text, e.g. "الخطوة 1 من 4". */
  accessibilityLabel: string;
}

/** Thin progress bar for multi-step flows. Fills from the reading start. */
export const StepProgress = ({ current, total, accessibilityLabel }: StepProgressProps) => {
  const pct = clamp((current / total) * 100, 0, 100);
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: total, now: current }}
      className="h-1.5 w-full flex-row overflow-hidden rounded-chip bg-surface-2">
      <View className="h-full rounded-chip bg-primary" style={{ width: `${pct}%` }} />
    </View>
  );
};
