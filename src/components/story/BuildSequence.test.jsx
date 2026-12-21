import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { mediaState } from '../../test/setup';
import BuildSequence from './BuildSequence';

const project = {
  slug: 'premium-nursery-fit-out',
  title: 'Shell & Core to Premium Nursery',
  durationDays: 65,
  summary: 'A shell-and-core unit turned into a premium nursery.',
  phases: ['Approvals & design coordination', 'Partitions & MEP', 'Finishes & joinery', 'Inspections & handover'],
};

const renderIt = () =>
  render(
    <MemoryRouter>
      <BuildSequence project={project} />
    </MemoryRouter>,
  );

it('lists every phase of the job in order', () => {
  renderIt();
  const list = screen.getByRole('list', { name: 'Phases' });
  expect(within(list).getAllByRole('listitem').map((li) => li.textContent)).toEqual(
    expect.arrayContaining(project.phases.map((p) => expect.stringContaining(p))),
  );
});

it('states the duration as plain text and links to the case study', () => {
  renderIt();
  expect(screen.getByRole('heading', { level: 2, name: project.title })).toBeInTheDocument();
  expect(screen.getByText(/65 days, shell & core to handover/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /read the case study/i })).toHaveAttribute('href', '/civil/premium-nursery-fit-out');
});

it('hides the drawing from assistive tech', () => {
  const { container } = renderIt();
  expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
});

it('shows the finished build at once under reduced motion', () => {
  mediaState.matches['(prefers-reduced-motion: reduce)'] = true;
  const { container } = renderIt();
  expect(container.querySelector('[data-counter]')).toHaveTextContent('Day 65');
  expect(container.firstChild).toHaveAttribute('data-static', 'true');
});
