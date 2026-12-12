import type { SQLiteDatabase } from 'expo-sqlite';

import { DatabaseOpenError } from '../database-open-error';
import type { Migration } from '../migrations';
import { runMigrations } from '../run-migrations';
import { unlockDatabase } from '../unlock';

const KEY = 'a'.repeat(64);

/** Minimal fake: records every statement in order; responses are configurable. */
const fakeDb = (
  opts: { cipher?: string | null; failRead?: boolean; userVersion?: number } = {},
) => {
  const log: string[] = [];
  let userVersion = opts.userVersion ?? 0;
  const db = {
    log,
    execAsync: jest.fn(async (sql: string) => {
      log.push(sql.trim());
      const m = /PRAGMA user_version = (\d+)/.exec(sql);
      if (m) userVersion = Number(m[1]);
    }),
    getFirstAsync: jest.fn(async (sql: string) => {
      log.push(sql.trim());
      if (sql.includes('cipher_version')) {
        return opts.cipher === null ? null : { cipher_version: opts.cipher ?? '4.6.1' };
      }
      if (sql.includes('user_version')) return { user_version: userVersion };
      if (opts.failRead) throw new Error('file is not a database');
      return { n: 0 };
    }),
    withTransactionAsync: jest.fn(async (task: () => Promise<void>) => {
      log.push('BEGIN');
      await task();
      log.push('COMMIT');
    }),
  };
  return db as typeof db & SQLiteDatabase;
};

describe('unlockDatabase', () => {
  it('runs PRAGMA key as the very first statement', async () => {
    const db = fakeDb();
    await unlockDatabase(db, KEY);
    expect(db.log[0]).toBe(`PRAGMA key = "x'${KEY}'";`);
  });

  it.each(['short', 'A'.repeat(64), `${'a'.repeat(63)}'`])(
    'rejects invalid key %s',
    async (key) => {
      const db = fakeDb();
      await expect(unlockDatabase(db, key)).rejects.toMatchObject({ reason: 'invalid_key' });
      expect(db.log).toHaveLength(0); // nothing interpolated into SQL
    },
  );

  it('fails closed when SQLCipher is not linked', async () => {
    await expect(unlockDatabase(fakeDb({ cipher: null }), KEY)).rejects.toMatchObject({
      reason: 'cipher_missing',
    });
  });

  it('reports cannot_decrypt when the key is wrong', async () => {
    const error = await unlockDatabase(fakeDb({ failRead: true }), KEY).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(DatabaseOpenError);
    expect(error).toMatchObject({ reason: 'cannot_decrypt' });
  });
});

describe('runMigrations', () => {
  const list: Migration[] = [
    { version: 2, sql: 'CREATE TABLE b (id);' },
    { version: 1, sql: 'CREATE TABLE a (id);' },
  ];

  it('applies pending migrations in order, each in a transaction', async () => {
    const db = fakeDb();
    await expect(runMigrations(db, list)).resolves.toBe(2);
    const exec = db.log.filter((l) => !l.startsWith('PRAGMA user_version;'));
    expect(exec).toEqual([
      'BEGIN',
      'CREATE TABLE a (id);',
      'PRAGMA user_version = 1;',
      'COMMIT',
      'BEGIN',
      'CREATE TABLE b (id);',
      'PRAGMA user_version = 2;',
      'COMMIT',
    ]);
  });

  it('skips migrations that already ran', async () => {
    const db = fakeDb({ userVersion: 2 });
    await expect(runMigrations(db, list)).resolves.toBe(2);
    expect(db.withTransactionAsync).not.toHaveBeenCalled();
  });
});
