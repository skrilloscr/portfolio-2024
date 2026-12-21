import { render, screen, fireEvent } from '@testing-library/react';
import { mediaState } from '../../test/setup';
import MagneticButton from './MagneticButton';

const FINE = '(hover: hover) and (pointer: fine)';

it('on touch devices renders a plain link with no transform on pointer move', () => {
  render(<MagneticButton as="a" href="/civil">View profile</MagneticButton>);
  const link = screen.getByRole('link', { name: 'View profile' });
  expect(link).toHaveAttribute('href', '/civil');
  fireEvent.pointerMove(link, { clientX: 40, clientY: 10 });
  expect(link.style.transform || '').toBe('');
});

it('renders a button that calls onClick on fine pointers', () => {
  mediaState.matches[FINE] = true;
  const onClick = vi.fn();
  render(<MagneticButton onClick={onClick}>Contact</MagneticButton>);
  fireEvent.click(screen.getByRole('button', { name: 'Contact' }));
  expect(onClick).toHaveBeenCalled();
});
