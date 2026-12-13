import { File, FileMode } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

import { exportDirectory } from '@/shared/lib/export-files';
import { logger } from '@/shared/lib/logger';

/** A file being written in pieces, so a big export never sits in memory as one string. */
export interface ExportFile {
  append: (text: string) => Promise<void>;
  /** Closes the handle. Call once writing is done, before sharing. */
  finish: () => void;
  /** Opens the system share sheet; resolves when it closes. */
  share: (dialogTitle: string) => Promise<void>;
  /** Removes the file (after sharing, or when writing failed). Never throws. */
  remove: () => void;
}

const MIME: Record<'csv' | 'json', { mimeType: string; UTI: string }> = {
  csv: { mimeType: 'text/csv', UTI: 'public.comma-separated-values-text' },
  json: { mimeType: 'application/json', UTI: 'public.json' },
};

const encoder = new TextEncoder();

/** Creates (or truncates) `name` in the app cache exports folder (§9.12). */
export const createExportFile = (name: string, kind: 'csv' | 'json'): ExportFile => {
  const file = new File(exportDirectory(), name);
  if (file.exists) file.delete();
  file.create();
  const handle = file.open(FileMode.WriteOnly);
  let open = true;

  const close = () => {
    if (!open) return;
    open = false;
    handle.close();
  };

  return {
    append: (text) => handle.writeBytes(encoder.encode(text)),
    finish: close,
    share: (dialogTitle) => Sharing.shareAsync(file.uri, { ...MIME[kind], dialogTitle }),
    remove: () => {
      try {
        close();
        if (file.exists) file.delete();
      } catch (error) {
        logger.warn('export file cleanup failed', (error as Error)?.name);
      }
    },
  };
};

export const isSharingAvailable = (): Promise<boolean> => Sharing.isAvailableAsync();
