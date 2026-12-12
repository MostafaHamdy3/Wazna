import { Text } from '../text';

/** Muted unit after the big number («سنة», «كجم»). */
export const UnitLabel = ({ unit }: { unit?: string }) => {
  return unit ? (
    <Text variant="body" className="text-muted">
      {unit}
    </Text>
  ) : null;
};
