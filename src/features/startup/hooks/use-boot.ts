import { useEffect, useState } from 'react';

import { logger } from '@/shared/lib/logger';

import { bootApp, type BootState } from '../model/boot-app';

/** Runs the startup sequence once and exposes its state. */
export const useBoot = (): BootState => {
  const [boot, setBoot] = useState<BootState>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    bootApp()
      .then((result) => {
        if (!cancelled && result) setBoot(result);
      })
      .catch((error: unknown) => {
        logger.error('bootstrap failed', (error as Error)?.name);
        if (!cancelled) setBoot({ status: 'failed' });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return boot;
};
