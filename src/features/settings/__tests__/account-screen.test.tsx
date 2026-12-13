import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useProfileStore } from '@/features/profile';
import { initI18n } from '@/shared/i18n';
import { initStorage } from '@/shared/storage';

import { resetAllData } from '../model/reset';
import { AccountScreen } from '../screens/account-screen';

jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn() },
  Link: () => null,
}));
jest.mock('expo-web-browser', () => ({ openBrowserAsync: jest.fn() }));
jest.mock('@/shared/config/env', () => ({ getEnv: () => ({ privacyPolicyUrl: null }) }));
jest.mock('../model/reset', () => ({ resetAllData: jest.fn(async () => {}) }));

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

const renderAccount = () =>
  render(
    <SafeAreaProvider initialMetrics={metrics}>
      <AccountScreen />
    </SafeAreaProvider>,
  );

beforeAll(async () => {
  initI18n('en');
  await initStorage({ hex: 'a'.repeat(64), isNew: true }); // in-memory MMKV mock
});

beforeEach(() => {
  jest.clearAllMocks();
  useProfileStore.setState({
    profile: {
      name: 'Ahmed',
      sex: 'male',
      age: 30,
      heightCm: 175,
      weightKg: 80,
      activity: 'moderate',
      goal: 'maintain',
    },
  });
});

describe('T4 My account', () => {
  it('shows the profile line and the daily targets (§11.4 case 1)', async () => {
    await renderAccount();
    expect(screen.getByText('Ahmed')).toBeOnTheScreen();
    expect(screen.getByText('Male · 30 yrs · 175 cm · 80.0 kg')).toBeOnTheScreen();
    expect(screen.getByText('2,710 kcal')).toBeOnTheScreen();
    expect(screen.getByText('128 g')).toBeOnTheScreen();
    expect(screen.getByText('2,750 ml')).toBeOnTheScreen();
  });

  it('opens S8 from «Edit details»', async () => {
    await renderAccount();
    await fireEvent.press(screen.getByTestId('profile-edit'));
    expect(router.push).toHaveBeenCalledWith('/profile/edit');
  });

  it('keeps the missing privacy link disabled', async () => {
    await renderAccount();
    expect(screen.getByTestId('settings-privacy')).toBeDisabled();
  });

  it('opens the export (S9) and restore sheets', async () => {
    await renderAccount();
    await fireEvent.press(screen.getByTestId('settings-export'));
    expect(router.push).toHaveBeenCalledWith('/export');
    await fireEvent.press(screen.getByTestId('settings-restore'));
    expect(router.push).toHaveBeenCalledWith('/restore');
  });

  it('opens the glass-size sheet', async () => {
    await renderAccount();
    await fireEvent.press(screen.getByTestId('settings-glass'));
    expect(router.push).toHaveBeenCalledWith({
      pathname: '/settings/[sheet]',
      params: { sheet: 'glass' },
    });
  });

  it('deletes everything only after two confirms', async () => {
    await renderAccount();
    await fireEvent.press(screen.getByTestId('settings-delete-all'));
    await fireEvent.press(screen.getByTestId('delete-all-warning-confirm'));
    expect(resetAllData).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByTestId('delete-all-final-confirm'));
    await waitFor(() => expect(resetAllData).toHaveBeenCalledTimes(1));
  });

  it('cancelling the warning deletes nothing', async () => {
    await renderAccount();
    await fireEvent.press(screen.getByTestId('settings-delete-all'));
    await fireEvent.press(screen.getByTestId('delete-all-warning-cancel'));
    expect(screen.queryByTestId('delete-all-final')).toBeNull();
    expect(resetAllData).not.toHaveBeenCalled();
  });
});
