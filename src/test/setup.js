import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

export const mediaState = { matches: {} };

function makeMatchMedia(query) {
  const listeners = new Set();
  return {
    get matches() {
      return Boolean(mediaState.matches[query]);
    },
    media: query,
    onchange: null,
    addEventListener: (_t, l) => listeners.add(l),
    removeEventListener: (_t, l) => listeners.delete(l),
    addListener: (l) => listeners.add(l),
    removeListener: (l) => listeners.delete(l),
    dispatchEvent: () => false,
  };
}

window.matchMedia = vi.fn(makeMatchMedia);

class IO {
  constructor(cb) { this.cb = cb; }
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return []; }
}
window.IntersectionObserver = window.IntersectionObserver || IO;
window.scrollTo = window.scrollTo || (() => {});

afterEach(() => {
  cleanup();
  localStorage.clear();
  mediaState.matches = {};
  vi.restoreAllMocks();
  window.matchMedia = vi.fn(makeMatchMedia);
});
