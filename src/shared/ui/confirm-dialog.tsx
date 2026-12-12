import { Modal, Pressable, View } from 'react-native';

import { Button } from './button';
import { IconBadge } from './icon-badge';
import { Text } from './text';

export interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message: string;
  /** Optional second paragraph under a divider. */
  details?: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  /** Red styling + warning icon for destructive actions. */
  destructive?: boolean;
  loading?: boolean;
  testID?: string;
}

/** Centered confirm dialog with two actions. Back button / backdrop = cancel. */
export const ConfirmDialog = ({
  visible,
  title,
  message,
  details,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
  destructive = false,
  loading = false,
  testID,
}: ConfirmDialogProps) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onCancel}>
      <View className="flex-1 items-center justify-center px-5">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={cancelLabel}
          onPress={onCancel}
          className="absolute inset-0 bg-foreground/40"
        />
        <View
          testID={testID}
          accessibilityViewIsModal
          className="w-full max-w-md gap-4 rounded-card border border-border bg-surface p-5">
          <View className="flex-row items-start gap-3">
            {destructive ? <IconBadge icon="triangle-alert" tone="danger" size="lg" /> : null}
            <View className="flex-1 gap-1">
              <Text variant="h3" accessibilityRole="header">
                {title}
              </Text>
              <Text variant="body-sm" className="text-muted">
                {message}
              </Text>
            </View>
          </View>
          {details ? (
            <View className="border-t border-border pt-3">
              <Text variant="body-sm">{details}</Text>
            </View>
          ) : null}
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Button
                label={cancelLabel}
                variant="secondary"
                size="md"
                onPress={onCancel}
                disabled={loading}
                testID={testID ? `${testID}-cancel` : undefined}
              />
            </View>
            <View className="flex-1">
              <Button
                label={confirmLabel}
                variant={destructive ? 'destructive' : 'primary'}
                size="md"
                onPress={onConfirm}
                loading={loading}
                testID={testID ? `${testID}-confirm` : undefined}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};
