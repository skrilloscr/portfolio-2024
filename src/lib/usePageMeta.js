import { useEffect } from 'react';
import { PERSON_NAME } from '../data/site';

/** Per-route <title> and meta description. */
export function usePageMeta({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} · ${PERSON_NAME}` : PERSON_NAME;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}
