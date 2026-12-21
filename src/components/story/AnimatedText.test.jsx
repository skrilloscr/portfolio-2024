import { render, screen, act } from '@testing-library/react';
import { vi } from 'vitest';
import { mediaState } from '../../test/setup';
import AnimatedText from './AnimatedText';

const REDUCE = '(prefers-reduced-motion: reduce)';

it('gives the heading its full text as its accessible name, once', () => {
  render(<AnimatedText as="h1" text="Built on site." mode="rise" />);
  const h = screen.getByRole('heading', { level: 1, name: 'Built on site.' });
  // The animated letters are hidden from assistive tech so the text is not read twice.
  expect(h.querySelector('[aria-hidden="true"]')).not.toBeNull();
  expect(screen.getAllByText('Built on site.')).toHaveLength(1);
});

it('keeps each word together so letters never wrap mid-word', () => {
  const { container } = render(<AnimatedText text="Two words" mode="rise" />);
  const words = container.querySelectorAll('[data-word]');
  expect([...words].map((w) => w.textContent)).toEqual(['Two', 'words']);
});

it('scramble resolves to the real text', async () => {
  vi.useFakeTimers();
  const { container } = render(<AnimatedText text="Ideas, shipped." mode="scramble" />);
  const visual = () => container.querySelector('[aria-hidden="true"]').textContent;
  await act(async () => {
    vi.advanceTimersByTime(3000);
  });
  expect(visual()).toBe('Ideas, shipped.');
  vi.useRealTimers();
});

it('type mode reveals the text over time', async () => {
  vi.useFakeTimers();
  const { container } = render(<AnimatedText text="npm run build" mode="type" />);
  const visual = () => container.querySelector('[aria-hidden="true"]').textContent;
  expect(visual().length).toBeLessThan('npm run build'.length);
  await act(async () => {
    vi.advanceTimersByTime(3000);
  });
  expect(visual()).toBe('npm run build');
  vi.useRealTimers();
});

it('shows the final text at once under reduced motion', () => {
  mediaState.matches[REDUCE] = true;
  const { container } = render(<AnimatedText text="Ideas, shipped." mode="scramble" />);
  expect(container.querySelector('[aria-hidden="true"]').textContent).toBe('Ideas, shipped.');
});
