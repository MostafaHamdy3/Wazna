import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Icon } from '@/shared/icons';
import { formatInt } from '@/shared/lib/format';
import { Card, IconBadge, Text } from '@/shared/ui';

interface GlassEstimateCardProps {
  glassMl: number;
  targetMl: number;
  glassCount: number;
}

/** S5-C «الحساب التقديري لهدفك اليومي»: how many glasses of this size the water target needs. */
export const GlassEstimateCard = ({ glassMl, targetMl, glassCount }: GlassEstimateCardProps) => {
  const { t } = useTranslation();
  return (
    <Card tone="water" className="gap-3" testID="glass-estimate">
      <View className="flex-row items-center gap-3">
        <IconBadge icon="glass-water" tone="water" solid size="sm" />
        <Text variant="body" weight="semibold" className="flex-1">
          {t('settings.glass.estimateTitle')}
        </Text>
        <Text variant="body-sm" weight="semibold" className="text-water">
          {t('settings.glass.glassCount', { count: glassCount })}
        </Text>
      </View>
      <Text variant="body-sm">
        {t('settings.glass.estimate', {
          glass: formatInt(glassMl),
          target: formatInt(targetMl),
          count: glassCount,
        })}
      </Text>
      <View className="flex-row flex-wrap gap-2" accessible={false}>
        {Array.from({ length: glassCount }, (_, i) => (
          <Icon key={i} name="glass-water" size={20} color="water" />
        ))}
      </View>
    </Card>
  );
};
