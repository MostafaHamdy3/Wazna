import { I18nManager } from 'react-native';

import { Text } from '@/shared/ui';

import { useDbStatus } from '../data/db-status.query';

export const DbStatus = () => {
  const { data, error } = useDbStatus();
  return (
    <Text variant="caption" className={error ? 'text-danger' : 'text-muted'}>
      SQLCipher: {data?.cipher ?? '…'} · schema v{data?.schema ?? '…'} · isRTL:{' '}
      {String(I18nManager.isRTL)}
    </Text>
  );
};
