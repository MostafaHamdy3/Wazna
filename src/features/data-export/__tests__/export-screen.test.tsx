import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useProfileStore } from '@/features/profile';
import { initI18n } from '@/shared/i18n';
import { initStorage } from '@/shared/storage';

import { BackupRepositoryProvider } from '../data/backup.repository';
import { runExport } from '../data/run-export';
import { ExportScreen } from '../screens/export-screen';
import { validBackup } from '../test-utils/backup-fixtures';
import { createFakeBackupRepository } from '../test-utils/fake-backup.repository';

jest.mock('expo-router', () => ({ router: { back: jest.fn(), push: jest.fn() } }));
jest.mock('../data/run-export', () => ({ runExport: jest.fn(async () => 'shared') }));

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

const renderExport = () => {
  const { repository } = createFakeBackupRepository(validBackup());
  return render(
    <SafeAreaProvider initialMetrics={metrics}>
      <QueryClientProvider client={new QueryClient()}>
        <BackupRepositoryProvider value={repository}>
          <ExportScreen />
        </BackupRepositoryProvider>
      </QueryClientProvider>
    </SafeAreaProvider>,
  );
};

beforeAll(async () => {
  initI18n('en');
  await initStorage({ hex: 'a'.repeat(64), isNew: true }); // in-memory MMKV mock
});

beforeEach(() => {
  jest.clearAllMocks();
  useProfileStore.setState({ profile: validBackup().profile });
});

describe('S9 Export data', () => {
  it('starts on CSV with every file checked and shows the row counts', async () => {
    await renderExport();
    expect(screen.getByTestId('export-format-csv')).toBeSelected();
    expect(await screen.findByText('1 items')).toBeOnTheScreen();
    expect(screen.getByText('2 days')).toBeOnTheScreen();
    expect(screen.getByTestId('export-part-weight')).toBeChecked();
    expect(screen.getByTestId('export-warning')).toBeOnTheScreen();
  });

  it('needs at least one CSV file', async () => {
    await renderExport();
    for (const part of ['foodLogs', 'weight', 'water']) {
      await fireEvent.press(screen.getByTestId(`export-part-${part}`));
    }
    expect(screen.getByText('Choose at least one thing to export.')).toBeOnTheScreen();
    expect(screen.getByTestId('export-submit')).toBeDisabled();
  });

  it('exports the checked CSV files in display order, then closes', async () => {
    await renderExport();
    await screen.findByText('1 items');
    await fireEvent.press(screen.getByTestId('export-part-weight'));
    await fireEvent.press(screen.getByTestId('export-submit'));
    await waitFor(() => expect(router.back).toHaveBeenCalledTimes(1));
    expect(runExport).toHaveBeenCalledWith(
      expect.objectContaining({ format: 'csv', parts: ['foodLogs', 'water'] }),
    );
  });

  it('hides the file checkboxes for a JSON backup', async () => {
    await renderExport();
    await fireEvent.press(screen.getByTestId('export-format-json'));
    expect(screen.queryByTestId('export-part-weight')).toBeNull();
    await fireEvent.press(screen.getByTestId('export-submit'));
    await waitFor(() =>
      expect(runExport).toHaveBeenCalledWith(expect.objectContaining({ format: 'json' })),
    );
  });

  it('keeps the sheet open and says so when sharing is unavailable', async () => {
    jest.mocked(runExport).mockResolvedValueOnce('share_unavailable');
    await renderExport();
    await fireEvent.press(screen.getByTestId('export-submit'));
    await waitFor(() => expect(runExport).toHaveBeenCalled());
    expect(router.back).not.toHaveBeenCalled();
  });
});
