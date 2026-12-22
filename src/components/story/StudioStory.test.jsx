import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { mediaState } from '../../test/setup';
import DeviceScroll from './DeviceScroll';
import Terminal from './Terminal';
import Pipeline from './Pipeline';

const project = { slug: 'sitepilot-ai', title: 'SitePilot AI', summary: 'A project-management platform.' };

it('device scroll names the product, links to it and labels the preview as sample data', () => {
  render(
    <MemoryRouter>
      <DeviceScroll project={project} />
    </MemoryRouter>,
  );
  expect(screen.getByRole('heading', { level: 2, name: 'SitePilot AI' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /open the case study/i })).toHaveAttribute('href', '/studio/sitepilot-ai');
  const preview = screen.getByRole('img', { name: /interface preview/i });
  expect(within(preview).getByText(/sample data/i)).toBeInTheDocument();
});

it('device scroll sits flat under reduced motion', () => {
  mediaState.matches['(prefers-reduced-motion: reduce)'] = true;
  const { container } = render(
    <MemoryRouter>
      <DeviceScroll project={project} />
    </MemoryRouter>,
  );
  expect(container.querySelector('[data-device]').style.transform).toBe('');
});

it('terminal is one labelled image and ends on its last line', () => {
  const lines = [
    { cmd: 'studio new idea', out: 'scoped' },
    { cmd: 'git push', out: 'live' },
  ];
  mediaState.matches['(prefers-reduced-motion: reduce)'] = true;
  render(<Terminal lines={lines} label="A new idea being built and shipped" />);
  const term = screen.getByRole('img', { name: 'A new idea being built and shipped' });
  expect(term).toHaveTextContent('git push');
  expect(term).toHaveTextContent('live');
});

it('pipeline keeps every capability readable as a list', () => {
  const stages = [
    { title: 'Web apps', body: 'Full-stack products.' },
    { title: 'Tools', body: 'Small tools.' },
  ];
  render(<Pipeline stages={stages} />);
  const items = screen.getAllByRole('listitem');
  expect(items).toHaveLength(2);
  expect(items[0]).toHaveTextContent('Web apps');
  expect(items[0]).toHaveTextContent('Full-stack products.');
});
