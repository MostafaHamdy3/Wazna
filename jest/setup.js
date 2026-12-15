// Native modules that can't run under Jest.

// react-native-mmkv (Nitro) → in-memory map with the same method names.
jest.mock('react-native-mmkv', () => ({
  createMMKV: () => {
    const map = new Map();
    return {
      getString: (k) => map.get(k),
      getNumber: (k) => map.get(k),
      set: (k, v) => map.set(k, v),
      remove: (k) => map.delete(k),
      clearAll: () => map.clear(),
    };
  },
}));

// Uniwind ships ESM source and needs the Metro CSS pipeline; styles don't matter in unit tests.
jest.mock('uniwind', () => ({
  useCSSVariable: () => '#000000',
  useUniwind: () => ({ theme: 'light', hasAdaptiveThemes: true }),
  withUniwind: (Component) => Component,
  Uniwind: { setTheme: jest.fn() },
}));

// Reanimated 4 + worklets and gesture-handler official Jest helpers.
jest.mock('react-native-worklets', () => ({ scheduleOnRN: (fn, ...args) => fn(...args) }));

// Reanimated 4 can't initialize under Jest (no native CSS module). Minimal stand-in for the
// APIs we use: animations resolve to their target value immediately.
jest.mock('react-native-reanimated', () => {
  const { useRef } = require('react');
  const { View } = require('react-native');
  const useSharedValue = (initial) => {
    const ref = useRef(null);
    if (ref.current === null) {
      let value = initial;
      ref.current = {
        get: () => value,
        set: (next) => {
          value = next;
        },
        get value() {
          return value;
        },
        set value(next) {
          value = next;
        },
      };
    }
    return ref.current;
  };
  const passthrough = (target) => target;
  // Layout animations (FadeInDown.duration(…).reduceMotion(…)) chain and do nothing here.
  const layoutAnimation = () => {
    const builder = {
      duration: () => builder,
      easing: () => builder,
      reduceMotion: () => builder,
      delay: () => builder,
    };
    return builder;
  };
  return {
    __esModule: true,
    default: { View, createAnimatedComponent: (c) => c },
    useSharedValue,
    isSharedValue: (v) => typeof v?.get === 'function' && typeof v?.set === 'function',
    useAnimatedStyle: (fn) => fn(),
    useAnimatedReaction: () => {},
    useAnimatedProps: (fn) => fn(),
    withTiming: (target, _config, callback) => {
      callback?.(true);
      return target;
    },
    withSpring: passthrough,
    withSequence: (...steps) => steps[steps.length - 1],
    withRepeat: passthrough,
    FadeInDown: layoutAnimation(),
    FadeOut: layoutAnimation(),
    FadeOutDown: layoutAnimation(),
    LinearTransition: layoutAnimation(),
    withDecay: passthrough,
    cancelAnimation: () => {},
    // Motion tokens (src/shared/ui/motion.ts) are built from these at import time.
    Easing: { in: passthrough, out: passthrough, cubic: (t) => t },
    ReduceMotion: { System: 'system', Always: 'always', Never: 'never' },
  };
});
require('react-native-gesture-handler/jestSetup');

// FlashList v2 measures native layout; its official helper returns fixed sizes under Jest.
require('@shopify/flash-list/jestSetup');
