import { render } from '@testing-library/react';
import { usePageMeta } from './usePageMeta';

function Page() {
  usePageMeta({ title: 'Civil Engineering', description: 'Projects in Dubai.' });
  return null;
}

it('sets the document title and description', () => {
  render(<Page />);
  expect(document.title).toBe('Civil Engineering · Midhun Manoj');
  expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe('Projects in Dubai.');
});
