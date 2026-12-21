import { useEffect, useState } from 'react';

const QUERY = '(hover: hover) and (pointer: fine)';

function read(query) {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia(query).matches
    : false;
}

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => read(query));
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export function useFinePointer() {
  return useMediaQuery(QUERY);
}

export function useReducedMotionPref() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
