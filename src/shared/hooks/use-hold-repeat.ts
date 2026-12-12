import { useEffect, useRef } from 'react';

/**
 * Press-and-hold repeat: `start(tick)` runs `tick` now and again every `intervalMs`
 * until `stop()` or until `tick` returns false. Cleared on unmount (§7.6).
 */
export const useHoldRepeat = (intervalMs: number) => {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stop = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  useEffect(() => stop, []);

  const start = (tick: () => boolean) => {
    stop();
    const run = () => {
      if (tick()) timer.current = setTimeout(run, intervalMs);
    };
    run();
  };

  return { start, stop };
};
