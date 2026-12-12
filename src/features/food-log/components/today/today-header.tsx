import type { DateKey } from '@/shared/lib/date';
import { Card } from '@/shared/ui';

import { Greeting } from './greeting';
import { WeekStrip } from './week-strip';

interface TodayHeaderProps {
  date: DateKey;
  today: DateKey;
  onSelectDate: (date: DateKey) => void;
  onOpenProfile: () => void;
}

export const TodayHeader = ({ date, today, onSelectDate, onOpenProfile }: TodayHeaderProps) => {
  return (
    <Card className="gap-5">
      <Greeting date={date} onOpenProfile={onOpenProfile} />
      <WeekStrip date={date} today={today} onSelect={onSelectDate} />
    </Card>
  );
};
