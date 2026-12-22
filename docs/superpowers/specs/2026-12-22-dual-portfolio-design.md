# Dual Portfolio Redesign — Design

Date: 2026-12-22
Owner: Midhun Manoj
Status: Draft, awaiting approval

## 1. Intent

Midhun's existing portfolio (this repo, Create React App, one 580-line `MainPage.jsx`) presents him as a junior "MEARN stack developer". That is no longer who he is:

- **Civil engineering is his main career.** He is a Project Engineer at an educational architecture firm in Dubai, delivering school and nursery fit-outs and renovations on tight timelines.
- **Software is his side venture**: an independent "studio" where he builds his own ideas (MERN and other software). It has no name or logo yet.

The new site presents both, starting from a landing page split into two verticals. The civil side is a professional profile that builds credibility with employers and clients. The software side presents a small studio and its work, not a job-seeker's CV.

**Success:** a visitor reaches the side that's relevant to them within one click. The civil side reads as a credible, results-driven engineer, and the studio side reads as a real, growing venture. The interactions feel crafted, with the nine named animations below used deliberately. The site is local-first: build and preview now, push to GitHub later.

## 2. Goals, non-goals, anti-goals

**Goals**
- A split landing page with two verticals: Civil Engineering (primary, visually weighted) and Software Studio.
- The civil side shows the five education projects as case studies, with photo placeholders.
- The studio side shows the six existing apps as studio work, plus "ideas in progress".
- All content lives in data files. Adding a project or changing the studio name never requires touching layout code.
- The nine interaction animations, implemented well and respecting `prefers-reduced-motion`.
- Fully responsive, so mobile is first-class.

**Non-goals (v1)**
- No backend: no contact form submission server, no CMS, no global "like" counts.
- No blog.
- No real photos yet (placeholders only).
- No deployment or push yet.

**Anti-goals** (a failure even if it works)
- Looking like a generic AI or template portfolio.
- The civil side feeling secondary or less polished than the software side.
- Animations that slow the page, block clicks or feel gimmicky. Motion must be interruptible and purposeful.
- The software side reading as a beginner's tutorial projects. They are presented as early studio products.

## 3. Constraints

- Same repo (`skrilloscr/portfolio-2024`), replacing the CRA app in place on `main`. Git history is kept. Nothing is pushed until Midhun says so.
- Name everywhere: **Midhun Manoj** (not "Midhun KM").
- The studio name is a single config value. For now the studio side uses Midhun's own name ("Midhun Manoj — Software Studio").
- Do not name Midhun's employer. Describe it as "an educational architecture firm". Do not name any client on either side (see §5.2 and §5.3).
- Static hosting (Vercel or Netlify) must work, so SPA rewrites are needed.

## 4. Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| **A. Vite + React + React Router + Motion** | Familiar to Midhun, fast, simple static deploy. As a single-page app it has weaker SEO and link previews. | **Chosen by Midhun** |
| B. Next.js + Motion | Better SEO, link previews and image optimisation, but heavier to learn and maintain. | Rejected for now; revisit if the studio becomes a real firm site. |
| C. Keep CRA and restyle | CRA is unmaintained, and the monolithic file fights the animations. | Rejected |

## 5. Information architecture

Routes:

| Route | Page |
|---|---|
| `/` | Split landing page |
| `/civil` | Civil profile |
| `/civil/:slug` | Civil project case study |
| `/studio` | Software studio |
| `/studio/:slug` | Studio project detail |
| `*` | 404 page, with links to both sides |

A **persistent top bar** on all inner pages holds: the name or logo (linking to `/`), the section nav (with a gliding tab indicator), project search, and the **Civil ⇄ Studio switch**. On mobile, the section nav collapses into an origin-aware menu.

### 5.1 Landing (`/`)
- Two vertical halves, side by side on desktop and stacked on mobile (civil on top).
- Civil gets about 55% of the width and Studio about 45% by default. Hovering or focusing a half widens it (to about 65%) with a spring. Clicking a half navigates there, and the clicked half expands to full screen as the page transition.
- Civil half: the light "blueprint" world, with the eyebrow "Civil Engineering", "Midhun Manoj, Project Engineer", one line of positioning, and a magnetic CTA "View profile".
- Studio half: the dark world, with the eyebrow "Software Studio", "Ideas → shipped software", and a magnetic CTA "See the work".
- Name and photo are shared across the seam.

### 5.2 Civil (`/civil`)
1. **Hero**: "Midhun Manoj, Project Engineer, educational architecture". Headline about delivering education spaces on tight timelines. A key-numbers row: **5 education projects · each delivered in 65 days or less · fastest: 17 days**. CTAs: "Download CV" (button-to-progress) and "Contact".
2. **Projects**: filter tabs (tab glide), All · Renovation · Fit-out · Systems/MEP. Cards (velocity tilt, skeleton handoff, liquid heart) show the photo placeholder, client, location, scope, duration and year if known.
3. **About**: the role, what a project engineer does on these jobs (coordination, approvals and inspections, schedule, live-site safety), and his education (B.Sc. Electronics, kept as-is from the current site).
4. **Tools / skills**: placeholder list for Midhun to fill (for example AutoCAD, MS Project, Excel). Marked TODO in the data.
5. **Contact**: email, LinkedIn and WhatsApp (reused from the current site).

Civil projects (`src/data/civil.js`):

**No client is named anywhere** (not on the page, in slugs, in titles or in meta tags). Each project gets a descriptive name that matches its scope, and the client is described only by type plus "Dubai". This was Midhun's decision.

| slug | Public title | Client as shown | Scope | Duration | Year | Category |
|---|---|---|---|---|---|---|
| school-canteen-labs-renovation | Canteen, Café & Labs Renovation | British-curriculum school, Dubai | Renovation of canteen, café and science labs | 50 days | 2025 | Renovation |
| school-sports-flooring | Rubber Sports Flooring | Private school, Dubai | Rubber flooring works | 17 days | — | Renovation |
| premium-nursery-fit-out | Shell & Core to Premium Nursery | Premium nursery, Dubai | Shell and core (GF + FF) in mall premises, converted to a premium nursery, including all authority approvals and inspections | 65 days | — | Fit-out |
| school-cctv-control-room | Office to CCTV Control Room | Private school, Dubai | Office space converted to a CCTV room, complete makeover | 20 days | — | Systems/MEP |
| campus-upgrades-padel-lighting | Campus Upgrades & Padel Court Lighting | College campus, Dubai | CCTV room conversion, office extension, padel court floodlighting | 20 days | — | Systems/MEP |


Case study page (`/civil/:slug`): hero placeholder image, a facts strip (client, location, duration, year, category), brief, scope list, "my role", a timeline or phases (placeholder text clearly marked TODO), a before/after placeholder pair, and next/previous project links.

### 5.3 Studio (`/studio`)
1. **Hero**: "{STUDIO_NAME}: ideas → shipped software", with a short line about building MERN and web products independently. CTA "Have an idea? Let's talk".
2. **What I build**: three or four capability tiles (web apps, MERN products, interactive and front-end experiences, tools).
3. **Work**: search expand, tab glide filters, velocity-tilt cards, skeleton handoff, liquid heart, and GitHub and Live links when they exist and are public. It has two tiers:
   - **Recent work** (featured, larger cards), from Midhun's GitHub and his local projects:
     - **SitePilot AI**, the flagship: a multi-project construction and fit-out project-management platform (programme, critical path, baselines, submissions, progress roll-up). Its stack is a Next.js, NestJS and Prisma monorepo. It's the bridge between both sides: software built by a civil project engineer. The civil page links to it too. The repo `site-pilot-ai` is private, so it gets no GitHub link.
     - **Bilingual 3D business-services website** (slug `business-services-3d-site`): a premium EN/AR site (full RTL) with a 3D front end for a Dubai business-setup and PRO services firm. Client work, never named. No public link.
     - **Cinematic 3D media studio website** (slug `cinematic-media-site`): a 3D scroll-driven site for a Dubai product photography and video company. Client work in progress, never named. No public link.
     - **MOTH BY CLOTH**: a clothing store (public repo, July 2026).
     - **Artifitia**: a MERN project (public repo, live at artifitia-fawn.vercel.app).
   - **Earlier builds**: T-Rex Online Store, Dino Game, Media Player, Space Quiz Mania, Netflix Clone and Milma Shoppe Delivery App, with their existing screenshots. The links are kept exactly as they are on the current site.
   - **Detail pages (`/studio/:slug`)** exist only for the five recent projects; earlier builds link straight to GitHub or Live (builder's call, decided in review). A detail page has: a hero screenshot placeholder, a facts strip (type, stack, status, year, links when public), the problem, what was built, key features (3–5), and "my role", plus next/previous links. For private projects the write-up is the only content, so the text is drafted from each project's own docs and marked TODO for Midhun to check.
   - Screenshots for the recent projects use placeholders until they're captured from the running apps.
   - All five recent projects appear. Client work is anonymised as above. SitePilot AI, MOTH BY CLOTH and Artifitia keep their own names.
4. **Ideas in progress**: two or three placeholder idea cards, with status chips (Exploring / Building), marked TODO for Midhun.
5. **Stack**: grouped tech (frontend, backend, data, deploy) from the current skill list. Proficiency labels ("Intermediate") are dropped.
6. **Contact**: same channels, with studio-flavoured copy.

### 5.4 Content model
- `src/data/site.js`: `PERSON_NAME = "Midhun Manoj"`, `STUDIO_NAME` (default `"Midhun Manoj — Software Studio"`), contacts, and CV paths.
- `src/data/civil.js` and `src/data/studio.js`: arrays of projects, skills and ideas.
- Images: one `image` field per project. When it is `null`, the component renders a styled placeholder (blueprint hatch on civil, a gradient or noise on studio) labelled "Photo coming soon". Replacing a placeholder means dropping a file into `src/assets/civil/` and setting the field.

## 6. Visual direction

Two worlds that share one typographic system, so the site reads as one person.

- **Civil, "blueprint"**: a warm paper background (off-white), deep ink-navy text, a faint drafting grid, hairline rules, dimension-line details (small ticks and arrows framing the key numbers), and monospaced technical labels.
- **Studio, "night workshop"**: a near-black background, soft off-white text, one bright accent colour, subtle grain, and code-editor details (monospaced metadata, status chips).
- **Shared**: one sans-serif display/body family plus one monospace family, the same spacing scale and the same radii. The exact typefaces and tokens are left to the builder, within the taste constraints below.
- Guided by the installed `impeccable`, `design-taste-frontend` and `emil-design-eng` skills: no generic gradients-and-glass template look, no emoji icons, and real typographic hierarchy.
- The old site's fonts (Caveat, Pixelify and so on), `public/style.css`, `mediaqueries.css` and `script.js` are removed. The signature image can be kept for the landing page or footer at the builder's discretion.

## 7. Motion spec (the nine requested interactions)

Library: **Motion** (`motion/react`). Everything is interruptible and respects `prefers-reduced-motion`; under reduced motion, transforms are replaced by opacity changes or no motion at all.

| # | Interaction | Where | Behaviour |
|---|---|---|---|
| 1 | Toggle squash | Civil ⇄ Studio switch in the top bar | The knob stretches along its direction of travel and squashes on arrival (spring). Toggling navigates to the other side and keeps the equivalent section where possible. |
| 2 | Magnetic button | Landing CTAs, hero CTAs | Pointer-only: the button translates toward the cursor within a small radius (a few px), with the label moving slightly more than the shell, and springs back on leave. Disabled on touch. |
| 3 | Tab glide | Section nav, project filter tabs | A shared-layout indicator glides between the active tabs. |
| 4 | Skeleton handoff | Project cards and case-study images | The skeleton shape cross-fades and morphs into the real card or image once loaded, with no layout shift. |
| 5 | Button to progress | "Download CV" and "Copy email" | The button shrinks into a progress pill, fills, then resolves to ✓ before returning to its label. The download is real. |
| 6 | Origin-aware menu | Mobile nav menu, any dropdown | Scales and fades from the trigger's position (transform-origin set from the trigger), not from the centre. |
| 7 | Search expand | Top bar on project listing pages | An icon button expands into an input. Typing filters the visible project cards live, Esc collapses it, and "/" focuses it. |
| 8 | Velocity tilt | Project cards (pointer devices) | The tilt angle depends on pointer position, amplified by pointer velocity and clamped to a few degrees, and springs back on leave. |
| 9 | Liquid heart | Like button on each project card or detail page | The heart fills with a liquid wobble on like and drains on unlike. The state is stored per visitor in `localStorage` only (no global count). |

**Page transitions:** from the landing page, the chosen half expands into the page. Between inner pages there is a short fade or slide. Transitions are built with `AnimatePresence` on routes.

## 8. Engineering

- **Stack:** Vite, React 18+, React Router, Motion. Styling uses CSS Modules plus CSS custom properties for the two themes (no Tailwind, which keeps it close to what Midhun knows). JavaScript (JSX); TypeScript is not required.
- **Structure:** `src/pages/` (Landing, Civil, CivilProject, Studio, StudioProject, NotFound), `src/components/` (TopBar, SideSwitch, MagneticButton, TabGlide, ProjectCard, LikeHeart, ProgressButton, SearchExpand, OriginMenu, ImageWithSkeleton, Placeholder…), `src/data/`, `src/assets/`.
- **Accessibility:** semantic landmarks, visible focus, keyboard support for every interaction (switch, tabs, search, menu), alt text from data, and colour contrast to WCAG AA in both themes.
- **Performance:** lazy-load route pages and images, animate only transform and opacity, and no layout shift (images reserve their space).
- **SEO basics:** a per-route `<title>` and meta description, Open Graph tags on `index.html`, and favicons.
- **Deploy-readiness:** an SPA rewrite config for Vercel (`vercel.json`) and Netlify (`_redirects`), with no actual deploy.
- **Tests:** Vitest + React Testing Library for routing (every route renders), data integrity (every project has the required fields and unique slugs), search filtering, the like toggle persisting, and reduced-motion behaviour. Then a manual check in a real browser at desktop and mobile widths.
- **Old code:** CRA files, `public/*.css`, `public/script.js` and the unused assets are removed. The project screenshots, profile photo, contact icons as needed, and the signature are kept.

## 9. Content to come from Midhun (placeholders until then)

- Project photos (before and after) for the civil projects.
- Years for the four civil projects other than the canteen, café & labs renovation.
- Civil tools and skills, and a civil CV PDF. Until it exists, the civil "Download CV" button is hidden behind a data flag.
- An updated software CV (the current one is from January 2024). Until it's replaced, the studio side uses the current file.
- Ideas-in-progress content.
- Studio name and logo, whenever they're ready.

## 10. Left to the builder

- Exact typefaces, colour tokens, spacing scale and component visuals, within §6.
- Exact spring values, durations and easing for each interaction, within §7.
- Copywriting for headlines and section intros (in plain, confident language, without marketing fluff).
- Placement of the signature image.
- The exact component breakdown and file names.

## 11. Calls made without Midhun's explicit answer (to check)

- **Contacts:** one shared set for both sides in `site.js`: the current email (midhunkmanoj99@gmail.com), LinkedIn, and the current WhatsApp number. A UAE number can replace it with a one-line change once he gives one.
- **Studio stance:** neutral. It is presented as an independent studio showing selected work and its own products, with the CTA "Have an idea? Let's talk". There is no "hire me" language, no pricing and no availability badge, so it sits comfortably next to his full-time role.
