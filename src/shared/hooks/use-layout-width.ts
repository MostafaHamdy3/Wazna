import { useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';

/** Measured width of a view (0 until its first layout). For components that need pixels (charts). */
export const useLayoutWidth = () => {
  const [width, setWidth] = useState(0);

  const onLayout = (event: LayoutChangeEvent) => {
    const next = Math.round(event.nativeEvent.layout.width);
    setWidth((current) => (current === next ? current : next));
  };

  return { width, onLayout };
};
