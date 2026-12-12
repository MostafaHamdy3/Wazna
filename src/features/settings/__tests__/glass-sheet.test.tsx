import { fireEvent, render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useProfileStore } from '@/features/profile';
import { initI18n } from '@/shared/i18n';
import { initStorage } from '@/shared/storage';

import { GlassSheet } from '../components/sheets/glass-sheet';
import { useSettings } from '../model/settings.store';

jest.mock('expo-router', () => ({ router: { back: jest.fn() } }));

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

beforeAll(async () => {
  initI18n('en');
  await initStorage({ hex: 'a'.repeat(64), isNew: true }); // in-memory MMKV mock
});

beforeEach(() => {
  jest.clearAllMocks();
  useSettings.setState({ waterGlassMl: 250 });
  useProfileStore.setState({
    profile: {
      sex: 'male',
      age: 30,
      heightCm: 175,
      weightKg: 80,
      activity: 'moderate',
      goal: 'maintain',
    },
  });
});

describe('S5-C Glass size', () => {
  it('saves the size on tap and updates the estimate', async () => {
    await render(
      <SafeAreaProvider initialMetrics={metrics}>
        <GlassSheet />
      </SafeAreaProvider>,
    );
    expect(screen.getByText('11 glasses')).toBeOnTheScreen(); // 2,750 ml ÷ 250

    await fireEvent.press(screen.getByTestId('glass-500'));
    expect(useSettings.getState().waterGlassMl).toBe(500);
    expect(screen.getByText('6 glasses')).toBeOnTheScreen();
  });
});
