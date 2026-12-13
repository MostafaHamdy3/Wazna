import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { showToast } from '@/shared/toast';

import { pickBackupFile } from '../data/pick-backup-file';
import type { Backup } from '../model/backup.schema';
import type { RestoreError } from '../model/parse-backup';
import { summarizeBackup, type BackupSummary } from '../model/summarize-backup';
import { useRestoreBackup } from './use-restore-backup';

type PickState =
  | { status: 'idle' }
  | { status: 'picking' }
  | { status: 'ready'; backup: Backup; summary: BackupSummary }
  | { status: 'error'; error: RestoreError };

/**
 * Restore sheet: pick a JSON backup → see what's in it → confirm → full replace → close + toast.
 * Nothing is written until the user confirms.
 */
export const useRestoreSheet = () => {
  const { t } = useTranslation();
  const restore = useRestoreBackup();
  const [state, setState] = useState<PickState>({ status: 'idle' });
  const [confirming, setConfirming] = useState(false);

  const pick = async () => {
    const previous = state;
    setState({ status: 'picking' });
    const result = await pickBackupFile();
    if (result === null) setState(previous);
    else if (result.ok)
      setState({ status: 'ready', backup: result.data, summary: summarizeBackup(result.data) });
    else setState({ status: 'error', error: result.error });
  };

  const confirm = () => {
    if (state.status !== 'ready') return;
    restore.mutate(state.backup, {
      onSuccess: () => {
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setConfirming(false);
        router.back();
        showToast({ message: t('settings.restore.done') });
      },
      onError: () => {
        setConfirming(false);
        showToast({ message: t('settings.restore.errors.failed'), tone: 'danger' });
      },
    });
  };

  return {
    summary: state.status === 'ready' ? state.summary : null,
    error: state.status === 'error' ? state.error : null,
    isPicking: state.status === 'picking',
    isRestoring: restore.isPending,
    confirming,
    pick: () => void pick(),
    ask: () => setConfirming(true),
    cancel: () => setConfirming(false),
    confirm,
    close: () => router.back(),
  };
};
