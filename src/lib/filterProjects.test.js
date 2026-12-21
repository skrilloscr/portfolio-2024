import { filterProjects } from './filterProjects';

const projects = [
  { title: 'Dino Game', stack: ['React'], tags: ['game'] },
  { title: 'SitePilot AI', stack: ['Next.js', 'NestJS'], tags: ['construction'] },
  { title: 'Office to CCTV Control Room', client: 'Private school, Dubai', tags: [] },
];

it('trims and ignores case', () => {
  expect(filterProjects(projects, '  REACT ').map((p) => p.title)).toEqual(['Dino Game']);
});

it('matches title, stack, tags and client', () => {
  expect(filterProjects(projects, 'nest')).toHaveLength(1);
  expect(filterProjects(projects, 'construction')).toHaveLength(1);
  expect(filterProjects(projects, 'school')).toHaveLength(1);
  expect(filterProjects(projects, 'cctv')).toHaveLength(1);
});

it('returns [] when nothing matches and everything for an empty query', () => {
  expect(filterProjects(projects, 'zzz')).toEqual([]);
  expect(filterProjects(projects, '')).toHaveLength(3);
  expect(filterProjects(projects, '   ')).toHaveLength(3);
});
