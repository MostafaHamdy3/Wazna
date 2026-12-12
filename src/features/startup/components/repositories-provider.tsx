import { useSQLiteContext } from 'expo-sqlite';
import { useState, type ReactNode } from 'react';

import { createSqliteLogsRepository, LogsRepositoryProvider } from '@/features/food-log';
import { createSqliteFoodsRepository, FoodsRepositoryProvider } from '@/features/foods';
import { createSqliteWaterRepository, WaterRepositoryProvider } from '@/features/water';

/** Creates the SQLite repositories once and provides them (§5.1 D). Tests provide fakes. */
export const RepositoriesProvider = ({ children }: { children: ReactNode }) => {
  const db = useSQLiteContext();
  // Lazy init: one instance each for the DB's lifetime.
  const [repositories] = useState(() => ({
    foods: createSqliteFoodsRepository(db),
    logs: createSqliteLogsRepository(db),
    water: createSqliteWaterRepository(db),
  }));

  return (
    <FoodsRepositoryProvider value={repositories.foods}>
      <LogsRepositoryProvider value={repositories.logs}>
        <WaterRepositoryProvider value={repositories.water}>{children}</WaterRepositoryProvider>
      </LogsRepositoryProvider>
    </FoodsRepositoryProvider>
  );
};
