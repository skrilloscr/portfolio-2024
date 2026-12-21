// Civil engineering projects. Clients are never named: describe them by type plus "Dubai".
// To add a photo: drop it in src/assets/civil/, import it here and set `image`.

const TODO_PHOTOS = 'Add before/after site photos';
const TODO_YEAR = 'Confirm year';
const TODO_ROLE = 'Check the role and phase wording';

export const civilProjects = [
  {
    slug: 'school-canteen-labs-renovation',
    tags: ['school', 'canteen', 'cafe', 'labs', 'renovation'],
    title: 'Canteen, Café & Labs Renovation',
    client: 'British-curriculum school, Dubai',
    category: 'Renovation',
    durationDays: 50,
    year: 2025,
    summary:
      'A full renovation of a school canteen, café and science labs, handed back in 50 days so the spaces were ready for students.',
    scope: ['Canteen renovation', 'Café fit-out', 'Science labs renovation'],
    role: [
      'Planned and tracked the programme to the 50-day handover',
      'Coordinated subcontractors and trades on a working school site',
      'Managed site safety and access around school operations',
    ],
    phases: ['Survey & design coordination', 'Strip-out', 'Services & finishes', 'Snagging & handover'],
    image: null,
    todo: [TODO_PHOTOS, TODO_ROLE],
  },
  {
    slug: 'school-sports-flooring',
    tags: ['school', 'flooring', 'rubber', 'sports'],
    title: 'Rubber Sports Flooring',
    client: 'Private school, Dubai',
    category: 'Renovation',
    durationDays: 17,
    year: null,
    summary: 'Supply and installation of rubber sports flooring, completed in 17 days.',
    scope: ['Surface preparation', 'Rubber flooring installation', 'Finishing & line marking'],
    role: [
      'Sequenced the works to a 17-day window',
      'Coordinated the installer and school facilities team',
      'Inspected surface quality before handover',
    ],
    phases: ['Surface preparation', 'Installation', 'Inspection & handover'],
    image: null,
    todo: [TODO_PHOTOS, TODO_YEAR, TODO_ROLE],
  },
  {
    slug: 'premium-nursery-fit-out',
    tags: ['nursery', 'shell and core', 'fit-out', 'approvals', 'mall'],
    title: 'Shell & Core to Premium Nursery',
    client: 'Premium nursery, Dubai',
    category: 'Fit-out',
    durationDays: 65,
    year: null,
    summary:
      'A shell-and-core unit across ground and first floor inside mall premises, turned into a premium nursery in 65 days, including every authority approval and inspection.',
    scope: [
      'Ground and first floor fit-out from shell & core',
      'Authority approvals and inspections',
      'Interior finishes for early-years spaces',
    ],
    role: [
      'Ran the project from shell & core to handover in 65 days',
      'Managed authority approvals and inspections',
      'Coordinated with mall management and all trades',
    ],
    phases: ['Approvals & design coordination', 'Partitions & MEP', 'Finishes & joinery', 'Inspections & handover'],
    image: null,
    todo: [TODO_PHOTOS, TODO_YEAR, TODO_ROLE],
  },
  {
    slug: 'school-cctv-control-room',
    tags: ['school', 'cctv', 'security', 'conversion'],
    title: 'Office to CCTV Control Room',
    client: 'Private school, Dubai',
    category: 'Systems/MEP',
    durationDays: 20,
    year: null,
    summary: 'An office space converted into a fully equipped CCTV control room, a complete makeover in 20 days.',
    scope: ['Office strip-out', 'CCTV control room fit-out', 'Power, data and finishes'],
    role: [
      'Delivered the conversion in 20 days',
      'Coordinated the security systems and electrical trades',
      'Managed works around a live school',
    ],
    phases: ['Strip-out', 'Services', 'Fit-out & commissioning'],
    image: null,
    todo: [TODO_PHOTOS, TODO_YEAR, TODO_ROLE],
  },
  {
    slug: 'campus-upgrades-padel-lighting',
    tags: ['college', 'cctv', 'office extension', 'padel', 'floodlighting'],
    title: 'Campus Upgrades & Padel Court Lighting',
    client: 'College campus, Dubai',
    category: 'Systems/MEP',
    durationDays: 20,
    year: null,
    summary:
      'Three packages delivered together in 20 days: a CCTV room conversion, an office extension and full floodlighting for a padel court.',
    scope: ['CCTV room conversion', 'Office extension', 'Padel court floodlighting'],
    role: [
      'Ran three work packages in parallel to a 20-day finish',
      'Coordinated electrical, lighting and fit-out trades',
      'Handled inspections and handover',
    ],
    phases: ['Planning & procurement', 'Parallel works', 'Testing & handover'],
    image: null,
    todo: [TODO_PHOTOS, TODO_YEAR, TODO_ROLE],
  },
];

const days = civilProjects.map((p) => p.durationDays);

export const civilStats = {
  count: civilProjects.length,
  maxDays: Math.max(...days),
  minDays: Math.min(...days),
};

export const civilCategories = ['Renovation', 'Fit-out', 'Systems/MEP'];

// TODO(Midhun): confirm this list.
export const civilSkills = [
  'Project planning & programming',
  'Site coordination & supervision',
  'Authority approvals & inspections',
  'Subcontractor management',
  'Health & safety on live sites',
  'AutoCAD',
  'MS Project',
  'Excel',
];

// TODO(Midhun): check this wording matches how you work.
export const civilApproach = [
  {
    title: 'Approvals first',
    body: 'Authority approvals and inspections are planned into the programme from day one, not chased at the end.',
  },
  {
    title: 'A programme you can hold',
    body: 'Every job runs to a dated programme with clear handover milestones, tracked daily on site.',
  },
  {
    title: 'Live sites, safely',
    body: 'Most of these projects ran inside working schools, so access, noise and safety are planned around the school day.',
  },
  {
    title: 'Handover, not hand-off',
    body: 'Snagging, testing and inspections are closed out before the keys change hands.',
  },
];
