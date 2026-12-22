// Software studio projects. Client work is never named: describe the client by type plus "Dubai".
// tier 'recent' gets a detail page at /studio/:slug; tier 'earlier' links straight out.
import teeRex from '../assets/studio/tee-rex.png';
import dinoGame from '../assets/studio/dino-game.png';
import mediaPlayer from '../assets/studio/media-player.png';
import spaceQuiz from '../assets/studio/space-quiz.png';
import netflixClone from '../assets/studio/netflix-clone.png';
import milmaShoppe from '../assets/studio/milma-shoppe.png';
import sitePilot from '../assets/studio/sitepilot-ai.webp';
import cinematic3d from '../assets/studio/cinematic-3d-site.webp';
import mothByCloth from '../assets/studio/moth-by-cloth.webp';
import artifitia from '../assets/studio/artifitia.webp';
import businessServices from '../assets/studio/business-services-3d-site.webp';

const TODO_WRITEUP = 'Midhun to check write-up';

export const studioKinds = ['Web app', 'Website', 'Game', 'Clone/UI'];

export const studioProjects = [
  {
    slug: 'sitepilot-ai',
    title: 'SitePilot AI',
    tier: 'recent',
    featured: true,
    kind: 'Web app',
    stack: ['Next.js', 'NestJS', 'Prisma', 'PostgreSQL', 'Redis', 'TypeScript'],
    tags: ['construction', 'project management', 'saas', 'fit-out'],
    status: 'In progress',
    year: 2026,
    summary:
      'A project-management platform for construction and fit-out: programme, critical path, subcontractor work packages and verified progress, in one place.',
    links: {},
    image: sitePilot,
    detail: {
      problem:
        'A project manager running several fit-out jobs juggles programmes, subcontractors, progress claims and site evidence across spreadsheets, chats and email. Nothing shows the real status of a project in one place.',
      built:
        'A multi-project platform with a NestJS API, a background worker and a Next.js web app in a TypeScript monorepo. It brings programme control, subcontractor packages and progress verification together, with mobile site quality, AI assistants and automation planned next.',
      features: [
        'Programme with WBS, critical-path scheduling, Gantt and approved baselines',
        'Subcontractor work packages with a full task lifecycle',
        'Versioned progress submissions with evidence and verification',
        'Planned vs reported vs verified progress rolled up per project',
        'Roles and permissions, audit log, live notifications and reminders',
      ],
      role: 'Founder and sole builder: product design from my own project-engineering work, architecture and full-stack development.',
    },
    todo: [TODO_WRITEUP],
  },
  {
    slug: 'business-services-3d-site',
    title: 'Bilingual 3D Business-Services Website',
    tier: 'recent',
    kind: 'Website',
    stack: ['React', 'Vite', 'Three.js', 'Tailwind CSS', 'Express', 'MongoDB'],
    tags: ['client work', '3d', 'bilingual', 'arabic', 'rtl', 'lead capture'],
    status: 'In progress',
    year: 2026,
    client: 'Business-setup and PRO services firm, Dubai',
    summary:
      'A premium English/Arabic marketing site with a 3D front end and an enquiry pipeline for a Dubai business-setup firm.',
    links: {},
    image: businessServices,
    detail: {
      problem:
        'A business-services firm needed a site that feels premium, works fully in English and Arabic, and turns visitors into enquiries the team can follow up.',
      built:
        'A React and Three.js front end with a full right-to-left Arabic mode, backed by an Express API that validates enquiries, stores them in MongoDB and notifies the team.',
      features: [
        'Interactive 3D hero built with Three.js',
        'English and Arabic with full right-to-left layout',
        'Validated enquiry form saved to MongoDB with email alerts',
        'Click-to-call and WhatsApp contact paths',
      ],
      role: 'Design and full-stack development.',
    },
    todo: [TODO_WRITEUP],
  },
  {
    slug: 'cinematic-media-site',
    title: 'Cinematic 3D Media Studio Website',
    tier: 'recent',
    kind: 'Website',
    stack: ['React', 'Three.js', 'TypeScript', 'Vite', 'Playwright'],
    tags: ['client work', '3d', 'scroll', 'webgl', 'animation'],
    status: 'In progress',
    year: 2026,
    client: 'Product photography and film studio, Dubai',
    summary:
      'An immersive scroll-driven 3D site where a videographer walks a Dubai boulevard, and each stop reveals a section of the studio’s work.',
    links: {},
    image: cinematic3d,
    // Keep the walker and the section panel when a card crops the 2:1 frame.
    imagePosition: '68% top',
    detail: {
      problem:
        'A photo and film studio wanted a website that feels like their work: cinematic, memorable and nothing like a template.',
      built:
        'A WebGL journey where scroll drives a character’s walk through a 3D Dubai scene. At each stop the camera cuts to his viewfinder and a camera flash reveals the content.',
      features: [
        'Scroll-as-throttle walking with wheel, trackpad, touch and keys',
        'Animated character with camera moments at each section',
        'Performance tiers so it runs on phones and laptops',
        'Browser-tested scenes with automated screenshots',
      ],
      role: 'Concept, 3D direction and development.',
    },
    todo: [TODO_WRITEUP],
  },
  {
    slug: 'moth-by-cloth',
    title: 'MOTH BY CLOTH',
    tier: 'recent',
    kind: 'Web app',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Express', 'MongoDB', 'JWT'],
    tags: ['ecommerce', 'clothing', 'store', 'mern'],
    status: 'Shipped',
    year: 2026,
    summary: 'A MERN clothing store with a catalogue, cart, wishlist, accounts and checkout.',
    links: { github: 'https://github.com/skrilloscr/MOTH-BY-CLOTH' },
    image: mothByCloth,
    detail: {
      problem: 'A clothing label needs a storefront where shoppers can browse, save favourites and check out.',
      built:
        'A React and Tailwind storefront with motion, backed by an Express and MongoDB API with JWT accounts.',
      features: [
        'Product catalogue and product detail pages',
        'Cart, wishlist and checkout flow',
        'Register and login with hashed passwords and JWT',
        'Animated, responsive UI',
      ],
      role: 'Design and full-stack development.',
    },
    todo: [TODO_WRITEUP],
  },
  {
    slug: 'artifitia',
    title: 'Artifitia',
    tier: 'recent',
    kind: 'Web app',
    stack: ['React', 'React Router', 'Bootstrap'],
    tags: ['mern', 'react'],
    status: 'Live',
    year: 2024,
    summary: 'A React project built with React Router and Bootstrap, deployed on Vercel.',
    links: {
      github: 'https://github.com/skrilloscr/artifitia',
      live: 'https://artifitia-fawn.vercel.app',
    },
    image: artifitia,
    detail: {
      problem: 'TODO(Midhun): one or two sentences on what Artifitia is for.',
      built: 'A multi-page React app using React Router and React Bootstrap, deployed on Vercel.',
      features: ['Multi-page routing', 'Responsive Bootstrap layout', 'Live deployment on Vercel'],
      role: 'Front-end development.',
    },
    todo: [TODO_WRITEUP],
  },

  // Earlier builds: links copied from the previous portfolio.
  {
    slug: 'tee-rex-store',
    title: 'T-Rex Online Store',
    tier: 'earlier',
    kind: 'Web app',
    stack: ['React'],
    tags: ['ecommerce', 'store'],
    status: 'Live',
    year: 2024,
    summary: 'An online store ready to buy products.',
    links: {
      github: 'https://github.com/skrilloscr/Tee-Rex-onlineStore',
      live: 'https://tee-rex-online-store-mi-dhu-n.netlify.app/',
    },
    image: teeRex,
  },
  {
    slug: 'dino-game',
    title: 'Dino Game',
    tier: 'earlier',
    kind: 'Game',
    stack: ['React'],
    tags: ['game', 'canvas'],
    status: 'Live',
    year: 2024,
    summary: 'A React take on the Chrome dino runner.',
    links: {
      github: 'https://github.com/skrilloscr/Dino-game-react-app',
      live: 'https://dino-run-react-app.netlify.app/',
    },
    image: dinoGame,
  },
  {
    slug: 'media-player',
    title: 'Media Player',
    tier: 'earlier',
    kind: 'Web app',
    stack: ['React', 'Node.js'],
    tags: ['video', 'player'],
    status: 'Live',
    year: 2024,
    summary: 'A React video player app with its own server.',
    links: {
      github: 'https://github.com/skrilloscr/Video-Player-React-App',
      live: 'https://videoappuploder-prithwi.netlify.app/',
    },
    image: mediaPlayer,
  },
  {
    slug: 'space-quiz-mania',
    title: 'Space Quiz Mania',
    tier: 'earlier',
    kind: 'Game',
    stack: ['React'],
    tags: ['quiz', 'space', 'game'],
    status: 'Live',
    year: 2024,
    summary: 'A space quiz app for learning through questions and answers.',
    links: {
      github: 'https://github.com/skrilloscr/quiz-react-app',
      live: 'https://space-quiz-react-app-mi-dhu.netlify.app/',
    },
    image: spaceQuiz,
  },
  {
    slug: 'netflix-clone',
    title: 'Netflix Clone',
    tier: 'earlier',
    kind: 'Clone/UI',
    stack: ['React'],
    tags: ['clone', 'ui', 'streaming'],
    status: 'Live',
    year: 2024,
    summary: 'A front-end clone of a streaming service UI.',
    links: {
      github: 'https://github.com/skrilloscr/netflix-clone-react-app',
      live: 'https://netflix-clone-react-app-m-idh-u.netlify.app/',
    },
    image: netflixClone,
  },
  {
    slug: 'milma-shoppe',
    title: 'Milma Shoppe Delivery App',
    tier: 'earlier',
    kind: 'Web app',
    stack: ['React'],
    tags: ['delivery', 'ecommerce', 'dairy'],
    status: 'In progress',
    year: 2024,
    summary: 'A local delivery shop for a dairy franchise.',
    links: {
      github: 'https://github.com/skrilloscr/Milma-Shoppee-React-App',
      live: 'https://milma-shoppee-react-app.vercel.app/',
    },
    image: milmaShoppe,
  },
];

export const capabilities = [
  { title: 'Web apps', body: 'Full-stack products with accounts, data and real workflows: from idea to deployed app.' },
  { title: 'Construction tech', body: 'Software shaped by site experience: programmes, progress, subcontractors and quality.' },
  { title: 'Immersive websites', body: '3D, motion and scroll-driven experiences that feel crafted, not templated.' },
  { title: 'Tools & automation', body: 'Small, sharp tools that remove repetitive work from a team’s week.' },
];

// TODO(Midhun): replace with real ideas.
export const ideas = [
  { title: 'Site diary on the phone', body: 'Daily site reports with photos and weather in under a minute.', status: 'Exploring' },
  { title: 'Snag list to handover pack', body: 'Turn a snag list into a signed handover document automatically.', status: 'Exploring' },
  { title: 'SitePilot mobile', body: 'Site quality and progress capture for SitePilot AI, offline-first.', status: 'Building' },
];

export const stackGroups = {
  Frontend: ['React', 'Next.js', 'Angular', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Three.js', 'Motion'],
  Backend: ['Node.js', 'Express', 'NestJS'],
  Data: ['MongoDB', 'PostgreSQL', 'Prisma', 'Redis', 'Firebase'],
  Deploy: ['Vercel', 'Netlify', 'Git'],
};
