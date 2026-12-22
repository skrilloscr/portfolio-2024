import { render, screen, act } from '@testing-library/react';
import { vi } from 'vitest';
import { mediaState } from '../../test/setup';
import Avatar from './Avatar';

it('is a labelled image when given a label, decorative otherwise', () => {
  const { rerender, container } = render(<Avatar label="Illustration of Midhun Manoj" />);
  expect(screen.getByRole('img', { name: 'Illustration of Midhun Manoj' })).toBeInTheDocument();
  rerender(<Avatar />);
  expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
  expect(container.querySelector('img')).toHaveAttribute('alt', '');
});

it('picks the pose for each side, or the one asked for', () => {
  const { container, rerender } = render(<Avatar side="civil" />);
  expect(container.firstChild).toHaveAttribute('data-pose', 'civil');
  rerender(<Avatar side="studio" />);
  expect(container.firstChild).toHaveAttribute('data-pose', 'neutral');
  rerender(<Avatar />);
  expect(container.firstChild).toHaveAttribute('data-pose', 'neutral');
  rerender(<Avatar side="civil" pose="handover" />);
  expect(container.firstChild).toHaveAttribute('data-pose', 'handover');
});

it('blinks now and then', () => {
  vi.useFakeTimers();
  const { container } = render(<Avatar />);
  const eyes = () => container.querySelector('[data-eyes]');
  expect(eyes().dataset.blink).toBe('false');
  act(() => vi.advanceTimersByTime(6100));
  expect(eyes().dataset.blink).toBe('true');
  act(() => vi.advanceTimersByTime(200));
  expect(eyes().dataset.blink).toBe('false');
  vi.useRealTimers();
});

it('holds still under reduced motion', () => {
  mediaState.matches['(prefers-reduced-motion: reduce)'] = true;
  vi.useFakeTimers();
  const { container } = render(<Avatar />);
  act(() => vi.advanceTimersByTime(10000));
  expect(container.querySelector('[data-eyes]').dataset.blink).toBe('false');
  vi.useRealTimers();
});

it('can be told where to look', () => {
  const { container } = render(<Avatar look="left" />);
  expect(container.querySelector('[data-eyes]').dataset.look).toBe('left');
});

it('offers the studio, idea and wave poses, with eyes placed for each', () => {
  const { container, rerender } = render(<Avatar pose="studio" />);
  expect(container.firstChild).toHaveAttribute('data-pose', 'studio');
  const studioEye = container.querySelector('[data-eyes] ellipse').getAttribute('cx');
  rerender(<Avatar pose="wave" />);
  expect(container.firstChild).toHaveAttribute('data-pose', 'wave');
  expect(container.querySelector('[data-eyes] ellipse').getAttribute('cx')).not.toBe(studioEye);
  rerender(<Avatar pose="idea" />);
  expect(container.firstChild).toHaveAttribute('data-pose', 'idea');
});
