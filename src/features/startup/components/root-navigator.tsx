import { Stack } from 'expo-router';

import { useOnboarded } from '../hooks/use-onboarded';

/** Root guard (§14): onboarding until a profile exists, then the tabs. */
export const RootNavigator = () => {
  const onboarded = useOnboarded();

  return (
    // O7 → tabs and the guard switch fade instead of pushing (§8.1).
    <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
      <Stack.Protected guard={!onboarded}>
        <Stack.Screen name="(onboarding)" />
      </Stack.Protected>
      <Stack.Protected guard={onboarded}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Protected guard={__DEV__}>
        <Stack.Screen name="dev/kit" />
      </Stack.Protected>
    </Stack>
  );
};
