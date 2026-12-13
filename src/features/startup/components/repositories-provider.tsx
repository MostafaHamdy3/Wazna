import { useSQLiteContext } from 'expo-sqlite';
import { useState, type ReactNode } from 'react';

import { BackupRepositoryProvider, createSqliteBackupRepository } from '@/features/data-export';
import { createSqliteLogsRepository, LogsRepositoryProvider } from '@/features/food-log';
import { createAppFoodSearchService, FoodSearchServiceProvider } from '@/features/food-search';
import { createSqliteFoodsRepository, FoodsRepositoryProvider } from '@/features/foods';
import { createSqliteReportsRepository, ReportsRepositoryProvider } from '@/features/reports';
import { createSqliteWaterRepository, WaterRepositoryProvider } from '@/features/water';
import { createSqliteWeightRepository, WeightRepositoryProvider } from '@/features/weight';

/** Creates the SQLite repositories once and provides them (§5.1 D). Tests provide fakes. */
export const RepositoriesProvider = ({ children }: { children: ReactNode }) => {
  const db = useSQLiteContext();
  // Lazy init: one instance each for the DB's lifetime.
  const [repositories] = useState(() => ({
    foods: createSqliteFoodsRepository(db),
    logs: createSqliteLogsRepository(db),
    water: createSqliteWaterRepository(db),
    weight: createSqliteWeightRepository(db),
    reports: createSqliteReportsRepository(db),
    foodSearch: createAppFoodSearchService(db),
    backup: createSqliteBackupRepository(db),
  }));

  return (
    <FoodsRepositoryProvider value={repositories.foods}>
      <LogsRepositoryProvider value={repositories.logs}>
        <WaterRepositoryProvider value={repositories.water}>
          <WeightRepositoryProvider value={repositories.weight}>
            <ReportsRepositoryProvider value={repositories.reports}>
              <FoodSearchServiceProvider value={repositories.foodSearch}>
                <BackupRepositoryProvider value={repositories.backup}>
                  {children}
                </BackupRepositoryProvider>
              </FoodSearchServiceProvider>
            </ReportsRepositoryProvider>
          </WeightRepositoryProvider>
        </WaterRepositoryProvider>
      </LogsRepositoryProvider>
    </FoodsRepositoryProvider>
  );
};
