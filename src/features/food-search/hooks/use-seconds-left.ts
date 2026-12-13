import { useEffect, useEffectEvent, useState } from 'react';

const TICK_MS = 1000;

/** Whole seconds until `until`, ticking once a second; calls `onDone` once when it reaches 0. */
export const useSecondsLeft = (until: number, onDone: () => void) => {
  const [now, setNow] = useState(() => Date.now());
  const done = useEffectEvent(onDone);

  useEffect(() => {
    const timer = setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= until) {
        clearInterval(timer);
        done();
      }
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [until]);

  return Math.max(0, Math.ceil((until - now) / TICK_MS));
};
