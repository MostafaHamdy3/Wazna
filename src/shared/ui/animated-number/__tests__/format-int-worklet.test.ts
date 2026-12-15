import { formatInt } from '@/shared/lib/format';

import { formatIntWorklet } from '../format-int-worklet';

it.each([0, 7, 999, 999.6, 1000, 2710.4, 12345, 1234567])('matches formatInt for %p', (n) => {
  expect(formatIntWorklet(n)).toBe(formatInt(n));
});
