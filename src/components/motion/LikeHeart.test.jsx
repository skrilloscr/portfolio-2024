import { render, screen, fireEvent } from '@testing-library/react';
import LikeHeart from './LikeHeart';

it('toggles and persists per project', () => {
  const { unmount } = render(<LikeHeart id="dino-game" title="Dino Game" />);
  const btn = screen.getByRole('button', { name: 'Like Dino Game' });
  expect(btn).toHaveAttribute('aria-pressed', 'false');
  fireEvent.click(btn);
  expect(btn).toHaveAttribute('aria-pressed', 'true');
  unmount();
  render(<LikeHeart id="dino-game" title="Dino Game" />);
  expect(screen.getByRole('button', { name: 'Like Dino Game' })).toHaveAttribute('aria-pressed', 'true');
});

it('still toggles in memory when storage throws', () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked'); });
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked'); });
  render(<LikeHeart id="x" title="X" />);
  const btn = screen.getByRole('button', { name: 'Like X' });
  fireEvent.click(btn);
  expect(btn).toHaveAttribute('aria-pressed', 'true');
});

it('renders unliked when stored likes are corrupt', () => {
  localStorage.setItem('likes', '{bad');
  render(<LikeHeart id="x" title="X" />);
  expect(screen.getByRole('button', { name: 'Like X' })).toHaveAttribute('aria-pressed', 'false');
});

it('does not trigger a parent link', () => {
  const parent = vi.fn();
  render(<div onClick={parent}><LikeHeart id="x" title="X" /></div>);
  fireEvent.click(screen.getByRole('button', { name: 'Like X' }));
  expect(parent).not.toHaveBeenCalled();
});
