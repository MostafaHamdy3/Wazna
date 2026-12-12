import { View } from 'react-native';

import { useKpiTiles } from '../hooks/use-kpi-tiles';
import type { ReportKpis } from '../model/build-report';
import { KpiTileCard } from './kpi-tile-card';

interface KpiGridProps {
  kpis: ReportKpis;
}

/** T3-B KPI tiles in two columns. */
export const KpiGrid = ({ kpis }: KpiGridProps) => {
  const rows = useKpiTiles(kpis);

  return (
    <View className="gap-3">
      {rows.map((row) => (
        <View key={row.map((tile) => tile.key).join('-')} className="flex-row gap-3">
          {row.map((tile) => (
            <KpiTileCard key={tile.key} tile={tile} />
          ))}
          {/* Keeps the last tile half-width when the count is odd. */}
          {row.length === 1 ? <View className="flex-1" /> : null}
        </View>
      ))}
    </View>
  );
};
