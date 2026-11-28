import '@/global.css';

import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { bootstrapPreferences } from '@/features/settings';
import { DatabaseProvider } from '@/shared/db';
import { logger } from '@/shared/lib/logger';
import { QueryProvider } from '@/shared/query';
import { initStorage, loadOrCreateSecret } from '@/shared/storage';
import { ErrorBoundary } from '@/shared/ui/error-boundary';
import { Text } from '@/shared/ui/text';

void SplashScreen.preventAutoHideAsync();

// Fonts are embedded at build time by the expo-font config plugin (app.json), no runtime load.

type Boot = { status: 'loading' } | { status: 'ready'; keyHex: string } | { status: 'failed' };

async function bootstrap(): Promise<Boot | null> {
  // 1) device-bound key → 2) encrypted MMKV → 3) settings, i18n, theme, direction
  // 4) the encrypted DB is opened by <DatabaseProvider> with the same key.
  const secret = await loadOrCreateSecret();
  await initStorage(secret);
  const prefs = await bootstrapPreferences();
  if (prefs.status === 'reloading') return null;
  return { status: 'ready', keyHex: secret.hex };
}

/** Hides the native splash once mounted (i.e. after the key, stores and the DB are ready). */
function HideSplash() {
  useEffect(() => {
    void SplashScreen.hideAsync();
  }, []);
  return null;
}

/** Temporary fallback until E1 (Phase 6) replaces it. */
function StartupError() {
  const { t } = useTranslation();
  return (
    <View className="flex-1 items-center justify-center bg-background p-5">
      <HideSplash />
      <Text variant="h3">{t('errors.generic')}</Text>
    </View>
  );
}

export default function RootLayout() {
  const [boot, setBoot] = useState<Boot>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    bootstrap()
      .then((result) => {
        if (!cancelled && result) setBoot(result);
      })
      .catch((error: unknown) => {
        logger.error('bootstrap failed', error);
        if (!cancelled) setBoot({ status: 'failed' }); // E1 recovery screen is wired in Phase 6
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (boot.status === 'loading') return null;
  if (boot.status === 'failed') return <StartupError />;

  return (
    <QueryProvider>
      <ErrorBoundary fallback={() => <StartupError />}>
        <DatabaseProvider keyHex={boot.keyHex}>
          <HideSplash />
          <Stack screenOptions={{ headerShown: false }} />
        </DatabaseProvider>
      </ErrorBoundary>
    </QueryProvider>
  );
}
