import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router';
import { mediaState } from '../../test/setup';
import TopBar from './TopBar';

const civilSections = [
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/civil" element={<><TopBar side="civil" sections={civilSections} /><h1>Civil page</h1></>} />
        <Route path="/studio" element={<h1>Studio page</h1>} />
      </Routes>
    </MemoryRouter>,
  );
}

it('shows the civil side as unchecked and the name links home', () => {
  renderAt('/civil');
  expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'false');
  expect(screen.getByRole('link', { name: /midhun manoj/i })).toHaveAttribute('href', '/');
});

it('toggling the switch navigates to the studio side', async () => {
  renderAt('/civil');
  await userEvent.click(screen.getByRole('switch'));
  expect(await screen.findByRole('heading', { name: 'Studio page' })).toBeInTheDocument();
});

it('lists section links on wide screens', () => {
  renderAt('/civil');
  expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '#projects');
  expect(screen.queryByRole('button', { name: 'Menu' })).not.toBeInTheDocument();
});

it('collapses sections into a menu on narrow screens', () => {
  mediaState.matches['(max-width: 760px)'] = true;
  renderAt('/civil');
  expect(screen.getByRole('button', { name: 'Menu' })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'Projects' })).not.toBeInTheDocument();
});

it('renders search only when given', () => {
  renderAt('/civil');
  expect(screen.queryByRole('button', { name: 'Search projects' })).not.toBeInTheDocument();
});

it('animates the switch on the current page before navigating', async () => {
  renderAt('/civil');
  await userEvent.click(screen.getByRole('switch'));
  expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
  expect(screen.getByRole('heading', { name: 'Civil page' })).toBeInTheDocument();
  expect(await screen.findByRole('heading', { name: 'Studio page' })).toBeInTheDocument();
});

it('shows the side’s cut-out avatar instead of a monogram', () => {
  renderAt('/civil');
  const home = screen.getByRole('link', { name: /midhun manoj/i });
  expect(home).not.toHaveTextContent('MM');
  const img = home.querySelector('img[data-pose]');
  expect(img).toHaveAttribute('data-pose', 'civil');
  expect(img).toHaveAttribute('alt', '');
});
