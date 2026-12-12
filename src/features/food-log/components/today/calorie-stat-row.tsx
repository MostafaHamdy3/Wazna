import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { formatInt } from '@/shared/lib/format';
import { Text } from '@/shared/ui';

interface CalorieStatRowProps {
  label: string;
  kcal: number;
  /** Dot color class, e.g. "bg-primary". */
  dotClassName: string;
  testID?: string;
}

export const CalorieStatRow = ({ label, kcal, dotClassName, testID }: CalorieStatRowProps) => {
  const { t } = useTranslation();
  return (
    <View className="flex-row items-center gap-2 rounded-control bg-surface-2 px-4 py-3">
      <View className={`size-2.5 rounded-chip ${dotClassName}`} />
      <Text variant="body-sm" className="flex-1 text-muted">
        {label}
      </Text>
      <Text variant="body" weight="semibold" testID={testID}>
        {formatInt(kcal)} {t('units.kcal')}
      </Text>
    </View>
  );
};
