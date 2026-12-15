import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { GestureHandlerRootView, State } from 'react-native-gesture-handler';
import { fireGestureHandler, getByGestureTestId } from 'react-native-gesture-handler/jest-utils';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ToastHost } from '../toast-host';
import { showToast, useToastStore } from '../toast.store';

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

const onUndo = jest.fn();

const renderToast = async () => {
  await render(
    <GestureHandlerRootView>
      <SafeAreaProvider initialMetrics={metrics}>
        <ToastHost />
      </SafeAreaProvider>
    </GestureHandlerRootView>,
  );
  await act(async () =>
    showToast({ message: 'Added', action: { label: 'Undo', onPress: onUndo } }),
  );
};

const swipe = (translationY: number, velocityY: number, endState: State = State.END) =>
  act(async () =>
    fireGestureHandler(getByGestureTestId('toast-swipe'), [
      { state: State.BEGAN, translationY: 0, velocityY: 0 },
      { state: State.ACTIVE, translationY, velocityY },
      { state: endState, translationY, velocityY },
    ]),
  );

beforeEach(() => {
  onUndo.mockClear();
  useToastStore.setState({ current: null });
});

describe('ToastHost position', () => {
  it('lifts the toast by its bottom offset', async () => {
    await renderToast();
    expect(screen.getByTestId('toast-container')).toHaveStyle({ marginBottom: 0 });
    await act(async () => showToast({ message: 'Saved', bottomOffset: 60 }));
    expect(screen.getByTestId('toast-container')).toHaveStyle({ marginBottom: 60 });
  });
});

describe('ToastHost swipe to dismiss', () => {
  it('hides after a long enough drag down, without running the action', async () => {
    await renderToast();
    await swipe(60, 0);
    expect(screen.queryByTestId('toast')).toBeNull();
    expect(onUndo).not.toHaveBeenCalled();
  });

  it('hides after a short fast flick', async () => {
    await renderToast();
    await swipe(15, 900);
    expect(screen.queryByTestId('toast')).toBeNull();
  });

  it.each([
    ['a short slow drag', 15, 100, State.END],
    ['an upward drag', -60, -900, State.END],
    ['a cancelled drag', 60, 900, State.CANCELLED],
  ])('stays after %s', async (_name, translationY, velocityY, endState) => {
    await renderToast();
    await swipe(translationY, velocityY, endState);
    expect(screen.getByTestId('toast')).toBeTruthy();
  });

  it('still runs the action on tap', async () => {
    await renderToast();
    await fireEvent.press(screen.getByText('Undo'));
    expect(onUndo).toHaveBeenCalledTimes(1);
    expect(screen.queryByTestId('toast')).toBeNull();
  });
});
