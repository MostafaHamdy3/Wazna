import { FlashList } from '@shopify/flash-list';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, View } from 'react-native';

import { Button } from '@/shared/ui';

import { useWeightPanel } from '../../hooks/use-weight-panel';
import { WeightHistoryRow } from './weight-history-row';
import { WeightOverview } from './weight-overview';

/** Extra bottom space so the last row can scroll above the sticky button. */
const BUTTON_CLEARANCE = 80;
/** Start loading the next history page this far (in list heights) from the end. */
const END_REACHED_THRESHOLD = 0.5;

/**
 * T3-A — Weight. One FlashList (§7.3): summary + chart are its header, the paginated history
 * its rows. «سجّل وزنك» stays above the tab bar.
 */
export const WeightPanel = () => {
  const { t } = useTranslation();
  const panel = useWeightPanel();

  return (
    <View className="flex-1">
      <FlashList
        data={panel.rows}
        keyExtractor={(row) => row.date}
        renderItem={({ item }) => (
          <WeightHistoryRow
            row={item}
            goal={panel.goal}
            onPress={() => panel.openEntry(item.date)}
          />
        )}
        ItemSeparatorComponent={RowSeparator}
        ListHeaderComponent={
          <WeightOverview
            status={panel.status}
            summary={panel.summary}
            goal={panel.goal}
            range={panel.range}
            onRangeChange={panel.setRange}
            chartPoints={panel.chartPoints}
            onRetry={panel.retry}
          />
        }
        ListFooterComponent={panel.isLoadingMore ? <ActivityIndicator className="py-4" /> : null}
        onEndReached={panel.loadMore}
        onEndReachedThreshold={END_REACHED_THRESHOLD}
        contentContainerStyle={{
          paddingTop: 16,
          paddingHorizontal: 20,
          paddingBottom: panel.bottomInset + BUTTON_CLEARANCE,
        }}
        testID="weight-list"
      />
      <View className="absolute inset-x-5" style={{ bottom: panel.bottomInset }}>
        <Button
          label={t('progress.weight.logButton')}
          leadingIcon="plus"
          onPress={panel.openLog}
          testID="weight-log-button"
        />
      </View>
    </View>
  );
};

const RowSeparator = () => <View className="h-2" />;
