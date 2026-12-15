import { Easing, ReduceMotion } from 'react-native-reanimated';

/**
 * Motion tokens (§8.1). The ONLY place for durations, easings and springs:
 * components import from here instead of writing numbers.
 */
export const duration = {
  /** Press feedback, chip/toggle color change. */
  fast: 150,
  /** Most enter/exit, fades, segmented indicator. */
  base: 250,
  /** Cards entering, toast, sheet content. */
  slow: 400,
  /** Ring, macro bars, number count-up. */
  progress: 600,
} as const;

/** Per-item delay for staggered entrances; items past `maxItems` get no extra delay. */
export const stagger = { step: 60, maxItems: 6 } as const;

export const easing = {
  enter: Easing.out(Easing.cubic),
  exit: Easing.in(Easing.cubic),
} as const;

/** Every animation follows the system Reduce Motion setting (§8.1). */
export const reduceMotion = ReduceMotion.System;

/** Skeleton loading pulse: the only looping animation allowed (§8.1). */
export const skeletonPulse = { duration: 800, minOpacity: 0.45 } as const;

/** Ruler snap to the nearest integer after a drag ends. */
export const rulerSettle = { duration: 120 } as const;

/** Snappy spring with no visible overshoot on layout (press scale, heart pop, §8.1). */
export const spring = { damping: 18, stiffness: 320, reduceMotion } as const;

/** Favorite heart pop: 1 → 1.2 → 1 when it turns on (§8.1). */
export const heartPop = { peakScale: 1.2 } as const;

/** Buttons, cards and rows shrink slightly while pressed (§8.1). */
export const pressScale = { pressed: 0.97 } as const;

/** Small bounce of the tapped water glass (§8.1). */
export const glassPop = { peakScale: 1.2 } as const;

/**
 * Toast swipe-down (§8.1), in points and points/second: where the drag starts, the sideways
 * move that cancels it, and the distance or speed that dismisses on release.
 */
export const swipeDismiss = { activateAt: 8, failAtX: 24, distance: 32, velocity: 500 } as const;
