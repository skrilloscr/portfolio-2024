import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import App from '../App';

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

const cards = () => within(screen.getByRole('region', { name: 'Projects' })).queryAllByRole('article');

it('shows all five projects', async () => {
  renderAt('/civil');
  await screen.findByRole('heading', { level: 1 });
  expect(cards()).toHaveLength(5);
});

it('filters to fit-out with the tab', async () => {
  renderAt('/civil');
  await screen.findByRole('heading', { level: 1 });
  await userEvent.click(screen.getByRole('tab', { name: 'Fit-out' }));
  expect(cards()).toHaveLength(1);
  expect(cards()[0]).toHaveTextContent('Shell & Core to Premium Nursery');
});

it('shows the delivery stats', async () => {
  renderAt('/civil');
  const stats = await screen.findByRole('list', { name: /delivery record/i });
  expect(stats).toHaveTextContent('17');
  expect(stats).toHaveTextContent('65');
});

it('hides Download CV while there is no civil CV', async () => {
  renderAt('/civil');
  await screen.findByRole('heading', { level: 1 });
  expect(screen.queryByRole('button', { name: /download cv/i })).not.toBeInTheDocument();
});

it('searches projects and shows an empty state with Clear', async () => {
  renderAt('/civil');
  await screen.findByRole('heading', { level: 1 });
  const user = userEvent.setup();
  await user.click(screen.getByRole('button', { name: 'Search projects' }));
  await user.keyboard('cctv');
  expect(cards()).toHaveLength(2);
  await user.clear(screen.getByRole('searchbox'));
  await user.keyboard('zzz');
  expect(cards()).toHaveLength(0);
  expect(screen.getByText(/no projects match “zzz”/i)).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Clear search' }));
  expect(cards()).toHaveLength(5);
});

it('links across to SitePilot AI', async () => {
  renderAt('/civil');
  await screen.findByRole('heading', { level: 1 });
  expect(screen.getAllByRole('link', { name: /sitepilot ai/i })[0]).toHaveAttribute('href', '/studio/sitepilot-ai');
});

it('opens on the headline and builds the nursery job stage by stage', async () => {
  renderAt('/civil');
  expect(await screen.findByRole('heading', { level: 1, name: 'Education spaces, delivered on tight timelines.' })).toBeInTheDocument();
  const build = screen.getByRole('region', { name: 'Shell & Core to Premium Nursery' });
  expect(within(build).getByRole('list', { name: 'Phases' }).children).toHaveLength(4);
});

it('signs off with a drawing title block about Midhun', async () => {
  renderAt('/civil');
  await screen.findByRole('heading', { level: 1 });
  const about = screen.getByRole('region', { name: 'About' });
  const block = within(about).getByRole('list', { name: /title block/i });
  expect(block).toHaveTextContent('Midhun Manoj');
  expect(block).toHaveTextContent('Dubai');
});