import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useProfileStore } from '@/features/profile';
import { initI18n } from '@/shared/i18n';
import { initStorage } from '@/shared/storage';

import { EditProfileScreen } from '../screens/edit-profile-screen';

jest.mock('expo-router', () => ({ router: { back: jest.fn(), push: jest.fn() } }));
jest.mock('@/shared/toast', () => ({ showToast: jest.fn() }));

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

/** §11.4 case 1: 2,710 kcal maintain → 2,210 kcal lose. */
const profile = {
  name: 'Ahmed',
  sex: 'male',
  age: 30,
  heightCm: 175,
  weightKg: 80,
  activity: 'moderate',
  goal: 'maintain',
} as const;

const renderScreen = () =>
  render(
    <GestureHandlerRootView>
      <SafeAreaProvider initialMetrics={metrics}>
        <EditProfileScreen />
      </SafeAreaProvider>
    </GestureHandlerRootView>,
  );

beforeAll(async () => {
  initI18n('en');
  await initStorage({ hex: 'a'.repeat(64), isNew: true }); // in-memory MMKV mock
});

beforeEach(() => {
  jest.clearAllMocks();
  useProfileStore.setState({ profile });
});

describe('S8 Edit profile', () => {
  it('starts from the stored profile with save off until something changes', async () => {
    await renderScreen();
    expect(screen.getByDisplayValue('Ahmed')).toBeOnTheScreen();
    expect(screen.getByText('Same as your current targets')).toBeOnTheScreen();
    expect(screen.getByTestId('profile-edit-save')).toBeDisabled();
  });

  it('previews the new targets live and saves them', async () => {
    await renderScreen();
    await fireEvent.press(screen.getByTestId('onboarding-goal-lose'));
    await waitFor(() =>
      expect(screen.getByTestId('profile-edit-preview-kcal')).toHaveTextContent('2,210'),
    );
    expect(screen.getByText('−500 kcal difference')).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('profile-edit-save'));
    await waitFor(() => expect(useProfileStore.getState().profile?.goal).toBe('lose'));
    expect(useProfileStore.getState().profile?.name).toBe('Ahmed');
    expect(router.back).toHaveBeenCalled();
  });

  it('drops an emptied name', async () => {
    await renderScreen();
    await fireEvent.changeText(screen.getByDisplayValue('Ahmed'), '');
    await fireEvent.press(screen.getByTestId('profile-edit-save'));
    await waitFor(() => expect(router.back).toHaveBeenCalled());
    expect(useProfileStore.getState().profile).not.toHaveProperty('name');
  });
});
