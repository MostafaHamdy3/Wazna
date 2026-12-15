import { render, screen } from '@testing-library/react-native';

import { useProfileStore } from '@/features/profile';
import { initI18n } from '@/shared/i18n';
import { initStorage } from '@/shared/storage';

import { Greeting } from '../components/today/greeting';

const setName = (name?: string) =>
  useProfileStore.getState().setProfile({
    name,
    sex: 'male',
    age: 30,
    heightCm: 175,
    weightKg: 80,
    activity: 'moderate',
    goal: 'maintain',
  });

beforeAll(async () => {
  await initStorage({ hex: 'a'.repeat(64), isNew: true }); // in-memory MMKV mock
  initI18n('en');
});

describe('Greeting avatar', () => {
  it('shows the initial when there is a name', async () => {
    setName('ahmed');
    await render(<Greeting date="2026-12-15" onOpenProfile={jest.fn()} />);
    expect(screen.getByTestId('today-avatar')).toBeTruthy();
    expect(screen.getByText('A')).toBeTruthy();
  });

  it.each([undefined, '   '])('is hidden when the name is %p', async (name) => {
    setName(name);
    await render(<Greeting date="2026-12-15" onOpenProfile={jest.fn()} />);
    expect(screen.queryByTestId('today-avatar')).toBeNull();
  });
});
