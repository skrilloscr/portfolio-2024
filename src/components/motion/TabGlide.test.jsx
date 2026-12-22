import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import TabGlide from './TabGlide';

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'fit-out', label: 'Fit-out' },
  { id: 'mep', label: 'Systems/MEP' },
];

function Harness({ onChange }) {
  const [value, setValue] = useState('all');
  return (
    <TabGlide
      tabs={tabs}
      value={value}
      layoutId="t"
      label="Filter"
      onChange={(v) => {
        onChange(v);
        setValue(v);
      }}
    />
  );
}

it('marks the selected tab', () => {
  render(<Harness onChange={() => {}} />);
  expect(screen.getByRole('tab', { name: 'All' })).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('tab', { name: 'Fit-out' })).toHaveAttribute('aria-selected', 'false');
});

it('ArrowRight selects the next tab, End jumps to the last, Home to the first', async () => {
  const onChange = vi.fn();
  render(<Harness onChange={onChange} />);
  const user = userEvent.setup();
  screen.getByRole('tab', { name: 'All' }).focus();
  await user.keyboard('{ArrowRight}');
  expect(onChange).toHaveBeenLastCalledWith('fit-out');
  expect(screen.getByRole('tab', { name: 'Fit-out' })).toHaveFocus();
  await user.keyboard('{End}');
  expect(onChange).toHaveBeenLastCalledWith('mep');
  await user.keyboard('{Home}');
  expect(onChange).toHaveBeenLastCalledWith('all');
});

it('only the selected tab is in the tab order', () => {
  render(<Harness onChange={() => {}} />);
  expect(screen.getByRole('tab', { name: 'All' })).toHaveAttribute('tabindex', '0');
  expect(screen.getByRole('tab', { name: 'Fit-out' })).toHaveAttribute('tabindex', '-1');
});
