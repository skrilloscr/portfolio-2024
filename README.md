# Midhun Manoj: portfolio

Two sides, one site: **Civil Engineering** (`/civil`) and the **Software Studio** (`/studio`). The landing page at `/` splits between them.

Built with Vite, React, React Router and Motion.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # unit tests (Vitest)
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Change the content

All the content is in three files. You never need to touch the page layouts.

| What | Where |
|---|---|
| Your name, the studio name, email, LinkedIn, WhatsApp, CVs | `src/data/site.js` |
| Civil projects, skills, "How I run a job" | `src/data/civil.js` |
| Software projects, "What I build", ideas, stack | `src/data/studio.js` |

- **Rename the studio:** change `STUDIO_NAME` in `src/data/site.js`. It updates everywhere.
- **Add a photo to a project:** put the image in `src/assets/civil/` (or `src/assets/studio/`), import it at the top of the data file, and set that project's `image`. Until then the project shows a "Photo coming soon" placeholder.
- **Add the civil CV:** put the PDF in `src/assets/cv/`, import it in `site.js` as `CV.civil`, and set `SHOW_CIVIL_CV = true`.
- **Add a project:** copy an existing entry in the data file and change it. The `slug` becomes the page address (`/civil/<slug>`), so use lowercase words joined by dashes.

- **Your photos:** `src/assets/photos/` holds three crops of your photos: `portrait.webp` (contact sections), `smiling.webp` (civil "About" title block) and `thinking.webp` (studio founder card). To swap one, keep the file name and roughly the same shape.
- **Your avatar:** `src/assets/avatar/` holds three illustrated poses generated from your photos with the prompts in `docs/avatar-prompts.md`, cut out to transparent WebP: `pose-neutral` (landing badge), `pose-civil` (hard hat: civil hero, top bar), `pose-handover` (holding keys: civil contact, 404), `pose-studio` (headphones, peeking over the studio terminal), `pose-idea` (studio Ideas section) and `pose-wave` (studio contact). `src/components/story/Avatar.jsx` picks one per side (or the `pose` prop), turns it slightly toward the pointer and blinks. To add a pose, generate it from the same prompt sheet at 1024×1024 with the face in the same place, cut out the background, save it as `pose-<name>.webp` and add it to `POSES` in that file. Each pose has its own eyelid positions in `FACES` at the top of that file; measure them for a new pose.

## The two storylines

- **Civil reads as a site programme:** Survey (hero), Programme (every job to scale), Structure (projects), Fit-out (the nursery builds itself as you scroll, day 0 to 65), Method, Handover (an about section drawn as a drawing title block).
- **Studio reads as a git log:** init (a terminal types the idea), feat (SitePilot rises out of a tilted browser window), build (work), ci (what I build, as a pipeline), branch (ideas), deps (stack as `package.json`), merge (the founder), deploy (contact).
- The progress spine on the left (programme for civil, commit graph for studio) only shows on wide screens.
- Display fonts: Big Shoulders Stencil (civil) and Martian Mono (studio), both under the SIL Open Font License, loaded from Google Fonts.
- Everything moving respects "reduce motion": the build shows finished, text appears at once, and nothing tilts.

**Never write a client's real name** in these files. Describe each client by type plus "Dubai" (for example "Private school, Dubai"). A test fails if a known client name appears in the code.

## Still to add

- Before and after site photos for the civil projects
- Years for four of the civil projects
- Check the drafted wording: civil "My role" bullets and phases, "How I run a job", and the studio project write-ups
- Your real civil skills and tools list
- A civil CV, and an updated software CV (the current one is from January 2024)
- Your real "Ideas in progress"
- Screenshots for the five recent software projects
- A UAE WhatsApp number, if you want one
- Once the site has a domain: make `og:image` in `index.html` a full URL (for example `https://your-domain/og.png`) so link previews work everywhere

## Deploy

It's a static site. Both Vercel (`vercel.json`) and Netlify (`public/_redirects`) are configured, so direct links like `/civil/premium-nursery-fit-out` also work after a page refresh.
