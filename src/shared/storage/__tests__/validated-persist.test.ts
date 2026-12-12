import { z } from 'zod';

import { validatedPersist } from '../validated-persist';

const schema = z.object({ theme: z.enum(['light', 'dark']), size: z.number() });
type State = z.infer<typeof schema> & { setTheme: () => void };

const options = validatedPersist<State, typeof schema>({ name: 'test', version: 1, schema });
const current: State = { theme: 'light', size: 1, setTheme: () => {} };

describe('validatedPersist', () => {
  it('saves only the schema keys (never actions)', () => {
    expect(options.partialize?.(current)).toEqual({ theme: 'light', size: 1 });
  });

  it('merges valid persisted data', () => {
    expect(options.merge?.({ theme: 'dark', size: 2 }, current)).toMatchObject({
      theme: 'dark',
      size: 2,
    });
  });

  it.each([undefined, { theme: 'blue', size: 2 }, 'garbage'])(
    'falls back to defaults for %p',
    (persisted) => {
      expect(options.merge?.(persisted, current)).toBe(current);
    },
  );

  it('keeps data saved by an older version by default (no silent drop)', async () => {
    const saved = { theme: 'dark', size: 2 };
    expect(await options.migrate?.(saved, 0)).toEqual(saved);
  });

  it('runs a custom migrate with the old version', async () => {
    const migrating = validatedPersist<State, typeof schema>({
      name: 'test',
      version: 2,
      schema,
      migrate: (persisted, from) => (from < 2 ? { ...(persisted as object), size: 10 } : persisted),
    });
    expect(await migrating.migrate?.({ theme: 'dark' }, 1)).toEqual({ theme: 'dark', size: 10 });
  });
});
