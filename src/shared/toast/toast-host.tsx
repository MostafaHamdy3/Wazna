import { View } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';

import { duration, reduceMotion } from '@/shared/ui/motion';
import { Toast, useTabBarInset } from '@/shared/ui';

import { useToastHost } from './use-toast-host';

/** Space between the toast and the floating tab bar. */
const TOAST_GAP = 8;

const entering = FadeInDown.duration(duration.slow).reduceMotion(reduceMotion);
const exiting = FadeOutDown.duration(duration.base).reduceMotion(reduceMotion);

/** Renders the current toast above the tab bar (§8.1: slides up + fades in). Mount once. */
export const ToastHost = () => {
  const { toast, runAction } = useToastHost();
  const bottom = useTabBarInset() + TOAST_GAP;

  return (
    <View pointerEvents="box-none" className="absolute inset-x-0 px-5" style={{ bottom }}>
      {toast ? (
        <Animated.View key={toast.id} entering={entering} exiting={exiting}>
          <Toast
            message={toast.message}
            tone={toast.tone}
            actionLabel={toast.action?.label}
            onAction={toast.action ? runAction : undefined}
            testID="toast"
          />
        </Animated.View>
      ) : null}
    </View>
  );
};
