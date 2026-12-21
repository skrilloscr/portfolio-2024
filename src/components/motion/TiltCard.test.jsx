import { render, screen } from '@testing-library/react';
import TiltCard from './TiltCard';

it('renders its children', () => {
  render(<TiltCard><a href="/x">Card</a></TiltCard>);
  expect(screen.getByRole('link', { name: 'Card' })).toBeInTheDocument();
});
