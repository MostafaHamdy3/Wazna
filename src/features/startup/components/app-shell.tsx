import type { ReactNode } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { StartWeightBackfill } from '@/features/weight';
import { DatabaseProvider } from '@/shared/db';
import { QueryProvider } from '@/shared/query';
import { ToastHost } from '@/shared/toast';
import { ErrorBoundary } from '@/shared/ui';

import { StartupErrorScreen } from '../screens/startup-error-screen';
import { HideSplash } from './hide-splash';
import { RepositoriesProvider } from './repositories-provider';
import { StartupFallback } from './startup-fallback';
import { ThemedStatusBar } from './themed-status-bar';

interface AppShellProps {
  /** SQLCipher key, or null when startup failed. */
  keyHex: string | null;
  children: ReactNode;
}

/**
 * Root providers: gestures → React Query → error boundary (E1) → encrypted DB → repositories.
 * The toast host sits above every screen.
 */
export const AppShell = ({ keyHex, children }: AppShellProps) => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemedStatusBar />
      {keyHex === null ? (
        <StartupErrorScreen />
      ) : (
        <QueryProvider>
          <ErrorBoundary fallback={(error) => <StartupFallback error={error} />}>
            <DatabaseProvider keyHex={keyHex}>
              <RepositoriesProvider>
                <HideSplash />
                <StartWeightBackfill />
                {children}
                <ToastHost />
              </RepositoriesProvider>
            </DatabaseProvider>
          </ErrorBoundary>
        </QueryProvider>
      )}
    </GestureHandlerRootView>
  );
};
