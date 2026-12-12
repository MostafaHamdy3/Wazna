import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { ScreenScaffold, SheetHeader, Text } from '@/shared/ui';

interface SettingsSheetLayoutProps {
  title: string;
  description: string;
  onClose: () => void;
  children: ReactNode;
  testID: string;
}

/** Shared frame of the S5 option sheets: header, description, options (applied on tap). */
export const SettingsSheetLayout = ({
  title,
  description,
  onClose,
  children,
  testID,
}: SettingsSheetLayoutProps) => {
  const { t } = useTranslation();
  return (
    <ScreenScaffold
      variant="sheet"
      testID={testID}
      header={
        <SheetHeader
          title={title}
          closeLabel={t('common.close')}
          onClose={onClose}
          testID={`${testID}-header`}
        />
      }>
      <Text variant="body-sm" className="text-muted">
        {description}
      </Text>
      {children}
    </ScreenScaffold>
  );
};
