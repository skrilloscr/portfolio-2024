# Dual Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the CRA single-page portfolio with a Vite + React site split into a Civil Engineering side and a Software Studio side, with nine crafted interactions.

**Architecture:** A static SPA with React Router routes (`/`, `/civil`, `/civil/:slug`, `/studio`, `/studio/:slug`, `*`). All content comes from three data modules (`src/data/`). Reusable interaction components live in `src/components/motion/`, and pages compose them. The two visual worlds are two CSS custom-property themes selected by a `data-theme` attribute (`civil` or `studio`) on the page root.

**Tech Stack:** Node 24, Vite 8, React 19, React Router 8 (declarative mode: `BrowserRouter`/`Routes`/`Route`, imported from `react-router`), Motion 15 (`motion/react`), CSS Modules, Vitest 5 + React Testing Library 16 + jsdom + user-event.

**Spec:** `docs/superpowers/specs/2026-12-22-dual-portfolio-design.md`

## Global Constraints

- Work on `main` in `C:\Users\midhun\portfolio-2024`. Commit locally after each task. **Never push.** Commit identity: `-c user.name="midhun km" -c user.email="139863741+skrilloscr@users.noreply.github.com"`; end messages with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Person name everywhere: **Midhun Manoj** (never "Midhun KM").
- `STUDIO_NAME` default: `"Midhun Manoj — Software Studio"`, defined once in `src/data/site.js`.
- **No client name may appear in any code, data, test, comment or commit message.** The employer is "an educational architecture firm". Clients are described by type plus "Dubai" (spec §5.2 and §5.3 tables give the exact titles and slugs).
- Animate only `transform` and `opacity` (plus `clip-path` or `width` only where unavoidable). Every interaction is interruptible and honours `prefers-reduced-motion` (transform motion becomes opacity-only or none).
- Magnetic and tilt effects only on `(hover: hover) and (pointer: fine)`.
- CSS Modules plus CSS custom properties; no Tailwind; JavaScript (`.jsx`), no TypeScript.
- WCAG AA contrast in both themes; visible focus; every interaction keyboard-operable.
- Images reserve their space (aspect-ratio); no layout shift.

## Review Focus

1. **Unknown slug** (`/civil/nope`, `/studio/nope`): show a "Project not found" state with links to both sides, never crash or render blank. Test in Tasks 7 and 8.
2. **Unusable `localStorage`** (throws in private mode, or holds corrupt JSON): the like heart still toggles in memory and the page doesn't crash. Test in Task 4.
3. **Search with no matches, or extra whitespace/case**: the query is trimmed and matched case-insensitively against the title, stack and tags; zero results show "No projects match "<q>"" plus a Clear button. Test in Task 4.
4. **Rapid repeat clicks on a progress button**: one action per run, and clicks are ignored while the progress state is running. Test in Task 3.
5. **Hard refresh on a deep link on a static host**: rewrites send every path to `index.html` (`vercel.json`, `public/_redirects`). Verified by a test that reads both files, in Task 1.

---

## File Structure

```
index.html                      Vite entry, meta/OG tags, font links
vite.config.js                  react plugin + vitest config (jsdom, setup file)
vercel.json, public/_redirects  SPA rewrites
src/main.jsx                    BrowserRouter + <App/>
src/App.jsx                     route table + AnimatePresence page transitions
src/styles/tokens.css           shared scale, the [data-theme=civil|studio] palettes, fonts
src/styles/global.css           reset, base type, focus ring, reduced-motion defaults
src/data/site.js                PERSON_NAME, STUDIO_NAME, CONTACTS, CV
src/data/civil.js               civilProjects, civilSkills, civilStats
src/data/studio.js              studioProjects, capabilities, ideas, stackGroups
src/lib/storage.js              safe localStorage get/set
src/lib/filterProjects.js       search filter
src/lib/usePageMeta.js          per-route <title> and meta description
src/components/motion/          MagneticButton, TabGlide, ProgressButton, SideSwitch,
                                OriginMenu, SearchExpand, TiltCard, LikeHeart,
                                ImageWithSkeleton, Placeholder (+ .module.css each)
src/components/layout/          TopBar, Footer, ContactSection, PageTransition
src/components/ProjectCard.jsx  shared card (civil and studio variants)
src/pages/                      Landing, Civil, CivilProject, Studio, StudioProject, NotFound
src/assets/                     kept: project screenshots, profile photo, signature, CV PDF
src/test/setup.js               jest-dom, matchMedia mock, localStorage reset
src/**/*.test.jsx               tests next to the code
```

---

### Task 1: Replace CRA with Vite, themes and route skeleton

**Files:**
- Create: `index.html`, `vite.config.js`, `vercel.json`, `public/_redirects`, `src/main.jsx`, `src/App.jsx`, `src/styles/tokens.css`, `src/styles/global.css`, `src/pages/{Landing,Civil,CivilProject,Studio,StudioProject,NotFound}.jsx` (stub: one `<h1>` each), `src/test/setup.js`, `src/App.test.jsx`, `src/deploy.test.js`
- Delete: `public/index.html`, `public/style.css`, `public/mediaqueries.css`, `public/script.js`, `src/index.js`, `src/index.css`, `src/App.js`, `src/App.css`, `src/Components/`, `package-lock.json` (regenerated)
- Modify: `package.json` (rewrite scripts and dependencies), `.gitignore` (add `dist`)

**Interfaces:**
- Produces: `App` (default export of `src/App.jsx`), rendered inside a router by `main.jsx`. Tests render `<MemoryRouter initialEntries={[path]}><App/></MemoryRouter>`.
- Produces: the theme contract. Each page root sets `data-theme="civil"` or `"studio"`. Tokens: `--bg`, `--surface`, `--ink`, `--ink-muted`, `--line`, `--accent`, `--accent-ink`, `--font-sans`, `--font-mono`, `--radius-s|m|l`, `--space-1..10`, `--ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`).

- [ ] **Step 1:** Remove the CRA files listed above. Write `package.json` with scripts `dev: vite`, `build: vite build`, `preview: vite preview`, `test: vitest run`, `test:watch: vitest`. Install: `npm i react react-dom react-router motion` and `npm i -D vite @vitejs/plugin-react vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event`. Expected: install exits 0.
- [ ] **Step 2: Write failing tests.** `src/App.test.jsx`: for each of `/`, `/civil`, `/studio` and `/totally-unknown`, rendering produces a level-1 heading (`getByRole('heading', { level: 1 })`). `/totally-unknown` shows text matching `/not found/i`. `src/deploy.test.js`: `vercel.json` parses and has a rewrite whose `destination` is `/index.html`; `public/_redirects` contains `/*    /index.html   200`.
- [ ] **Step 3:** Run `npm test`. Expected: FAIL (the modules are missing).
- [ ] **Step 4:** Implement the config, stubs, route table, tokens and global CSS. `setup.js` imports `@testing-library/jest-dom/vitest`, defines `window.matchMedia` (returns `matches: false`), and clears `localStorage` `afterEach`. Fonts: the builder picks two families (sans plus mono) and loads them via `<link>` in `index.html`, with `display=swap`.
- [ ] **Step 5:** Run `npm test` and `npm run build`. Expected: all PASS; the build writes `dist/`.
- [ ] **Step 6:** Commit with the message `chore: replace CRA with Vite, router and theme skeleton`.

### Task 2: Content data and integrity tests

**Files:**
- Create: `src/data/site.js`, `src/data/civil.js`, `src/data/studio.js`, `src/data/data.test.js`
- Move: screenshots into `src/assets/studio/` with slug names (`tee-rex.png`, `dino-game.png`, `media-player.png`, `space-quiz.png`, `netflix-clone.png`, `milma-shoppe.png`). Move `round pro pic.png` → `src/assets/profile.png`, and the CV → `src/assets/cv/midhun-manoj-software-cv.pdf`.

**Interfaces:**
- Produces from `site.js`: `PERSON_NAME`; `STUDIO_NAME`; `CONTACTS = { email, linkedin, whatsapp }` (URLs from the current site: `mailto:midhunkmanoj99@gmail.com`, `https://www.linkedin.com/in/mi-dh-un/`, the existing `api.whatsapp.com` link); `CV = { civil: null, studio: <imported pdf url> }`; `SHOW_CIVIL_CV = false`.
- Produces from `civil.js`: `civilProjects: Array<{ slug, title, client, scope: string[], durationDays: number, year: number|null, category: 'Renovation'|'Fit-out'|'Systems/MEP', summary, role: string[], phases: string[], image: string|null, todo: string[] }>`, using the five rows of spec §5.2 exactly (titles, slugs, client wording, days, year, category). Also `civilStats = { count: 5, maxDays: 65, minDays: 17 }`, derived from the projects rather than hand-typed, and `civilSkills: string[]` (placeholder list plus a TODO marker).
- Produces from `studio.js`: `studioProjects: Array<{ slug, title, tier: 'recent'|'earlier', kind: 'Web app'|'Game'|'Clone/UI'|'Website', stack: string[], tags: string[], status: 'Live'|'In progress'|'Shipped', year: number|null, summary, links: { github?: string, live?: string }, image: string|null, detail?: { problem, built, features: string[], role } }>`. It holds 5 recent projects (SitePilot AI as the flagship, `featured: true`; the anonymised business-services 3D site; the cinematic media studio site; MOTH BY CLOTH, github `https://github.com/skrilloscr/MOTH-BY-CLOTH`; Artifitia, github `https://github.com/skrilloscr/artifitia`, live `https://artifitia-fawn.vercel.app`) and 6 earlier ones, with links copied exactly from the old `MainPage.jsx`. Private projects have no `github` link. It also exports `capabilities` (4), `ideas` (3 placeholders with `status: 'Exploring'|'Building'`) and `stackGroups` (frontend, backend, data, deploy).
- Recent project write-ups: draft from `~/sitepilot-ai/README.md`, the business-services site folder and `~/cinematic-media-site/docs`, stripping all client names, and mark each one with `todo: ['Midhun to check write-up']`.

- [ ] **Step 1: Write failing tests** in `data.test.js`:
  - Slugs are unique across each list and match `/^[a-z0-9-]+$/`.
  - Every civil project has `durationDays > 0` and a category from the allowed set.
  - `civilStats` equals `{ count: 5, maxDays: 65, minDays: 17 }`.
  - Exactly one studio project is `featured`, and its slug is `sitepilot-ai`.
  - `studioProjects.filter(p => p.tier === 'recent')` has length 5, and every recent project has `detail`.
  - Every `links.*` value starts with `https://`.
  - `PERSON_NAME === 'Midhun Manoj'`.
  - **Client-name guard:** serialise all three modules to lowercase text, split it into words, take SHA-256 of each word, and assert that none is in a `BANNED_HASHES` set. The set holds the hex SHA-256 of the lowercase client tokens. The builder computes these locally from the names given in the conversation and pastes **only the hashes** into the test. The test also runs over every file under `src/` via `import.meta.glob('/src/**/*.{js,jsx,css}', { query: '?raw', eager: true })`.
- [ ] **Step 2:** Run `npx vitest run src/data`. Expected: FAIL.
- [ ] **Step 3:** Write the three data modules and move the assets.
- [ ] **Step 4:** Run `npx vitest run src/data`. Expected: PASS.
- [ ] **Step 5:** Commit with the message `feat: content data for civil and studio sides`.

### Task 3: Motion primitives: MagneticButton, TabGlide, ProgressButton

**Files:**
- Create: `src/components/motion/{MagneticButton,TabGlide,ProgressButton}.jsx` plus matching `.module.css` and `.test.jsx`, and `src/lib/useFinePointer.js`

**Interfaces:**
- `useFinePointer(): boolean`, true when `matchMedia('(hover: hover) and (pointer: fine)').matches`, updated on change.
- `<MagneticButton as="a"|"button" href? onClick? strength={0.3} children/>`: translates the shell by `strength × offset` and the inner label by `1.5×` that (springs `{ stiffness: 300, damping: 20 }` as the starting point, final values the builder's call), with a capture radius equal to the element's size, and returns to 0 on leave. When `!useFinePointer()` or reduced motion is on, it renders a plain element without motion handlers.
- `<TabGlide tabs={[{ id, label }]} value onChange layoutId/>`: an ARIA `tablist` with roving tabindex; ArrowLeft and ArrowRight move the selection, Home and End jump; the indicator is a `motion.span` with `layoutId`.
- `<ProgressButton label doneLabel="Done" run={() => Promise} />`: has three states, `idle → running → done` (done holds for 1200ms, then returns to idle). `aria-live="polite"` announces the state. Clicks are ignored while it's not idle. The visual morph (button → progress pill → ✓) uses `layout` animation.

- [ ] **Step 1: Write failing tests:**
  - **TabGlide:** pressing ArrowRight on the first tab calls `onChange('second-id')`; the selected tab has `aria-selected="true"`.
  - **ProgressButton:** clicking calls `run` once; while `run`'s promise is pending, a second click doesn't call it again (Review Focus 4); after it resolves, the text "Done" is shown; with fake timers, after 1200ms the label is back.
  - **MagneticButton:** with `matchMedia` returning false, it renders the anchor with its `href` and `pointermove` causes no `transform` style.
- [ ] **Step 2:** Run `npx vitest run src/components/motion`. Expected: FAIL.
- [ ] **Step 3:** Implement, with `useReducedMotion()` from `motion/react` gating the transform motion.
- [ ] **Step 4:** Run the tests. Expected: PASS.
- [ ] **Step 5:** Commit with the message `feat: magnetic button, tab glide and progress button`.

### Task 4: Motion primitives: SideSwitch, OriginMenu, SearchExpand, TiltCard, LikeHeart, ImageWithSkeleton

**Files:**
- Create: `src/components/motion/{SideSwitch,OriginMenu,SearchExpand,TiltCard,LikeHeart,ImageWithSkeleton,Placeholder}.jsx` plus `.module.css` and tests; `src/lib/storage.js`; `src/lib/filterProjects.js` plus test

**Interfaces:**
- `<SideSwitch side="civil"|"studio" onToggle/>`: `role="switch"`, `aria-checked={side==='studio'}`, labelled "Civil" and "Studio". The knob animates with `x` plus `scaleX` stretch (around 1.25 mid-travel) and `scaleY` squash on arrival (keyframes or a spring; values are the builder's call). Space or Enter toggles.
- `<OriginMenu trigger={(props) => node} items={[{ label, href }]} />`: the panel's `transform-origin` is computed from the trigger's rect relative to the panel. It opens with scale 0.96→1 and opacity. Esc closes and returns focus to the trigger; clicking outside closes; it has `aria-expanded` and `aria-controls`.
- `filterProjects(projects, query): projects`: trims and lowercases the query and matches it as a substring of `title`, `stack.join(' ')`, `tags.join(' ')` and `client` when present. An empty query returns everything.
- `<SearchExpand value onChange placeholder="Search projects"/>`: a collapsed icon button (`aria-label="Search projects"`) that expands to an input with width/clip animation and autofocus. Esc clears and collapses. A global "/" key (ignored while another input has focus) opens and focuses it.
- `<TiltCard>children</TiltCard>`: rotateX/rotateY come from the pointer position (max 6°), multiplied by `1 + min(speed/1500, 0.6)`, where speed is the pointer velocity in px/s, clamped to 8°, springing back on leave. Inert on coarse pointers and with reduced motion.
- `storage.get(key, fallback)` / `storage.set(key, value)`: JSON with try/catch; never throws.
- `<LikeHeart id/>`: an `aria-pressed` button labelled "Like <title>", with its state in `storage` under the key `likes` (`{ [id]: true }`). The liquid fill is an SVG heart with a clip path whose wave `path` rises on like and drains on unlike, plus a small overshoot wobble.
- `<ImageWithSkeleton src|null alt ratio="4/3" variant="civil"|"studio"/>`: reserves `aspect-ratio`; shows a skeleton until `onLoad`, then cross-fades the skeleton out and the image in, with a slight scale settle (1.02→1). When `src` is null it renders `<Placeholder variant label="Photo coming soon"/>` (blueprint hatch for civil, grain gradient for studio).

- [ ] **Step 1: Write failing tests:**
  - `filterProjects`: `"  REACT "` matches projects whose stack includes "React"; `"zzz"` returns `[]`; `""` returns all.
  - **SearchExpand:** clicking the icon reveals a textbox with focus; Esc empties the value and collapses it; pressing "/" on `document.body` opens it; pressing "/" while another input has focus does not.
  - **LikeHeart:** clicking toggles `aria-pressed` and persists, so a re-render reads it as liked. When `localStorage.setItem` and `getItem` are stubbed to throw, clicking still toggles `aria-pressed` with no error. When `localStorage.likes = "{bad"`, it renders unliked (Review Focus 2).
  - **SideSwitch:** Space calls `onToggle`; `aria-checked` reflects `side`.
  - **OriginMenu:** opening shows the items; Esc closes it and focus returns to the trigger.
  - **ImageWithSkeleton:** with `src={null}` it renders the text "Photo coming soon"; with a src, the skeleton is present until `fireEvent.load(img)`, then it's gone.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run the tests. Expected: PASS.
- [ ] **Step 5:** Commit with the message `feat: side switch, origin menu, search, tilt, like heart, skeleton image`.

### Task 5: Layout shell: TopBar, Footer, ContactSection, page transitions, page meta

**Files:**
- Create: `src/components/layout/{TopBar,Footer,ContactSection,PageTransition}.jsx` plus CSS, `src/lib/usePageMeta.js`, `src/components/layout/TopBar.test.jsx`
- Modify: `src/App.jsx` (wrap routes in `AnimatePresence mode="wait"` keyed by the top-level section; inner pages render inside `TopBar` and `Footer`)

**Interfaces:**
- `<TopBar side="civil"|"studio" sections={[{ id, label }]} search?={{ value, onChange }}/>`: the name (a link to `/`), `TabGlide` over the section anchors (the active one tracked with IntersectionObserver), an optional `SearchExpand`, and a `SideSwitch` whose toggle navigates to `/studio` or `/civil`. Below 760px the sections move into an `OriginMenu` behind a menu button.
- `<ContactSection side intro/>`: email (with a `ProgressButton` "Copy email" using `navigator.clipboard.writeText`), LinkedIn and WhatsApp from `CONTACTS`.
- `usePageMeta({ title, description })`: sets `document.title` to `` `${title} · Midhun Manoj` `` and updates `meta[name=description]`.
- `<PageTransition>`: fade plus 8px y for inner pages; opacity only under reduced motion.

- [ ] **Step 1: Write failing tests** (TopBar inside MemoryRouter at `/civil`): the switch is unchecked; clicking it navigates so that the `/studio` route's heading renders; the name link has `href="/"`; at a narrow width (mock `matchMedia('(max-width: 760px)')` true), a "Menu" button is present instead of the tablist.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run `npm test`. Expected: all PASS.
- [ ] **Step 5:** Commit with the message `feat: top bar, footer, contact and page transitions`.

### Task 6: Landing page (split verticals)

**Files:**
- Modify: `src/pages/Landing.jsx`; Create: `src/pages/Landing.module.css`, `src/pages/Landing.test.jsx`

**Interfaces:**
- Consumes: `MagneticButton`, `PERSON_NAME`, `STUDIO_NAME`, `civilStats`, the profile image.
- Layout: two `<section>`s in a row. The civil half has `data-theme="civil"` and a flex-basis of 55%; the studio half has `data-theme="studio"` and 45%. On hover or focus-within, a half animates to 65% (spring). Below 760px they stack (civil first), each at least 50svh. Each whole half is one link (`/civil`, `/studio`) with the CTA as its visible label: "View profile" and "See the work". The `<h1>` is `PERSON_NAME`. Eyebrows read "Civil Engineering" and "Software Studio", with the lines "Project Engineer · educational architecture" and "Ideas → shipped software". Clicking a half runs the expand transition (that half's `motion` layout grows to 100% before navigating; under reduced motion it navigates immediately).

- [ ] **Step 1: Write failing tests:** the `h1` text is "Midhun Manoj"; there is a link named /view profile/i with `href="/civil"` and one named /see the work/i with `href="/studio"`; the civil half contains "Civil Engineering".
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement. The visual design follows spec §6 (blueprint grid and dimension ticks on civil; grain and mono metadata on studio). Apply the `impeccable` / `design-taste-frontend` guidance.
- [ ] **Step 4:** Run the tests. Expected: PASS.
- [ ] **Step 5:** Commit with the message `feat: split landing page`.

### Task 7: Civil side: profile page and case studies

**Files:**
- Modify: `src/pages/Civil.jsx`, `src/pages/CivilProject.jsx`; Create: `src/components/ProjectCard.jsx` plus CSS, page CSS modules, `src/pages/Civil.test.jsx`, `src/pages/CivilProject.test.jsx`

**Interfaces:**
- `<ProjectCard project variant="civil"|"studio" to/>`: `TiltCard` > link to the detail page, with `ImageWithSkeleton`, a title, a meta line (civil: client · `${durationDays} days` · year when present; studio: kind · stack · status) and a `LikeHeart`. Cards enter with a stagger (40ms) on scroll-into-view.
- Civil page sections (ids feed the TopBar): `projects`, `about`, `tools`, `contact`.
  - Hero: "Midhun Manoj, Project Engineer"; the headline is the builder's copy about delivering education spaces on tight timelines. A stats row comes from `civilStats` ("5 education projects", "each delivered in 65 days or less", "fastest: 17 days") framed with dimension-line ticks. CTAs: `ProgressButton` "Download CV" only when `SHOW_CIVIL_CV` is true, and `MagneticButton` "Contact" → `#contact`.
  - Projects: `TabGlide` filters All · Renovation · Fit-out · Systems/MEP, a `SearchExpand` in the TopBar (`filterProjects`), and a grid of `ProjectCard`. Zero results show the Review Focus 3 empty state.
  - About: the role description (spec §5.2 item 3), B.Sc. Electronics, and a link "I also build software → SitePilot AI" to `/studio/sitepilot-ai`.
  - Tools: `civilSkills`.
- `CivilProject` (`/civil/:slug`): a hero image, a facts strip (client, duration, year, category), the summary, scope list, role list, phases, a before/after `Placeholder` pair, and next/previous links (wrapping around). An unknown slug renders "Project not found" with links to `/civil` and `/studio`.
- `usePageMeta` on both pages; the case-study title is `project.title`.

- [ ] **Step 1: Write failing tests:**
  - `/civil` shows 5 project cards; clicking the "Fit-out" tab leaves 1 card titled "Shell & Core to Premium Nursery"; the stats text includes "17".
  - The "Download CV" button is absent (because `SHOW_CIVIL_CV` is false).
  - `/civil/premium-nursery-fit-out` shows "65 days" and a "Next project" link.
  - `/civil/nope` shows /project not found/i and a link to `/civil` (Review Focus 1).
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run `npm test`. Expected: all PASS.
- [ ] **Step 5:** Commit with the message `feat: civil profile and case study pages`.

### Task 8: Studio side: studio page and project detail

**Files:**
- Modify: `src/pages/Studio.jsx`, `src/pages/StudioProject.jsx`; Create: page CSS modules, `src/pages/Studio.test.jsx`, `src/pages/StudioProject.test.jsx`

**Interfaces:**
- Consumes: `ProjectCard variant="studio"`, `studioProjects`, `capabilities`, `ideas`, `stackGroups`, `STUDIO_NAME`, `CV.studio`.
- Studio page sections: `work`, `build`, `ideas`, `stack`, `contact`.
  - Hero: `STUDIO_NAME`, "Ideas → shipped software", a `MagneticButton` "Have an idea? Let's talk" → `#contact`, and a `ProgressButton` "Download CV" (fetches `CV.studio` as a blob and triggers the download).
  - Work: a featured SitePilot AI card (wide), the recent grid, then "Earlier builds" (compact cards whose GitHub and Live buttons link out directly and which have no detail link). `TabGlide` filters All · Web apps · Websites · Games · Clones/UI. `SearchExpand` uses `filterProjects` across both tiers.
  - What I build (4 tiles), Ideas in progress (status chips), Stack (grouped).
- `StudioProject` (`/studio/:slug`): only recent projects resolve; an earlier-tier or unknown slug shows "Project not found". It renders a facts strip (kind, stack, status, year, and links only when present), then problem, what was built, features and role, plus next/previous among the recent projects.
- The tone is neutral (spec §11): no "hire me", pricing or availability wording.

- [ ] **Step 1: Write failing tests:**
  - `/studio` shows "SitePilot AI" in a featured region and 5 recent plus 6 earlier projects.
  - Searching "netflix" leaves only the Netflix Clone card; searching "zzz" shows the empty state, and its Clear button restores all cards.
  - The earlier-build "Dino Game" has a link to `https://dino-run-react-app.netlify.app/`.
  - `/studio/sitepilot-ai` renders no GitHub link.
  - `/studio/dino-game` and `/studio/nope` show /project not found/i.
  - The page text contains no `/hire me|pricing/i`.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run `npm test`. Expected: all PASS.
- [ ] **Step 5:** Commit with the message `feat: studio page and project detail`.

### Task 9: 404, metadata, cleanup and real-browser verification

**Files:**
- Modify: `src/pages/NotFound.jsx`, `index.html` (OG/Twitter tags with `og:title` "Midhun Manoj — Civil Engineer & Software Studio", a description, and `og:image` → `public/og.png` as a placeholder made by the builder; a favicon from the signature or a monogram), `README.md` (how to run, how to add a project or photo, where `STUDIO_NAME` and the contacts live, the content TODO list from spec §9)
- Delete: unused assets (`arrow.png`, `bggif2.gif`, `checkmark.png`, `education.png`, `experience.png`, `vector.png`, `project-1.png`, `project-4.png`, and any others not imported, checked with grep)

- [ ] **Step 1:** NotFound shows "Page not found" with links to both sides (the existing App test from Task 1 covers it).
- [ ] **Step 2:** Run `npm test` and `npm run build`. Expected: all PASS; the build has no warnings about missing assets.
- [ ] **Step 3:** Run `npm run preview` and check in a real browser at 375×812 and 1440×900:
  - every route and deep-link refresh works;
  - the landing hover/expand, side switch squash, tab glide, magnetic CTAs, tilt, liquid heart, search "/" shortcut, progress buttons and mobile origin menu all behave;
  - with OS reduced motion on (emulated), there is no transform motion;
  - there is no horizontal scroll and no layout shift on load;
  - keyboard-only navigation reaches every control with a visible focus ring.

  Take screenshots for the user. Fix what's found.
- [ ] **Step 4:** Run the `review-animations` and `impeccable` critique passes on the running site, and apply the material fixes.
- [ ] **Step 5:** Run the client-name guard test once more, then `git grep -i` for the banned tokens (typed in the shell only, never written to a file). Expected: no matches.
- [ ] **Step 6:** Commit with the message `feat: 404, metadata, cleanup and polish`. Do not push.
