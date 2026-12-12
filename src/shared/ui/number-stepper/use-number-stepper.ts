import { useRef, useState } from 'react';
import type { AccessibilityActionEvent } from 'react-native';

import { useHoldRepeat } from '@/shared/hooks/use-hold-repeat';
import { snap } from '@/shared/lib/math';
import { keepNumeric, parseNumberInput } from '@/shared/lib/numeric-input';

const HOLD_INTERVAL_MS = 70;

type Direction = 1 | -1;

interface Options {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
}

/**
 * NumberStepper behavior: tap ± to step, hold to repeat, or tap the number to type it.
 * Typed values are clamped to [min, max] and snapped to `step`.
 */
export const useNumberStepper = ({ value, onChange, min, max, step }: Options) => {
  const allowDecimal = !Number.isInteger(step);
  // The value while a hold repeats: props lag behind the fast ticks.
  const current = useRef(value);
  const repeat = useHoldRepeat(HOLD_INTERVAL_MS);
  // null = showing the number; a string = the user is typing.
  const [draft, setDraft] = useState<string | null>(null);

  const bump = (dir: Direction) => {
    const next = snap(current.current + dir * step, step, min, max);
    if (next === current.current) return false;
    current.current = next;
    onChange(next);
    return true;
  };

  const press = (dir: Direction) => {
    current.current = value;
    bump(dir);
  };

  // Long press already waited `delayLongPress`; repeat until release or a limit.
  const hold = (dir: Direction) => {
    current.current = value;
    repeat.start(() => bump(dir));
  };

  const startEditing = () => setDraft(String(value));
  const editDraft = (text: string) => setDraft(keepNumeric(text, allowDecimal));

  const commit = () => {
    if (draft === null) return;
    const parsed = parseNumberInput(draft);
    setDraft(null);
    if (parsed === null) return; // invalid/empty → keep the old value
    const next = snap(parsed, step, min, max);
    if (next !== value) onChange(next);
  };

  const onAccessibilityAction = (e: AccessibilityActionEvent) => {
    const action = e.nativeEvent.actionName;
    if (action === 'activate') startEditing();
    else press(action === 'increment' ? 1 : -1);
  };

  return {
    draft,
    allowDecimal,
    canDecrement: value > min,
    canIncrement: value < max,
    decrement: { onPress: () => press(-1), onHoldStart: () => hold(-1), onHoldEnd: repeat.stop },
    increment: { onPress: () => press(1), onHoldStart: () => hold(1), onHoldEnd: repeat.stop },
    startEditing,
    editDraft,
    commit,
    onAccessibilityAction,
  };
};
