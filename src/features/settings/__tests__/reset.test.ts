import { DATABASE_NAME } from '@/shared/db/constants';
import { reloadApp } from '@/shared/lib/reload-app';
import { getStorage, initStorage, loadOrCreateSecret } from '@/shared/storage';

import { resetAllData } from '../model/reset';

/** One fake "phone": what is on disk and in the secure store. */
const mockFiles = new Set<string>();
const mockSecureStore = new Map<string, string>();
const mockDeleteDatabase = jest.fn();

jest.mock('expo-sqlite', () => ({
  defaultDatabaseDirectory: '/data/SQLite',
  deleteDatabaseAsync: (name: string) => mockDeleteDatabase(name),
}));

jest.mock('expo-file-system', () => {
  const join = (parts: string[]) => parts.join('/');
  class FakeFile {
    uri: string;
    constructor(...parts: string[]) {
      this.uri = join(parts);
    }
    get exists() {
      return mockFiles.has(this.uri);
    }
    delete() {
      mockFiles.delete(this.uri);
    }
  }
  class FakeDirectory {
    uri: string;
    constructor(...parts: string[]) {
      this.uri = join(parts);
    }
    private children() {
      return [...mockFiles].filter((f) => f.startsWith(`${this.uri}/`));
    }
    get exists() {
      return this.children().length > 0;
    }
    delete() {
      this.children().forEach((f) => mockFiles.delete(f));
    }
  }
  return { File: FakeFile, Directory: FakeDirectory, Paths: { cache: 'file:///cache' } };
});

jest.mock('expo-secure-store', () => ({
  getItemAsync: async (key: string) => mockSecureStore.get(key) ?? null,
  setItemAsync: async (key: string, value: string) => void mockSecureStore.set(key, value),
  deleteItemAsync: async (key: string) => void mockSecureStore.delete(key),
}));

jest.mock('expo-crypto', () => {
  let calls = 0;
  return {
    CryptoDigestAlgorithm: { SHA256: 'sha256' },
    // Different bytes on every call, like the real one.
    getRandomBytesAsync: async (size: number) => new Uint8Array(size).fill(++calls),
    digestStringAsync: async (_algorithm: string, text: string) => text,
  };
});

jest.mock('@/shared/lib/reload-app', () => ({ reloadApp: jest.fn(async () => {}) }));

const DB_FILES = ['', '-wal', '-shm'].map((s) => `file:///data/SQLite/${DATABASE_NAME}${s}`);

const fillPhone = async () => {
  const secret = await loadOrCreateSecret();
  await initStorage(secret);
  getStorage().set('wazna.profile', '{"weightKg":80}');
  getStorage().set('wazna.settings', '{"onboardingDone":true}');
  [...DB_FILES, 'file:///cache/exports/weight.csv'].forEach((f) => mockFiles.add(f));
  return secret;
};

beforeEach(() => {
  jest.clearAllMocks();
  mockFiles.clear();
  mockSecureStore.clear();
  mockDeleteDatabase.mockImplementation(async () => DB_FILES.forEach((f) => mockFiles.delete(f)));
});

describe('resetAllData (§9.1)', () => {
  it('leaves nothing behind, then restarts with a fresh key', async () => {
    const before = await fillPhone();
    await resetAllData();

    expect([...mockFiles]).toEqual([]);
    expect(getStorage().getString('wazna.profile')).toBeUndefined();
    expect(getStorage().getString('wazna.settings')).toBeUndefined();
    expect(mockSecureStore.size).toBe(0);
    expect(reloadApp).toHaveBeenCalledTimes(1);

    const after = await loadOrCreateSecret();
    expect(after.isNew).toBe(true);
    expect(after.hex).not.toBe(before.hex);
  });

  it('still deletes the database files when the open connection blocks the normal delete', async () => {
    mockDeleteDatabase.mockRejectedValue(new Error('database is open'));
    await fillPhone();
    await resetAllData();
    expect([...mockFiles]).toEqual([]);
  });
});
