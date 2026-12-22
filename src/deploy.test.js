import { readFileSync } from 'node:fs';

describe('static host SPA rewrites', () => {
  it('vercel.json rewrites everything to /index.html', () => {
    const cfg = JSON.parse(readFileSync('vercel.json', 'utf8'));
    expect(cfg.rewrites.some((r) => r.destination === '/index.html')).toBe(true);
  });

  it('netlify _redirects sends /* to /index.html with 200', () => {
    const txt = readFileSync('public/_redirects', 'utf8');
    expect(txt).toMatch(/^\/\*\s+\/index\.html\s+200$/m);
  });
});
