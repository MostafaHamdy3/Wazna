import { Stack } from 'expo-router';

import { pushAnimation } from '@/shared/lib/navigation';

export const unstable_settings = { anchor: 'basics' };

/** O3 → O7. O1 (native splash) and O2 (language) are not separate screens (owner decision). */
const OnboardingLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false, animation: pushAnimation }}>
      <Stack.Screen name="basics" />
      <Stack.Screen name="body" />
      <Stack.Screen name="activity" />
      <Stack.Screen name="goal" />
      <Stack.Screen name="results" />
    </Stack>
  );
};

export default OnboardingLayout;
