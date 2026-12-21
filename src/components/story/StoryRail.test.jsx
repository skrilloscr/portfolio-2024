import { render, act } from '@testing-library/react';
import StoryRail from './StoryRail';

const chapters = [
  { id: 'survey', label: 'Survey' },
  { id: 'programme', label: 'Programme' },
  { id: 'handover', label: 'Handover' },
];

function withSections() {
  for (const c of chapters) {
    const s = document.createElement('section');
    s.id = c.id;
    document.body.appendChild(s);
  }
}

afterEach(() => {
  for (const c of chapters) document.getElementById(c.id)?.remove();
});

it('is decorative: hidden from assistive tech and holds no focusable links', () => {
  const { container } = render(<StoryRail chapters={chapters} variant="civil" />);
  const rail = container.firstChild;
  expect(rail).toHaveAttribute('aria-hidden', 'true');
  expect(rail.querySelectorAll('a, button, [tabindex]')).toHaveLength(0);
  expect(rail).toHaveTextContent('Survey');
  expect(rail).toHaveTextContent('Handover');
});

it('marks the chapter on screen as active', () => {
  withSections();
  const observers = [];
  window.IntersectionObserver = class {
    constructor(cb) {
      this.cb = cb;
      observers.push(this);
    }
    observe() {}
    disconnect() {}
  };
  const { container } = render(<StoryRail chapters={chapters} variant="studio" />);
  act(() => {
    observers.at(-1).cb([{ target: document.getElementById('programme'), isIntersecting: true }]);
  });
  const active = container.querySelector('[data-active="true"]');
  expect(active).toHaveTextContent('Programme');
});
