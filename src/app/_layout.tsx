import '@/global.css';

import { AppShell, keepSplash, RootNavigator, useBoot } from '@/features/startup';

// Fonts are embedded at build time by the expo-font config plugin (app.json), no runtime load.
keepSplash();

const RootLayout = () => {
  const boot = useBoot();
  if (boot.status === 'loading') return null;

  return (
    <AppShell keyHex={boot.status === 'ready' ? boot.keyHex : null}>
      <RootNavigator />
    </AppShell>
  );
};

export default RootLayout;
