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

it('renders a case study with its facts and next link', async () => {
  renderAt('/civil/premium-nursery-fit-out');
  expect(await screen.findByRole('heading', { level: 1, name: 'Shell & Core to Premium Nursery' })).toBeInTheDocument();
  expect(screen.getByText('65 days')).toBeInTheDocument();
  expect(screen.getByText('Premium nursery, Dubai')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /next project/i })).toHaveAttribute('href', '/civil/school-cctv-control-room');
  expect(document.title).toMatch(/^Shell & Core to Premium Nursery/);
});

it('wraps next from the last project to the first', async () => {
  renderAt('/civil/campus-upgrades-padel-lighting');
  await screen.findByRole('heading', { level: 1 });
  expect(screen.getByRole('link', { name: /next project/i })).toHaveAttribute('href', '/civil/school-canteen-labs-renovation');
});

it('shows not found for an unknown slug', async () => {
  renderAt('/civil/nope');
  expect(await screen.findByText(/project not found/i)).toBeInTheDocument();
  const main = within(screen.getByRole('main'));
  expect(main.getByRole('link', { name: /all civil projects/i })).toHaveAttribute('href', '/civil');
  expect(main.getByRole('link', { name: /software studio/i })).toHaveAttribute('href', '/studio');
});
