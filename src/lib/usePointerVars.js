import { useEffect } from 'react';
import { useFinePointer } from './useFinePointer';

/**
 * Writes the pointer position inside `ref` to --mx / --my (px) and sets data-pointer="in|out".
 * Styles read those directly, so moving the mouse never re-renders React. Fine pointers only.
 */
export function usePointerVars(ref) {
  const fine = useFinePointer();
  useEffect(() => {
    const el = ref.current;
    if (!el || !fine) return undefined;
    let frame = 0;
    let last = null;
    const write = () => {
      frame = 0;
      if (!last) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${Math.round(last.x - r.left)}px`);
      el.style.setProperty('--my', `${Math.round(last.y - r.top)}px`);
    };
    const move = (e) => {
      last = { x: e.clientX, y: e.clientY };
      el.dataset.pointer = 'in';
      // Write now for the first event (and in tests), then batch to one write per frame.
      if (!el.style.getPropertyValue('--mx')) write();
      else if (!frame) frame = requestAnimationFrame(write);
    };
    const leave = () => {
      el.dataset.pointer = 'out';
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [ref, fine]);
}
