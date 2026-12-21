import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import App from '../App';

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

it('renders a recent project with features and no GitHub link when private', async () => {
  renderAt('/studio/sitepilot-ai');
  expect(await screen.findByRole('heading', { level: 1, name: 'SitePilot AI' })).toBeInTheDocument();
  const main = within(screen.getByRole('main'));
  expect(main.queryByRole('link', { name: /github/i })).not.toBeInTheDocument();
  expect(main.getByRole('heading', { name: 'Key features' })).toBeInTheDocument();
  expect(main.getByRole('link', { name: /next project/i })).toHaveAttribute('href', '/studio/business-services-3d-site');
});

it('shows public links when they exist', async () => {
  renderAt('/studio/artifitia');
  await screen.findByRole('heading', { level: 1 });
  const main = within(screen.getByRole('main'));
  expect(main.getByRole('link', { name: /github/i })).toHaveAttribute('href', 'https://github.com/skrilloscr/artifitia');
  expect(main.getByRole('link', { name: /live site/i })).toHaveAttribute('href', 'https://artifitia-fawn.vercel.app');
});

it.each(['/studio/dino-game', '/studio/nope'])('%s is not a detail page', async (path) => {
  renderAt(path);
  expect(await screen.findByText(/project not found/i)).toBeInTheDocument();
});
