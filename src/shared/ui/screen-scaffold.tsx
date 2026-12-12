import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export interface ScreenScaffoldProps {
  /** Fixed top bar, usually <ScreenHeader>. */
  header: ReactNode;
  /** Sticky bottom action(s). */
  footer?: ReactNode;
  children: ReactNode;
  /** `sheet`: inside a native form sheet, which already sits below the status bar. */
  variant?: 'screen' | 'sheet';
  testID?: string;
}

/** Space above the header inside a sheet, below its grabber. */
const SHEET_TOP_PADDING = 20;

/** Layout of pushed screens (S1, S3…) and sheets (S4…): fixed header, scrolling body, sticky footer. */
export const ScreenScaffold = ({
  header,
  footer,
  children,
  variant = 'screen',
  testID,
}: ScreenScaffoldProps) => {
  const insets = useSafeAreaInsets();
  const headerTop = variant === 'sheet' ? SHEET_TOP_PADDING : insets.top + 8;

  return (
    <KeyboardAvoidingView behavior="padding" className="flex-1 bg-background" testID={testID}>
      <View className="border-b border-border px-5 pb-3" style={{ paddingTop: headerTop }}>
        {header}
      </View>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-6 px-5 pt-5"
        contentContainerStyle={{ paddingBottom: footer ? 24 : insets.bottom + 24 }}
        keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
      {footer ? (
        <View
          className="gap-3 border-t border-border bg-background px-5 pt-3"
          style={{ paddingBottom: insets.bottom + 12 }}>
          {footer}
        </View>
      ) : null}
    </KeyboardAvoidingView>
  );
};
