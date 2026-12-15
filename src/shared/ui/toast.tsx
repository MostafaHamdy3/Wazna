import { Pressable, View } from 'react-native';

import { Icon } from '@/shared/icons';

import { Text } from './text';

export interface ToastProps {
  message: string;
  /** success = check (added), danger = trash (deleted). */
  tone?: 'success' | 'danger';
  /** e.g. «تراجع». */
  actionLabel?: string;
  onAction?: () => void;
  testID?: string;
}

/**
 * Presentational toast (dark pill, same in both themes).
 * A toast host (queue, auto-dismiss, position) is added with the first screen that needs undo.
 */
export const Toast = ({ message, tone = 'success', actionLabel, onAction, testID }: ToastProps) => {
  const danger = tone === 'danger';
  return (
    <View
      testID={testID}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      className="flex-row items-center gap-3 rounded-card bg-foreground px-4 py-3">
      <View
        className={`size-9 items-center justify-center rounded-chip ${
          danger ? 'bg-danger' : 'bg-primary'
        }`}>
        <Icon name={danger ? 'trash' : 'check'} size={18} color="primary-foreground" />
      </View>
      <Text variant="body-sm" className="flex-1 text-background">
        {message}
      </Text>
      {actionLabel && onAction ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          onPress={onAction}
          hitSlop={8}
          testID={testID ? `${testID}-action` : undefined}
          className="min-h-11 flex-row items-center gap-1.5 px-1 active:opacity-70">
          <Icon name="rotate-ccw" size={18} color={danger ? 'danger' : 'primary'} />
          <Text
            variant="body-sm"
            weight="semibold"
            className={`${danger ? 'text-danger' : 'text-primary'}`}>
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};
