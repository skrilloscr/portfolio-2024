import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import App from './App';

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe('routes', () => {
  it.each(['/', '/civil', '/studio', '/totally-unknown'])('%s renders a level-1 heading', async (path) => {
    renderAt(path);
    expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('unknown path shows not found', async () => {
    renderAt('/totally-unknown');
    expect(await screen.findByText(/not found/i)).toBeInTheDocument();
  });
});
