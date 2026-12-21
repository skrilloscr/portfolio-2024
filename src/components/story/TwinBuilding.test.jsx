import { render } from '@testing-library/react';
import TwinBuilding from './TwinBuilding';

it('draws the same building geometry in both variants', () => {
  const a = render(<TwinBuilding variant="drawing" />).container;
  const b = render(<TwinBuilding variant="wireframe" />).container;
  const shape = (c) => [...c.querySelectorAll('[data-part="building"] > *')].map((n) => n.outerHTML.replace(/ class="[^"]*"/g, ''));
  expect(shape(a).length).toBeGreaterThan(10);
  expect(shape(a)).toEqual(shape(b));
});

it('is decorative and says which variant it is', () => {
  const { container } = render(<TwinBuilding variant="wireframe" />);
  const root = container.firstChild;
  expect(root).toHaveAttribute('aria-hidden', 'true');
  expect(root).toHaveAttribute('data-variant', 'wireframe');
});

it('adds annotations only to its own variant', () => {
  const drawing = render(<TwinBuilding variant="drawing" />).container;
  expect(drawing.textContent).toMatch(/Elevation A/);
  expect(drawing.querySelector('[data-part="code"]')).toBeNull();
  const wire = render(<TwinBuilding variant="wireframe" />).container;
  expect(wire.textContent).toMatch(/school\.tsx/);
  expect(wire.querySelector('[data-part="grid"]')).toBeNull();
});
