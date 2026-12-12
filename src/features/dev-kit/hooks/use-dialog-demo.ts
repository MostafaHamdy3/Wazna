import { useState } from 'react';

/** Open/close state for the confirm-dialog demo. */
export const useDialogDemo = () => {
  const [visible, setVisible] = useState(false);
  return { visible, open: () => setVisible(true), close: () => setVisible(false) };
};
