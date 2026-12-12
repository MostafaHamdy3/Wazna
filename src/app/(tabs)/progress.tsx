// T3 — the weight and reports panels are composed here so neither feature imports the other (§4.2).
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ReportsPanel } from '@/features/reports';
import { WeightPanel } from '@/features/weight';
import { SegmentedControl } from '@/shared/ui';

type ProgressTab = 'weight' | 'reports';

const ProgressRoute = () => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<ProgressTab>('weight');

  return (
    <View className="flex-1 bg-background" style={{ paddingTop: insets.top + 12 }}>
      <View className="px-5">
        <SegmentedControl<ProgressTab>
          accessibilityLabel={t('progress.tabsLabel')}
          value={tab}
          onChange={setTab}
          options={[
            { value: 'weight', label: t('progress.tabs.weight'), testID: 'progress-weight' },
            { value: 'reports', label: t('progress.tabs.reports'), testID: 'progress-reports' },
          ]}
          testID="progress-tabs"
        />
      </View>
      {tab === 'weight' ? <WeightPanel /> : <ReportsPanel />}
    </View>
  );
};

export default ProgressRoute;
