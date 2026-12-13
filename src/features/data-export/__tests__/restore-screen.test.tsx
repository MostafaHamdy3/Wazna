import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useProfileStore } from '@/features/profile';
import { initI18n } from '@/shared/i18n';
import { err, ok } from '@/shared/lib/result';
import { initStorage } from '@/shared/storage';

import { BackupRepositoryProvider } from '../data/backup.repository';
import { pickBackupFile } from '../data/pick-backup-file';
import { RestoreScreen } from '../screens/restore-screen';
import { validBackup } from '../test-utils/backup-fixtures';
import { createFakeBackupRepository } from '../test-utils/fake-backup.repository';

jest.mock('expo-router', () => ({ router: { back: jest.fn(), push: jest.fn() } }));
jest.mock('../data/pick-backup-file', () => ({ pickBackupFile: jest.fn() }));

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

const currentProfile = { ...validBackup().profile, name: 'Old phone', weightKg: 95 };

const renderRestore = async () => {
  const fake = createFakeBackupRepository(validBackup());
  await render(
    <SafeAreaProvider initialMetrics={metrics}>
      <QueryClientProvider client={new QueryClient()}>
        <BackupRepositoryProvider value={fake.repository}>
          <RestoreScreen />
        </BackupRepositoryProvider>
      </QueryClientProvider>
    </SafeAreaProvider>,
  );
  return fake;
};

beforeAll(async () => {
  initI18n('en');
  await initStorage({ hex: 'a'.repeat(64), isNew: true }); // in-memory MMKV mock
});

beforeEach(() => {
  jest.clearAllMocks();
  useProfileStore.setState({ profile: currentProfile });
});

describe('Restore data', () => {
  it('shows what the file holds and writes nothing before the confirm', async () => {
    jest.mocked(pickBackupFile).mockResolvedValueOnce(ok(validBackup()));
    const { replaced } = await renderRestore();
    expect(screen.queryByTestId('restore-submit')).toBeNull();

    await fireEvent.press(screen.getByTestId('restore-pick'));
    expect(await screen.findByTestId('restore-summary')).toBeOnTheScreen();
    expect(screen.getByText('Days with water')).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('restore-submit'));
    expect(screen.getByTestId('restore-confirm')).toBeOnTheScreen();
    await fireEvent.press(screen.getByTestId('restore-confirm-cancel'));
    expect(replaced).toHaveLength(0);
    expect(useProfileStore.getState().profile).toEqual(currentProfile);
  });

  it('replaces the data and the profile on confirm, then closes', async () => {
    jest.mocked(pickBackupFile).mockResolvedValueOnce(ok(validBackup()));
    const { replaced } = await renderRestore();
    await fireEvent.press(screen.getByTestId('restore-pick'));
    await fireEvent.press(await screen.findByTestId('restore-submit'));
    await fireEvent.press(screen.getByTestId('restore-confirm-confirm'));

    await waitFor(() => expect(router.back).toHaveBeenCalledTimes(1));
    expect(replaced).toHaveLength(1);
    expect(replaced[0]?.foodLogs).toHaveLength(1);
    expect(useProfileStore.getState().profile).toEqual(validBackup().profile);
  });

  it('explains a file it cannot use, and offers to pick again', async () => {
    jest.mocked(pickBackupFile).mockResolvedValueOnce(err('newer_version'));
    await renderRestore();
    await fireEvent.press(screen.getByTestId('restore-pick'));
    expect(
      await screen.findByText(
        'This file is from a newer version of Wazna. Update the app and try again.',
      ),
    ).toBeOnTheScreen();
    expect(screen.queryByTestId('restore-submit')).toBeNull();
  });

  it('keeps the current state when the picker is closed', async () => {
    jest.mocked(pickBackupFile).mockResolvedValueOnce(null);
    await renderRestore();
    await fireEvent.press(screen.getByTestId('restore-pick'));
    await waitFor(() => expect(pickBackupFile).toHaveBeenCalled());
    expect(screen.queryByTestId('restore-error')).toBeNull();
    expect(screen.queryByTestId('restore-summary')).toBeNull();
  });
});
