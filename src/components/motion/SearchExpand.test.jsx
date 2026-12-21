import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import SearchExpand from './SearchExpand';

function Harness() {
  const [q, setQ] = useState('');
  return (
    <>
      <input aria-label="other" />
      <SearchExpand value={q} onChange={setQ} />
      <output data-testid="q">{q}</output>
    </>
  );
}

it('clicking the icon reveals a focused search box', async () => {
  render(<Harness />);
  await userEvent.click(screen.getByRole('button', { name: 'Search projects' }));
  expect(screen.getByRole('searchbox')).toHaveFocus();
});

it('Escape clears and collapses', async () => {
  render(<Harness />);
  const user = userEvent.setup();
  await user.click(screen.getByRole('button', { name: 'Search projects' }));
  await user.keyboard('react');
  expect(screen.getByTestId('q')).toHaveTextContent('react');
  await user.keyboard('{Escape}');
  expect(screen.getByTestId('q')).toHaveTextContent('');
  expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
});

it('"/" opens it from the page', () => {
  render(<Harness />);
  fireEvent.keyDown(document.body, { key: '/' });
  expect(screen.getByRole('searchbox')).toHaveFocus();
});

it('"/" inside another input does nothing', () => {
  render(<Harness />);
  const other = screen.getByLabelText('other');
  other.focus();
  fireEvent.keyDown(other, { key: '/' });
  expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
});

it('stays open while it has a value', async () => {
  render(<Harness />);
  const user = userEvent.setup();
  await user.click(screen.getByRole('button', { name: 'Search projects' }));
  await user.keyboard('dino');
  screen.getByRole('searchbox').blur();
  expect(screen.getByRole('searchbox')).toBeInTheDocument();
});
