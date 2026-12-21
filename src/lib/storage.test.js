import { storage } from './storage';

it('round-trips JSON', () => {
  storage.set('k', { a: 1 });
  expect(storage.get('k', null)).toEqual({ a: 1 });
});

it('returns the fallback for corrupt JSON', () => {
  localStorage.setItem('k', '{bad');
  expect(storage.get('k', 'fallback')).toBe('fallback');
});

it('never throws when localStorage throws', () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked'); });
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked'); });
  expect(() => storage.set('k', 1)).not.toThrow();
  expect(storage.get('k', 7)).toBe(7);
});
