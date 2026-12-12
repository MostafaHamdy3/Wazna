import { useState } from 'react';

/** Local state for the kit's segmented control, filter chips and search field. */
export const useFiltersDemo = () => {
  const [segment, setSegment] = useState<'all' | 'favorites' | 'mine'>('all');
  const [chip, setChip] = useState('all');
  const [search, setSearch] = useState('');
  return { segment, setSegment, chip, setChip, search, setSearch };
};
