import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import OriginMenu from './OriginMenu';

const items = [
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

function renderMenu() {
  return render(
    <MemoryRouter>
      <OriginMenu label="Menu" items={items} />
    </MemoryRouter>,
  );
}

it('opens to show items and closes with Escape, returning focus', async () => {
  renderMenu();
  const user = userEvent.setup();
  const trigger = screen.getByRole('button', { name: 'Menu' });
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await user.click(trigger);
  expect(trigger).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('link', { name: 'Projects' })).toBeInTheDocument();
  await user.keyboard('{Escape}');
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
  expect(trigger).toHaveFocus();
});

it('closes on outside click', async () => {
  renderMenu();
  const user = userEvent.setup();
  await user.click(screen.getByRole('button', { name: 'Menu' }));
  await user.click(document.body);
  expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
});

it('closes when an item is chosen', async () => {
  renderMenu();
  const user = userEvent.setup();
  await user.click(screen.getByRole('button', { name: 'Menu' }));
  await user.click(screen.getByRole('link', { name: 'Contact' }));
  expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
});
