import { render, screen, act, fireEvent } from '@testing-library/react';
import ProgressButton from './ProgressButton';

function deferred() {
  let resolve;
  const promise = new Promise((r) => (resolve = r));
  return { promise, resolve };
}

it('runs once, ignores clicks while running, shows Done, then returns to the label', async () => {
  vi.useFakeTimers();
  const d = deferred();
  const run = vi.fn(() => d.promise);
  render(<ProgressButton label="Download CV" doneLabel="Done" run={run} />);
  const button = screen.getByRole('button', { name: /download cv/i });

  fireEvent.click(button);
  fireEvent.click(button);
  fireEvent.click(button);
  expect(run).toHaveBeenCalledTimes(1);

  await act(async () => {
    d.resolve();
    await d.promise;
  });
  expect(screen.getByRole('button')).toHaveTextContent('Done');

  act(() => vi.advanceTimersByTime(1200));
  expect(screen.getByRole('button')).toHaveTextContent('Download CV');
  vi.useRealTimers();
});

it('announces state politely', () => {
  render(<ProgressButton label="Copy email" run={() => Promise.resolve()} />);
  expect(document.querySelector('[aria-live="polite"]')).toBeInTheDocument();
});

it('returns to idle if run rejects', async () => {
  const run = vi.fn(() => Promise.reject(new Error('nope')));
  render(<ProgressButton label="Copy email" run={run} />);
  await act(async () => {
    fireEvent.click(screen.getByRole('button'));
  });
  expect(screen.getByRole('button')).toHaveTextContent('Copy email');
  fireEvent.click(screen.getByRole('button'));
  expect(run).toHaveBeenCalledTimes(2);
});
