import type { ReactNode } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { DatabaseProvider } from '@/shared/db';
import { QueryProvider } from '@/shared/query';
import { ErrorBoundary } from '@/shared/ui';

import { StartupErrorScreen } from '../screens/startup-error-screen';
import { HideSplash } from './hide-splash';
import { StartupFallback } from './startup-fallback';

interface AppShellProps {
  /** SQLCipher key, or null when startup failed. */
  keyHex: string | null;
  children: ReactNode;
}

/** Root providers: gestures → React Query → error boundary (E1) → encrypted DB. */
export const AppShell = ({ keyHex, children }: AppShellProps) => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      {keyHex === null ? (
        <StartupErrorScreen />
      ) : (
        <QueryProvider>
          <ErrorBoundary fallback={(error) => <StartupFallback error={error} />}>
            <DatabaseProvider keyHex={keyHex}>
              <HideSplash />
              {children}
            </DatabaseProvider>
          </ErrorBoundary>
        </QueryProvider>
      )}
    </GestureHandlerRootView>
  );
};
