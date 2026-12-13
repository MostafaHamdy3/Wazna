import { Stack } from 'expo-router';
import type { ComponentProps } from 'react';

import { settingsSheetDetentFor } from '@/features/settings';
import { pushAnimation } from '@/shared/lib/navigation';

import { useOnboarded } from '../hooks/use-onboarded';

/** Tall enough for S4's form; the body scrolls when the font scale is large. */
const SHEET_OPTIONS: ComponentProps<typeof Stack.Screen>['options'] = {
  presentation: 'formSheet',
  sheetGrabberVisible: true,
  sheetAllowedDetents: [0.92],
  sheetCornerRadius: 28,
};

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
        {/* Pushed screens slide in from the reading side (§8.1). */}
        <Stack.Screen name="food/[id]" options={{ animation: pushAnimation }} />
        <Stack.Screen name="food/create" options={{ animation: pushAnimation }} />
        <Stack.Screen name="food/online-search" options={{ animation: pushAnimation }} />
        <Stack.Screen name="profile/edit" options={{ animation: pushAnimation }} />
        <Stack.Screen name="suggestions" options={{ animation: pushAnimation }} />
        {/* Sheets: native form sheet with drag-to-dismiss (§8.1). */}
        <Stack.Screen name="log/[entryId]" options={SHEET_OPTIONS} />
        <Stack.Screen name="weight/log" options={SHEET_OPTIONS} />
        <Stack.Screen name="export" options={SHEET_OPTIONS} />
        <Stack.Screen name="restore" options={SHEET_OPTIONS} />
        <Stack.Screen
          name="settings/[sheet]"
          options={({ route }) => ({
            ...SHEET_OPTIONS,
            sheetAllowedDetents: [
              settingsSheetDetentFor((route.params as { sheet?: unknown } | undefined)?.sheet),
            ],
          })}
        />
      </Stack.Protected>
    </Stack>
  );
};
