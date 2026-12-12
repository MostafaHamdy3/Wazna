import { View } from 'react-native';

import { Skeleton } from './skeleton';

export interface SkeletonCardProps {
  /** Spoken while loading, e.g. t('common.loading'). */
  accessibilityLabel: string;
  testID?: string;
}

/** Card-shaped skeleton (icon + two lines + footer), as in the shared-states design. */
export const SkeletonCard = ({ accessibilityLabel, testID }: SkeletonCardProps) => {
  return (
    <View
      testID={testID}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      className="gap-4 rounded-card border border-border bg-surface p-4">
      <View className="flex-row items-center gap-3">
        <Skeleton className="size-12" />
        <View className="flex-1 gap-2">
          <Skeleton className="h-4 w-3/4 rounded-chip" />
          <Skeleton className="h-3 w-1/2 rounded-chip" />
        </View>
        <Skeleton className="h-4 w-16 rounded-chip" />
      </View>
      <View className="flex-row justify-between border-t border-border pt-3">
        <Skeleton className="h-3 w-24 rounded-chip" />
        <Skeleton className="h-3 w-16 rounded-chip" />
      </View>
    </View>
  );
};
