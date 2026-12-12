import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUniwind } from 'uniwind';

/** Gap between the floating bar and the bottom safe area / screen edge. */
const TAB_BAR_GAP = 12;
/** Matches `h-16` on the bar. */
const TAB_BAR_HEIGHT = 64;

/** Bottom offset that keeps screen content (and FABs) clear of the floating tab bar. */
export const useTabBarInset = () => {
  const insets = useSafeAreaInsets();
  return Math.max(insets.bottom, TAB_BAR_GAP) + TAB_BAR_HEIGHT + TAB_BAR_GAP;
};

export interface GlassTabBarProps extends ViewProps {
  children: ReactNode;
}

/**
 * Floating pill tab bar, used as `<TabList asChild>`. The bar's size comes from its own
 * classes; the glass is only a background layer filling it (liquid glass on iOS 26+,
 * a translucent surface elsewhere).
 */
export const GlassTabBar = ({ children, style, ...rest }: GlassTabBarProps) => {
  const insets = useSafeAreaInsets();
  const { theme } = useUniwind();
  const hasGlass = isLiquidGlassAvailable();

  return (
    <View
      pointerEvents="box-none"
      className="absolute inset-x-0 bottom-0 px-5"
      style={{ paddingBottom: Math.max(insets.bottom, TAB_BAR_GAP) }}>
      <View
        {...rest}
        accessibilityRole="tablist"
        style={style}
        className={`h-16 flex-row items-center justify-between overflow-hidden rounded-chip px-1.5 ${
          hasGlass ? '' : 'border border-border bg-surface/95'
        }`}>
        {hasGlass ? (
          <GlassView
            pointerEvents="none"
            glassEffectStyle="regular"
            colorScheme={theme === 'dark' ? 'dark' : 'light'}
            style={StyleSheet.absoluteFill}
          />
        ) : null}
        {children}
      </View>
    </View>
  );
};
