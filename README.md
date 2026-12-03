<div align="center">

# Viswesh Kesarla — Portfolio

**An editorial dark-grid digital scrapbook with interactive 3D motorsport visuals, draggable project collages, synthesized Web Audio, and a 6-game in-browser arcade.**

<p>
  <img src="https://img.shields.io/badge/Next.js-16-080807?style=flat-square&logo=nextdotjs&logoColor=f5f5f0&labelColor=0f0f0e" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-080807?style=flat-square&logo=react&logoColor=e8a33d&labelColor=0f0f0e" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-080807?style=flat-square&logo=typescript&logoColor=f5f5f0&labelColor=0f0f0e" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-080807?style=flat-square&logo=tailwindcss&logoColor=e8a33d&labelColor=0f0f0e" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Three.js-R3F-080807?style=flat-square&logo=threedotjs&logoColor=f5f5f0&labelColor=0f0f0e" alt="Three.js & React Three Fiber" />
  <img src="https://img.shields.io/badge/GSAP-ScrollTrigger-080807?style=flat-square&logo=greensock&logoColor=e8a33d&labelColor=0f0f0e" alt="GSAP" />
  <img src="https://img.shields.io/badge/Code_License-MIT-d1483f?style=flat-square&labelColor=0f0f0e" alt="MIT License (Code)" />
</p>

[Features](#features) · [Tech Stack](#tech-stack) · [Getting Started](#getting-started) · [Project Structure](#project-structure) · [Editing Content](#editing-content) · [Design System](#design-system) · [License](#license)

</div>

---

> Static at build time — no CMS, no database, no backend. Every project, photograph, experience entry, and game catalog item lives in typed files under `data/`.

## Features

### 3D Motorsport Experience
- **Interactive 3D Racing Line** — A glowing Three.js track runs behind the homepage while the camera drives down it on scroll, swaying toward the cursor as streaming particles and timing gantries mark each section. Clicking empty space fires a light pulse down the line.
- **Wireframe F1 Car & Low-Poly Driver** — A wireframe F1 car idles at the start beside a low-poly Viswesh figure (white tee, grey jeans, white sneakers):
  - Greets visitors after the intro, tracks the cursor with his head, and talks via speech bubbles on hover (or press-and-hold on touch) — automatically skipping bubbles that would cover page content.
  - Click him (or scroll past) and he jogs over, climbs into the cockpit, and drives ahead of the camera — tyres rolling with speed, front wheels steering into bends, drifting tail-out, and pulling past a chequered finish line at the footer where he steps out to wave (`"let's talk ↓"`).
  - **Easter eggs:** double-click the driver for a spin; click the moving car five times quickly for a donut; keyboard users get a focus-visible *"Send the driver to the car"* button.
- **Floating Hero Wireframes** — Wireframe models of a camera, `</>`, a network node, a database stack, and a chip hover near the start, tracking the cursor, swelling on hover, and spinning with a flash on click.
- **F1 Start-Lights Intro** — Five pairs of red lights, a randomized hold, then lights out on initial load (click or press any key to skip; bypassed under reduced motion and client-side navigations).
- **Persistent `LAP` Clock** — Times how long you have been on the site from initial arrival, surviving client-side route transitions.

### Digital Scrapbook & Tactile UI
- **Draggable Project Collages** — The Covenant, ReMem, RelayQueue, and URL Shortener scrapbooks consist of individually draggable pieces built on pointer events (no snap-back). On touch devices they remain fixed so swiping scrolls smoothly and taps open the project.
- **3D Photography Wall & Lightbox** — Prints hang on a curved CSS 3D wall with drag inertia on both the homepage and `/photography` (replacing the photo grid before first paint where supported). Click any photograph to open a full-screen lightbox.
- **Tactile Hover & Custom Cursor** — Project and game cards tilt toward the cursor with a moving highlight; collages ripple and colour-split proportional to cursor speed; magnetic CTAs pull subtly toward the pointer. A soft custom cursor grows over interactive `[data-cursor]` targets.
- **View Transitions & Section Nav** — Top navigation scrolls smoothly to homepage sections in place (and returns to them from inner routes), while route changes wipe cleanly via React's `<ViewTransition>`. Full reloads always reset cleanly to the hero.

### Scroll-Driven Motion
- Pinned horizontal project rail (`HorizontalRail`), stage-by-stage animated project pipelines (`FlowStrip`), looping RAG pipeline glow for the Wipro experience card, word-by-word headline reveals (`SplitHeading`), telemetry-style decoding labels (`ScrambleLabel`), scroll-accelerated draggable skills ticker (`SkillsTicker`), count-up metrics (`AnimatedNumber`), and a chequered finish-line footer.

### In-Browser Arcade
Every game lives in a CSS 3D arcade cabinet (marquee, side panels, bezel, and control deck tilting toward the cursor, auto-scaled to fit the viewport) and is lazy-loaded as its own JS chunk on demand. Homepage game cards open directly in place.

| Game | Tagline | Controls |
|---|---|---|
| **2048** | Slide, merge, reach the tile. | Arrows / Swipe |
| **Flappy Flyer** | One tap. Don't clip a pipe. | Space / Tap |
| **Word Guess** | Six tries, five letters. | Keyboard / Tap |
| **Memory Match** | Flip two, find the pair. | Click / Tap |
| **Connect Four** | Four in a row wins (vs. AI). | Click / Tap |
| **Reaction Time** | How fast are you, really? | Click / Tap |

### Synthesized Web Audio
- Zero audio files — retro sound effects (`click`, `pop`, `success`, `fail`, `score`, `whoosh`) and the car's pull-away engine note are synthesized on the fly via Web Audio oscillators (`lib/sound.ts`).
- **Off by default** — opt-in from the navbar toggle and persisted per visitor in `localStorage`.

> [!NOTE]
> **Progressive enhancement:** The 3D racing line also runs on phones and tablets in a lighter mode (1× pixel ratio, tap driver or scroll to drive). Heavy cursor-driven effects (3D photo wall, card tilt, hover distortion, pinned rail, hero wireframes) are gated on fine pointers without `prefers-reduced-motion` (`lib/useRichMotion.ts`). Under `prefers-reduced-motion` (including when Windows' *Animation effects* setting is turned off), no 3D runs and `three` is never downloaded.

## Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/docs) + [React 19](https://react.dev) | App Router, Turbopack, Server Components, `<ViewTransition>` |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) | Strict typing across components and `data/` modules |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/docs) | CSS-first `@theme inline` tokens in `app/globals.css` (no config JS) |
| **Motion** | [GSAP](https://gsap.com/docs/v3/) + [Lenis](https://github.com/darkroomengineering/lenis) | ScrollTrigger timelines synced with smooth scrolling |
| **3D Graphics** | [Three.js](https://threejs.org/docs/) + [@react-three/fiber](https://r3f.docs.pmnd.rs/) | Lazy-loaded track scene, F1 car, driver, and hero wireframes |
| **Audio** | Web Audio API | Synthesized oscillators on the fly in `lib/sound.ts` — zero audio assets |
| **Typography** | [`next/font/google`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) | Space Grotesk, Inter, IBM Plex Mono, Caveat |

### Routes

| Route | Purpose |
|---|---|
| `/` | Homepage — 3D track, hero, selected projects rail, experience, photography wall, arcade teaser, about & contact |
| `/projects` | Full project index |
| `/projects/[slug]` | Project detail pages with interactive collages & pipeline strips (statically generated) |
| `/work` | Full work-experience view |
| `/photography` | Full gallery with 3D photo wall / asymmetric grid + lightbox |
| `/playground` | Full 6-game arcade inside CSS 3D cabinets |
| `/about` | Bio, background, and contact links |
| `/sitemap.xml`, `/robots.txt` | Generated metadata routes (`app/sitemap.ts`, `app/robots.ts`) |

## Getting Started

**Prerequisites:** Node.js `20.9+` (developed and tested on Node `24`) and `npm`.

```bash
git clone https://github.com/visweshdev/portfolio-website.git
cd portfolio-website
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) (or `http://127.0.0.1:3000`, allowed via `allowedDevOrigins` in `next.config.ts`).

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local Next.js development server (Turbopack) |
| `npm run build` | Build production bundle and run type-checking |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint across the repository |
| `npx tsc --noEmit` | Run TypeScript type-checking without emitting a build |

## Project Structure

```text
├── app/                                # Next.js App Router pages & metadata routes
│   ├── layout.tsx                      # Root layout — fonts, SmoothScroll, CustomCursor, Navigation, Footer
│   ├── template.tsx                    # Wraps routes in <ViewTransition> for page-wipe transitions
│   ├── page.tsx                        # Homepage composing all landing sections
│   ├── not-found.tsx                   # Custom 404 page
│   ├── globals.css                     # Design tokens, .page-pad grid, paper/tape/cursor utilities
│   ├── icon.svg, apple-icon.tsx        # Monochrome V favicon & Apple touch icon
│   ├── opengraph-image.tsx             # Generated social-preview card (per-project cards in projects/[slug]/)
│   ├── sitemap.ts, robots.ts           # Generated /sitemap.xml and /robots.txt
│   ├── projects/                       # /projects index + /projects/[slug] static detail pages
│   ├── work/                           # /work — full work-experience page
│   ├── photography/                    # /photography — full gallery page
│   ├── playground/                     # /playground — arcade & experiments
│   └── about/                          # /about — bio & contact
│
├── components/                         # UI & interactive components (one component per file, PascalCase)
│   ├── three/                          # TrackScene, trackPath, RacingCar, Driver, HeroObjects, FinishLine
│   ├── games/                          # Arcade, ArcadeCabinet, ArcadeModal, GameFrame, GameLoader,
│   │                                   # GameCard, TeaserGames, TouchDpad + 6 lazy-loaded games
│   ├── *Collage.tsx, collages.ts       # Project scrapbook visuals & slug-to-collage registry
│   ├── CollageFrame.tsx, DraggablePiece.tsx, Sticker.tsx, Tape.tsx
│   ├── PhotoWallSection.tsx, PhotographyGallery.tsx, PolaroidImage.tsx, PhotoLightbox.tsx
│   ├── LightsOut.tsx, SmoothScroll.tsx, CustomCursor.tsx, InlineScript.tsx
│   ├── SplitHeading.tsx, ScrambleLabel.tsx, FlowStrip.tsx, Reveal.tsx
│   ├── HorizontalRail.tsx, SkillsTicker.tsx, AnimatedNumber.tsx, Magnetic.tsx
│   ├── Tilt.tsx, HoverDistort.tsx, HoverDistortFilter.tsx
│   ├── SoundToggle.tsx, SoundLink.tsx  # Audio opt-in toggle & sound-enabled links (keeps sections RSC)
│   └── icons.tsx                       # Hand-drawn-feeling line icons used as floating accents
│
├── data/                               # Typed, editable content modules (no CMS or DB)
│   ├── projects.ts, experience.ts, photography.ts
│   └── skills.ts, games.ts, nav.ts
│
├── lib/                                # Framework-agnostic hooks & utilities
│   ├── site.ts, fonts.ts               # Site metadata, Person JSON-LD, Google Font loaders
│   ├── gsapConfig.ts, lenisInstance.ts # Single GSAP plugin registration & Lenis scroll instance
│   ├── sound.ts, useSound.ts           # Synthesized Web Audio engine & React hook
│   ├── useRichMotion.ts                # Gate for heavy desktop effects (fine pointer + no reduced motion)
│   ├── useReducedMotion.ts, usePointerType.ts, useElapsedSinceStart.ts
│   ├── useModal.ts, useGameLoop.ts, useBestScore.ts, canvas.ts
│   └── sessionStart.ts, intro.ts, carEvents.ts, photoGrid.ts
│
└── public/                             # Static assets
    ├── photography/                    # Full-resolution gallery photos + pre-sized wall/ WebP prints
    ├── projects/                       # Project screenshots & charts
    └── resume.pdf                      # Served at /resume.pdf (linked from navigation)
```

## Editing Content

Everything rendered on the site is data-driven — content updates rarely require touching component code.

| Content | Source File(s) | Notes |
|---|---|---|
| **Projects** | `data/projects.ts` | Display follows array order. Set `links.repo` / `links.demo` for action buttons, `stages` for the pipeline strip, `featured: false` to hide from homepage, and `status: "in-development"` for WIP badge (excluded from shipped count). |
| **Project Collages** | `components/*Collage.tsx`<br>`components/collages.ts` | Wrap individual scrapbook elements in `<DraggablePiece>` (see `RelayQueueCollage.tsx`), then register the component by project `slug` in `collages.ts`. |
| **Photography** | `public/photography/`<br>`data/photography.ts` | Drop photos in `public/photography/` (and optional pre-sized WebP prints in `public/photography/wall/`) and add an entry (`src`, `wallSrc`, `caption`, `category`, `year`, `rotation`). Leaving `src: null` renders an explicit placeholder frame. |
| **Work Experience** | `data/experience.ts` | Role, timeline, metrics, RAG pipeline stages, and focus areas. |
| **Skills** | `data/skills.ts` | Powers the scroll-reactive ticker. |
| **About Bio** | `components/About.tsx` | Written directly inside the About component. |
| **Navigation & Contact** | `data/nav.ts`<br>`public/resume.pdf` | Nav items map to homepage section `id`s (keep matching section ids intact). |
| **Arcade Games** | `data/games.ts`<br>`components/games/*` | Metadata lives in `data/games.ts`; lazy-loaded game modules are wired up in `GameLoader.tsx`. Available Web Audio cues in `lib/sound.ts`: `click`, `pop`, `success`, `fail`, `score`, `whoosh`. |

## Design System

All design tokens live in `app/globals.css` as CSS custom properties mapped into Tailwind v4 via `@theme inline` (`bg-bg`, `text-accent`, `text-fg-subtle`, etc.).

### Color Palette

| Token | Hex | Role |
|---|---|---|
| `--color-bg` / `--color-bg-raised` | `#080807` / `#0f0f0e` | Canvas & elevated surfaces |
| `--color-fg` / `--color-fg-muted` | `#f5f5f0` / `#a6a49c` | Primary & secondary copy |
| `--color-fg-subtle` | `#85827a` | Quietest text color — preserves WCAG AA (≥ 4.5:1) |
| `--color-fg-faint` | `#58564f` | Lines, hairlines, and borders only |
| `--color-accent` / `--color-accent-soft` | `#e8a33d` / `#f0c07a` | Primary warm amber highlight & selection |
| `--color-accent-red` | `#d1483f` | Motorsport red accent |
| `--color-paper` / `--color-paper-2` | `#ece5d4` / `#e3d9c3` | Scrapbook cards & Polaroid frames |

### Typography

| Role | Typeface | Utility / Usage |
|---|---|---|
| **Display** | Space Grotesk | Section titles & hero headlines (`font-display`) |
| **Body** | Inter | Editorial paragraphs & UI copy (`font-sans`) |
| **Monospace** | IBM Plex Mono | Telemetry labels & metadata (`.label-mono`) |
| **Handwritten** | Caveat | Scrapbook sticky-note annotations (`.label-hand`) |

### Grid, Motion & Sound
- **Master Grid** — `.page-pad` (`max-width: 1400px`) aligns every section edge-to-edge across viewports; `<GridBackground />` renders the `72px` technical grid overlay.
- **Motion** — `<Reveal>` standardizes scroll-in fade + lift via GSAP ScrollTrigger, using `--ease-out-expo` and `--ease-out-soft`. Every animation respects `prefers-reduced-motion`.
- **Sound** — Always opt-in (off by default); persisted in `localStorage`.

## Performance notes

- The Three.js hero scene, and every arcade game, are lazy-loaded
  (`next/dynamic`, `ssr: false`) as separate JS chunks — none of that code
  ships on pages that don't use it.
- three.js is never loaded under reduced motion. Otherwise it loads while
  the lights-out loading screen is up, and the lights stay on until the
  track has drawn its first frame (capped at 6s), so lights-out reveals
  the finished 3D hero rather than its plain fallback. On touch screens the track renders at 1x pixel ratio with fewer
  particles and no wide halo glow, and the scene stops drawing while the
  tab is hidden. All 3D shaders are prepared behind the loading screen so
  nothing stalls mid-scroll, and nothing on the page uses backdrop blur
  (re-blurring over a moving 3D background makes phones stutter).
- The photo wall renders as HTML and CSS with pre-sized WebP prints. Its
  motion pauses when the wall is offscreen or the lightbox is open.
- The glow on the 3D track is layered additive tubes rather than a
  post-processing pass, so there's no extra render target per frame.
- The hero's 3D render loop pauses automatically (via `IntersectionObserver`)
  once you've scrolled it out of view, instead of rendering every frame for
  the whole session.
- Photos are served through `next/image` with per-position `sizes` values
  (the asymmetric grid means the "feature" photo and the small supporting
  ones render at very different widths) and `quality={95}` — Next.js 16
  requires non-default qualities to be explicitly allow-listed, which is
  done in `next.config.ts`.
- `poweredByHeader` is disabled.

## Accessibility

- Every animated/interactive effect (cursor, parallax, dragging, magnetic
  buttons, count-up numbers, the 3D scene, page-transition fade) checks
  `prefers-reduced-motion` and falls back to static, fully-functional
  behavior rather than just disabling itself.
- The custom cursor and drag interactions are gated on `pointer: fine` —
  touch devices get their platform's native cursor and on-screen game
  controls instead.
- Dialogs (the arcade, the photo lightbox) trap focus, close on Escape,
  and return focus to whatever opened them; game status is announced via
  an `aria-live` region.
- Sound is opt-in only, never autoplays.
- Semantic HTML, `aria-label`s on icon-only controls, and visible
  `:focus-visible` states throughout.

## Deployment

This is a standard static-output-capable Next.js app — it deploys as-is to
[Vercel](https://vercel.com/new) (zero config) or any Node host that can run
`next build && next start`.

Set `NEXT_PUBLIC_SITE_URL` to the public domain (e.g.
`https://visweshkesarla.com`) so Open Graph images, the sitemap and
robots.txt use absolute URLs on it. On Vercel it falls back to the
project's production domain automatically.

## License

The **code** is MIT-licensed: you can use, change and share it, but you must
keep the copyright notice crediting **Viswesh Kesarla** in any copy or
substantial portion. A link back to this repository is appreciated.

The **personal content** is not licensed and remains all rights reserved:
the photographs, the resume, the bio and project write-ups, contact details,
and his name and likeness (including the 3D figure). If you build your own
site from this code, swap in your own content.

See [LICENSE](LICENSE) for the full terms.
