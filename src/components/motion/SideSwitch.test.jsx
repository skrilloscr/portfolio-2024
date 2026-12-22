import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SideSwitch from './SideSwitch';

it('reflects the side in aria-checked', () => {
  const { rerender } = render(<SideSwitch side="civil" onToggle={() => {}} />);
  expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'false');
  rerender(<SideSwitch side="studio" onToggle={() => {}} />);
  expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
});

it('Space and click toggle', async () => {
  const onToggle = vi.fn();
  render(<SideSwitch side="civil" onToggle={onToggle} />);
  const user = userEvent.setup();
  screen.getByRole('switch').focus();
  await user.keyboard(' ');
  await user.click(screen.getByRole('switch'));
  expect(onToggle).toHaveBeenCalledTimes(2);
});

it('has an accessible name', () => {
  render(<SideSwitch side="civil" onToggle={() => {}} />);
  expect(screen.getByRole('switch', { name: /studio/i })).toBeInTheDocument();
});
