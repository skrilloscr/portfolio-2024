import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as site from './site';
import * as civil from './civil';
import * as studio from './studio';

const { civilProjects, civilStats, civilSkills } = civil;
const { studioProjects, capabilities, ideas, stackGroups } = studio;

const SLUG = /^[a-z0-9-]+$/;

describe('site', () => {
  it('uses the name Midhun Manoj', () => {
    expect(site.PERSON_NAME).toBe('Midhun Manoj');
  });

  it('defaults the studio name to the person name', () => {
    expect(site.STUDIO_NAME).toBe('Midhun Manoj — Software Studio');
  });

  it('hides the civil CV until one exists', () => {
    expect(site.SHOW_CIVIL_CV).toBe(false);
    expect(site.CV.civil).toBeNull();
    expect(typeof site.CV.studio).toBe('string');
  });

  it('has https or mailto contact links', () => {
    expect(site.CONTACTS.email).toMatch(/^mailto:/);
    expect(site.CONTACTS.linkedin).toMatch(/^https:\/\//);
    expect(site.CONTACTS.whatsapp).toMatch(/^https:\/\//);
  });
});

describe('civil projects', () => {
  it('has five projects with unique, url-safe slugs', () => {
    expect(civilProjects).toHaveLength(5);
    const slugs = civilProjects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((s) => expect(s).toMatch(SLUG));
  });

  it('each project has a positive duration and an allowed category', () => {
    civilProjects.forEach((p) => {
      expect(p.durationDays).toBeGreaterThan(0);
      expect(['Renovation', 'Fit-out', 'Systems/MEP']).toContain(p.category);
      expect(p.title).toBeTruthy();
      expect(p.client).toMatch(/Dubai$/);
      expect(Array.isArray(p.scope) && p.scope.length).toBeTruthy();
    });
  });

  it('matches the approved titles and durations', () => {
    const bySlug = Object.fromEntries(civilProjects.map((p) => [p.slug, p]));
    expect(bySlug['school-canteen-labs-renovation']).toMatchObject({ title: 'Canteen, Café & Labs Renovation', durationDays: 50, year: 2025, category: 'Renovation' });
    expect(bySlug['school-sports-flooring']).toMatchObject({ title: 'Rubber Sports Flooring', durationDays: 17, category: 'Renovation' });
    expect(bySlug['premium-nursery-fit-out']).toMatchObject({ title: 'Shell & Core to Premium Nursery', durationDays: 65, category: 'Fit-out' });
    expect(bySlug['school-cctv-control-room']).toMatchObject({ title: 'Office to CCTV Control Room', durationDays: 20, category: 'Systems/MEP' });
    expect(bySlug['campus-upgrades-padel-lighting']).toMatchObject({ title: 'Campus Upgrades & Padel Court Lighting', durationDays: 20, category: 'Systems/MEP' });
  });

  it('derives stats from the projects', () => {
    expect(civilStats).toEqual({ count: 5, maxDays: 65, minDays: 17 });
  });

  it('lists civil skills', () => {
    expect(civilSkills.length).toBeGreaterThan(0);
  });
});

describe('studio projects', () => {
  it('has unique, url-safe slugs', () => {
    const slugs = studioProjects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((s) => expect(s).toMatch(SLUG));
  });

  it('features exactly one project: SitePilot AI', () => {
    const featured = studioProjects.filter((p) => p.featured);
    expect(featured).toHaveLength(1);
    expect(featured[0].slug).toBe('sitepilot-ai');
  });

  it('ships no placeholder text or open review notes on recent projects', () => {
    studioProjects
      .filter((p) => p.tier === 'recent')
      .forEach((p) => {
        expect(JSON.stringify([p.summary, p.detail]), p.slug).not.toMatch(/TODO/);
        expect(p.todo ?? [], p.slug).toEqual([]);
      });
  });

  it('has five recent projects, each with a detail write-up, and six earlier builds', () => {
    const recent = studioProjects.filter((p) => p.tier === 'recent');
    const earlier = studioProjects.filter((p) => p.tier === 'earlier');
    expect(recent).toHaveLength(5);
    expect(earlier).toHaveLength(6);
    recent.forEach((p) => {
      expect(p.detail).toBeTruthy();
      expect(p.detail.features.length).toBeGreaterThanOrEqual(3);
    });
  });

  it('only uses https links', () => {
    studioProjects.forEach((p) =>
      Object.values(p.links).forEach((url) => expect(url).toMatch(/^https:\/\//)),
    );
  });

  it('private projects have no github link', () => {
    ['sitepilot-ai', 'business-services-3d-site', 'cinematic-media-site'].forEach((slug) => {
      const p = studioProjects.find((x) => x.slug === slug);
      expect(p).toBeTruthy();
      expect(p.links.github).toBeUndefined();
    });
  });

  it('has capabilities, ideas and stack groups', () => {
    expect(capabilities).toHaveLength(4);
    expect(ideas.length).toBeGreaterThanOrEqual(2);
    ideas.forEach((i) => expect(['Exploring', 'Building']).toContain(i.status));
    expect(Object.keys(stackGroups)).toEqual(['Frontend', 'Backend', 'Data', 'Deploy']);
  });
});

// Client-name guard. Only SHA-256 hashes of the banned lowercase tokens live here,
// so the names themselves never enter the repository.
const BANNED_HASHES = new Set([
  'fb7593fdddde2897253755aa0e4197b5e775d35734ca11348a070818a8ddff69',
  '254ac4523be56a1a724c4cd50437cfe343f0b4403d1c5a4def8ee8ce3259b9ad',
  '410fd9b19f6717cd4790daf558cad74539b76559e99a1546487d4cc6c2d80c38',
  'e2ecda3acc6c5e61a92b79696df8a668f934c76b357f418a032a425272781c4a',
  'c01b64e1ce7e421496ece67e8e0c3c4b4a0ba9975e3e579cee43bdae5ea7aee1',
  'd61f69e75b0b87b3060e3e6d403f52227bc5a4c1a3b98ae6f0a65d18fee79d39',
  'a325d4a8cb11b68a8ddc03eb131cdf8593f1d7771dd3191030da515f100178cb',
  'a0b837a3de3c9e9aa31804fa9963eab73ab844a1435c8a3dc66982bcca0544fa',
  '1dd5737114a8fd6b3e58ccbf209281e1194bbd940ec53156732bf0ff41e86f59',
  '6b8f55cd118ce28470054b279e224f0a1555ea57c2500b7b7ae74cec15c48597',
]);

const sha = (w) => createHash('sha256').update(w).digest('hex');

function bannedWordsIn(text) {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .filter((w) => BANNED_HASHES.has(sha(w)));
}

describe('client-name guard', () => {
  it('no client name appears in the data', () => {
    const text = JSON.stringify({ site, civil, studio });
    expect(bannedWordsIn(text)).toEqual([]);
  });

  it('no client name appears in any source file', () => {
    const walk = (dir) =>
      readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
        d.isDirectory() ? walk(join(dir, d.name)) : /\.(js|jsx|css|html|md|json)$/.test(d.name) ? [join(dir, d.name)] : [],
      );
    const files = [...walk('src'), ...walk('docs'), 'index.html', 'README.md', 'package.json'];
    expect(files.length).toBeGreaterThan(5);
    const hits = files.flatMap((path) => bannedWordsIn(readFileSync(path, 'utf8')).map((w) => `${path}: ${w.length}-letter token`));
    expect(hits).toEqual([]);
  });

  it('detects a banned token when present (guard self-check)', () => {
    // Built from fragments so this file never contains a banned token literally.
    const probe = ['de', 'ss'].join('');
    expect(bannedWordsIn(`hello ${probe.toUpperCase()} world`)).toHaveLength(1);
  });
});
