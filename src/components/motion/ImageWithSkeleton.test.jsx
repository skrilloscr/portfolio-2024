import { render, screen, fireEvent } from '@testing-library/react';
import ImageWithSkeleton from './ImageWithSkeleton';

it('renders a placeholder when there is no image', () => {
  render(<ImageWithSkeleton src={null} alt="Nursery" variant="civil" />);
  expect(screen.getByText('Photo coming soon')).toBeInTheDocument();
});

it('shows a skeleton until the image loads', () => {
  render(<ImageWithSkeleton src="/x.png" alt="Dino Game" variant="studio" />);
  expect(screen.getByTestId('skeleton')).toBeInTheDocument();
  fireEvent.load(screen.getByAltText('Dino Game'));
  expect(screen.queryByTestId('skeleton')).not.toBeInTheDocument();
});

it('applies a crop anchor to the image when given one', () => {
  render(<ImageWithSkeleton src="/x.png" alt="Scene" variant="studio" position="80% top" />);
  expect(screen.getByAltText('Scene').style.objectPosition).toBe('80% top');
});

it('reserves its aspect ratio', () => {
  const { container } = render(<ImageWithSkeleton src="/x.png" alt="a" ratio="16 / 9" />);
  expect(container.firstChild.style.aspectRatio).toBe('16 / 9');
});
