import { render, fireEvent } from '@testing-library/react';
import { useRef } from 'react';
import { mediaState } from '../test/setup';
import { usePointerVars } from './usePointerVars';

function Box() {
  const ref = useRef(null);
  usePointerVars(ref);
  return <div ref={ref} data-testid="box" />;
}

const FINE = '(hover: hover) and (pointer: fine)';

it('writes the pointer position into CSS variables on a fine pointer', () => {
  mediaState.matches[FINE] = true;
  const { getByTestId } = render(<Box />);
  const box = getByTestId('box');
  box.getBoundingClientRect = () => ({ left: 10, top: 20, width: 200, height: 100 });
  fireEvent.pointerMove(box, { clientX: 60, clientY: 70 });
  expect(box.style.getPropertyValue('--mx')).toBe('50px');
  expect(box.style.getPropertyValue('--my')).toBe('50px');
  expect(box.dataset.pointer).toBe('in');
  fireEvent.pointerLeave(box);
  expect(box.dataset.pointer).toBe('out');
});

it('does nothing on touch', () => {
  const { getByTestId } = render(<Box />);
  const box = getByTestId('box');
  fireEvent.pointerMove(box, { clientX: 60, clientY: 70 });
  expect(box.style.getPropertyValue('--mx')).toBe('');
});
