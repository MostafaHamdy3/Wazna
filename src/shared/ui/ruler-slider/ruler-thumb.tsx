import { View } from 'react-native';

import { THUMB_SIZE, THUMB_TOP } from './ruler-geometry';

/** Fixed center thumb; the scale slides under it. */
export const RulerThumb = ({ centerX }: { centerX: number }) => {
  return (
    <View
      pointerEvents="none"
      style={{ position: 'absolute', top: THUMB_TOP, left: centerX - THUMB_SIZE / 2 }}
      className="size-8 items-center justify-center rounded-chip border border-border bg-surface">
      <View className="size-4 rounded-chip bg-primary" />
    </View>
  );
};
