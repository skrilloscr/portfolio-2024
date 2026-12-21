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

const inRegion = (name) => {
  const region = screen.queryByRole('region', { name });
  return region ? within(region).queryAllByRole('article') : [];
};
const allCards = () => [...inRegion('Recent work'), ...inRegion('Earlier builds')];

it('features SitePilot AI first, then the recent work and earlier builds', async () => {
  renderAt('/studio');
  await screen.findByRole('heading', { level: 1 });
  const recent = inRegion('Recent work');
  expect(recent).toHaveLength(5);
  expect(recent[0]).toHaveTextContent('SitePilot AI');
  expect(inRegion('Earlier builds')).toHaveLength(6);
});

it('search narrows across both groups, and Clear restores everything', async () => {
  renderAt('/studio');
  await screen.findByRole('heading', { level: 1 });
  const user = userEvent.setup();
  await user.click(screen.getByRole('button', { name: 'Search projects' }));
  await user.keyboard('netflix');
  expect(allCards()).toHaveLength(1);
  expect(allCards()[0]).toHaveTextContent('Netflix Clone');
  await user.clear(screen.getByRole('searchbox'));
  await user.keyboard('zzz');
  expect(allCards()).toHaveLength(0);
  expect(screen.getByText(/no projects match “zzz”/i)).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Clear search' }));
  expect(allCards()).toHaveLength(11);
});

it('filters by kind with the tabs', async () => {
  renderAt('/studio');
  await screen.findByRole('heading', { level: 1 });
  await userEvent.click(screen.getByRole('tab', { name: 'Games' }));
  expect(allCards().map((c) => c.querySelector('h3').textContent)).toEqual(['Dino Game', 'Space Quiz Mania']);
});

it('earlier builds link straight out', async () => {
  renderAt('/studio');
  await screen.findByRole('heading', { level: 1 });
  const dino = inRegion('Earlier builds').find((c) => c.textContent.includes('Dino Game'));
  expect(within(dino).getByRole('link', { name: /live/i })).toHaveAttribute('href', 'https://dino-run-react-app.netlify.app/');
});

it('stays neutral: no hiring or pricing language', async () => {
  renderAt('/studio');
  await screen.findByRole('heading', { level: 1 });
  expect(document.body.textContent).not.toMatch(/hire me|pricing|per hour|rates/i);
});

it('offers the CV download', async () => {
  renderAt('/studio');
  await screen.findByRole('heading', { level: 1 });
  expect(screen.getByRole('button', { name: /download cv/i })).toBeInTheDocument();
});

it('boots like a terminal and launches the flagship out of a browser window', async () => {
  renderAt('/studio');
  expect(await screen.findByRole('heading', { level: 1, name: 'Ideas, shipped as software.' })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: /terminal/i })).toBeInTheDocument();
  const flagship = screen.getByRole('region', { name: 'SitePilot AI' });
  expect(within(flagship).getByRole('link', { name: /open the case study/i })).toHaveAttribute('href', '/studio/sitepilot-ai');
});

it('runs what I build as a pipeline and keeps the stack readable', async () => {
  renderAt('/studio');
  await screen.findByRole('heading', { level: 1 });
  const build = screen.getByRole('region', { name: 'What I build' });
  expect(within(build).getAllByRole('listitem')).toHaveLength(4);
  const stack = screen.getByRole('region', { name: 'Stack' });
  expect(within(stack).getByText('Frontend')).toBeInTheDocument();
  expect(stack).toHaveTextContent('NestJS');
});

it('shows ideas as branches', async () => {
  renderAt('/studio');
  await screen.findByRole('heading', { level: 1 });
  const ideasRegion = screen.getByRole('region', { name: 'Ideas in progress' });
  expect(ideasRegion).toHaveTextContent('feature/site-diary-on-the-phone');
});