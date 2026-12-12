import { SQLiteProvider, type SQLiteDatabase } from 'expo-sqlite';
import { useCallback, type ReactNode } from 'react';

import { DATABASE_NAME } from './constants';
import { initDatabase } from './init';

interface DatabaseProviderProps {
  /** SQLCipher key (64-char hex) from the device-bound secret. */
  keyHex: string;
  children: ReactNode;
}

/**
 * Opens the encrypted DB once and renders children only after init succeeds.
 * Init errors are rethrown during render — wrap this in an ErrorBoundary (root → E1).
 */
export const DatabaseProvider = ({ keyHex, children }: DatabaseProviderProps) => {
  // perf: SQLiteProvider lists `onInit` in its effect deps and compares it by reference;
  // a new identity would close and reopen the database (§7.1 rule 2).
  const onInit = useCallback((db: SQLiteDatabase) => initDatabase(db, keyHex), [keyHex]);

  return (
    <SQLiteProvider databaseName={DATABASE_NAME} onInit={onInit}>
      {children}
    </SQLiteProvider>
  );
};
