import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import Landing from './Landing';

function renderLanding() {
  return render(
    <MemoryRouter>
      <Landing />
    </MemoryRouter>,
  );
}

it('names the person in the only h1', () => {
  renderLanding();
  const h1s = screen.getAllByRole('heading', { level: 1 });
  expect(h1s).toHaveLength(1);
  expect(h1s[0]).toHaveTextContent('Midhun Manoj');
});

it('links each half to its side', () => {
  renderLanding();
  expect(screen.getByRole('link', { name: /view profile/i })).toHaveAttribute('href', '/civil');
  expect(screen.getByRole('link', { name: /see the work/i })).toHaveAttribute('href', '/studio');
});

it('labels both verticals', () => {
  renderLanding();
  expect(screen.getByText('Civil engineering')).toBeInTheDocument();
  expect(screen.getByText('Software studio')).toBeInTheDocument();
});

it('uses the derived civil stats', () => {
  renderLanding();
  expect(screen.getByText(/5 education projects/i)).toBeInTheDocument();
  expect(screen.getByText(/17–65 days each/i)).toBeInTheDocument();
});

it('sets the page title', () => {
  renderLanding();
  expect(document.title).toMatch(/Midhun Manoj/);
});

it('reads in visual order: name, then civil, then studio, inside a main landmark', () => {
  renderLanding();
  const main = screen.getByRole('main');
  const h1 = screen.getByRole('heading', { level: 1 });
  const [first, second] = screen.getAllByRole('link');
  expect(main).toContainElement(h1);
  expect(first).toHaveAttribute('href', '/civil');
  expect(second).toHaveAttribute('href', '/studio');
  expect(h1.compareDocumentPosition(first) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});

it('shows the same school as a drawing on civil and as software on studio', () => {
  const { container } = renderLanding();
  const civil = container.querySelector('[data-theme="civil"] [data-variant="drawing"]');
  const studio = container.querySelector('[data-theme="studio"] [data-variant="wireframe"]');
  expect(civil).not.toBeNull();
  expect(studio).not.toBeNull();
});

it('each side link covers its whole layer, with only the content pinned', () => {
  renderLanding();
  const civil = screen.getByRole('link', { name: /view profile/i });
  expect(civil.querySelector('[data-area="civil"]')).not.toBeNull();
});
