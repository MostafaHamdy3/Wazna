import { useQuery } from '@tanstack/react-query';
import { useSQLiteContext, type SQLiteDatabase } from 'expo-sqlite';

export interface DbStatus {
  cipher: string;
  schema: number;
}

export const dbStatusKey = ['dev', 'db-status'] as const;

const fetchDbStatus = async (db: SQLiteDatabase): Promise<DbStatus> => {
  const cipher = await db.getFirstAsync<{ cipher_version: string }>('PRAGMA cipher_version;');
  const schema = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version;');
  return { cipher: cipher?.cipher_version ?? '—', schema: schema?.user_version ?? 0 };
};

/** Dev check: SQLCipher is linked and migrations ran. */
export const useDbStatus = () => {
  const db = useSQLiteContext();
  return useQuery({ queryKey: dbStatusKey, staleTime: Infinity, queryFn: () => fetchDbStatus(db) });
};
