import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import type { ReactElement } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useProfileStore } from '@/features/profile';
import { useSettings } from '@/features/settings';
import { initI18n } from '@/shared/i18n';
import { initStorage } from '@/shared/storage';

import { useOnboardingStore } from '../model/onboarding.store';
import { ActivityScreen } from '../screens/activity-screen';
import { BasicsScreen } from '../screens/basics-screen';
import { BodyScreen } from '../screens/body-screen';
import { GoalScreen } from '../screens/goal-screen';
import { ResultsScreen } from '../screens/results-screen';

jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn() },
  useCanGoBack: () => true,
  Redirect: () => null,
}));

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

const renderScreen = (ui: ReactElement) =>
  render(
    <GestureHandlerRootView>
      <SafeAreaProvider initialMetrics={metrics}>{ui}</SafeAreaProvider>
    </GestureHandlerRootView>,
  );

const isDisabled = () =>
  screen.getByTestId('onboarding-next').props.accessibilityState?.disabled === true;

beforeAll(async () => {
  initI18n('ar');
  await initStorage({ hex: 'a'.repeat(64), isNew: true }); // in-memory MMKV mock
});

beforeEach(() => {
  useOnboardingStore.getState().reset();
  jest.mocked(router.push).mockClear();
});

describe('O3 basics', () => {
  it('keeps «التالي» disabled until a sex is chosen, then saves and moves on', async () => {
    await renderScreen(<BasicsScreen />);
    await waitFor(() => expect(isDisabled()).toBe(true));

    await fireEvent.press(screen.getByTestId('onboarding-sex-female'));
    await waitFor(() => expect(isDisabled()).toBe(false));

    await fireEvent.press(screen.getByTestId('onboarding-age-inc'));
    await fireEvent.press(screen.getByTestId('onboarding-next'));

    await waitFor(() => expect(router.push).toHaveBeenCalledWith('/body'));
    expect(useOnboardingStore.getState()).toMatchObject({ sex: 'female', age: 26 });
  });

  it('shows an error and blocks «التالي» when the name is too long', async () => {
    await renderScreen(<BasicsScreen />);
    await fireEvent.press(screen.getByTestId('onboarding-sex-male'));
    await fireEvent.changeText(screen.getByTestId('onboarding-name'), 'a'.repeat(45));

    await waitFor(() => expect(isDisabled()).toBe(true));
    expect(screen.getByText(/الاسم طويل/)).toBeTruthy();
  });
});

describe('O5 activity / O6 goal', () => {
  it('O5 needs a choice', async () => {
    await renderScreen(<ActivityScreen />);
    await waitFor(() => expect(isDisabled()).toBe(true));
    await fireEvent.press(screen.getByTestId('onboarding-activity-moderate'));
    await waitFor(() => expect(isDisabled()).toBe(false));
    await fireEvent.press(screen.getByTestId('onboarding-next'));
    await waitFor(() => expect(router.push).toHaveBeenCalledWith('/goal'));
    expect(useOnboardingStore.getState().activity).toBe('moderate');
  });

  it('O6 needs a choice', async () => {
    await renderScreen(<GoalScreen />);
    await waitFor(() => expect(isDisabled()).toBe(true));
    await fireEvent.press(screen.getByTestId('onboarding-goal-lose'));
    await waitFor(() => expect(isDisabled()).toBe(false));
    await fireEvent.press(screen.getByTestId('onboarding-next'));
    await waitFor(() => expect(router.push).toHaveBeenCalledWith('/results'));
    expect(useOnboardingStore.getState().goal).toBe('lose');
  });
});

describe('O4 body', () => {
  it('steps weight by 0.1 and updates the live BMI', async () => {
    await renderScreen(<BodyScreen />);
    expect(screen.getByTestId('onboarding-weight-value').props.children).toBe('70.0');
    await fireEvent.press(screen.getByTestId('onboarding-weight-inc'));
    expect(screen.getByTestId('onboarding-weight-value').props.children).toBe('70.1');
    // 70.1 kg / 1.70 m² = 24.3
    expect(screen.getByText(/24\.3/)).toBeTruthy();
    await fireEvent.press(screen.getByTestId('onboarding-next'));
    await waitFor(() => expect(router.push).toHaveBeenCalledWith('/activity'));
    expect(useOnboardingStore.getState().weightKg).toBe(70.1);
  });
});

describe('O7 results', () => {
  it('shows the §11.4 case-4 numbers with the calorie-floor note, and «ابدأ» commits', async () => {
    useOnboardingStore.getState().update({
      name: 'منى',
      sex: 'female',
      age: 50,
      heightCm: 158,
      weightKg: 55,
      activity: 'sedentary',
      goal: 'lose',
    });
    await renderScreen(<ResultsScreen />);

    expect(screen.getByText('1,200')).toBeTruthy();
    expect(screen.getByTestId('results-floor-note')).toBeTruthy();
    expect(screen.getByText(/يا منى/)).toBeTruthy();

    await fireEvent.press(screen.getByTestId('results-start'));
    expect(useProfileStore.getState().profile).toMatchObject({ sex: 'female', weightKg: 55 });
    expect(useSettings.getState().onboardingDone).toBe(true);
    expect(screen.queryByTestId('results-minor-note')).toBeNull();
  });

  it('shows the under-18 note for a child', async () => {
    useOnboardingStore.getState().update({
      sex: 'male',
      age: 10,
      heightCm: 140,
      weightKg: 35,
      activity: 'active',
      goal: 'maintain',
    });
    await renderScreen(<ResultsScreen />);
    expect(screen.getByTestId('results-minor-note')).toBeTruthy();
  });
});
