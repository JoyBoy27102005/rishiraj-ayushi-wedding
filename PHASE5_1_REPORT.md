# Rishiraj & Ayushi Wedding Website — Phase 5.1 Polish & Optimisation Report

**Completion Date:** 16 December 2026  
**Scope:** Resolution of all Phase 5 Visual QA findings without altering the visual design, original photographs, or approved decorative assets.

---

## 1. Fixes Implemented

### 1.1 Hero Interaction & Title Visibility (`src/components/sections/PalaceHero.tsx`)
- Added `wheel`, `scroll` (`scrollY > 18`), `touchstart`/`touchmove` (`deltaY > 8`), and `keydown` (`ArrowDown`, `PageDown`, `Space`) triggers to start the palace opening film (`playOpening()`), while preserving the **"Play the opening"** button.
- Added an automatic viewport check (`entranceInView()`) so if a visitor scrolls past the hero, `finishOpening()` runs immediately and the hero title is never left invisible.
- Preserved `prefers-reduced-motion: reduce` bypass (`filmState = 'done'`, `arrival = 1` immediately).

### 1.2 Mobile Venue Map Pin Positioning (`src/components/sections/VenueMapGuide.tsx`)
- Below `640px` (`< sm`), constrained venue pin labels to `max-w-[6.5rem]` and anchored the `Home` (`7th Devalaya Bunglows`) label inward (`left-0 translate-x-0 sm:left-1/2 sm:-translate-x-1/2`).
- **Verified in Mobile (`390×844`) Chrome QA:** `mapLeft: 20px`, `labelLeft: 65px`, `labelWidth: 83px`, `insideLeftBorder: true` (`45px` clearance from the left map border).
- Desktop and tablet positioning (`left-1/2 -translate-x-1/2`, `sm:max-w-[12rem]`) remain unchanged.

### 1.3 Performance & Code-Splitting (`src/App.tsx`, `src/components/sections/PalaceHero.tsx`)
- Lazy-loaded `EngagementPage` with `React.lazy()` and `<Suspense>` so `/engagement` code is only fetched when visiting the engagement gallery.
- Lazy-loaded `GoldenParticlesCanvas` (`three`) with `React.lazy()` and `<Suspense>` and skipped loading it entirely when `prefers-reduced-motion: reduce` is active.

---

## 2. Bundle Size Comparison (Before vs. After)

| Chunk | Phase 5 (Before) | Phase 5.1 (After) | Change |
|---|---|---|---|
| **Main Initial JS (`index-*.js`)** | `1,038.58 kB` (`307.18 kB` gzip) | `567.10 kB` (`188.79 kB` gzip) | **-45.4% raw / -38.5% gzip** |
| **Three.js Particles (`GoldenParticlesCanvas-*.js`)** | Bundled in `index.js` | `464.90 kB` (`116.91 kB` gzip) | **Lazy-loaded asynchronously** |
| **Engagement Route (`EngagementPage-*.js`)** | Bundled in `index.js` | `7.01 kB` (`2.61 kB` gzip) | **Lazy-loaded on `/engagement`** |
| **CSS (`index-*.css`)** | `42.92 kB` (`8.78 kB` gzip) | `44.42 kB` (`8.94 kB` gzip) | `+1.50 kB` |

`npm.cmd run build` (`tsc -b && vite build`) succeeded with `0` TypeScript or bundler errors in `5.59s`.

---

## 3. Re-Verification Results (Desktop, Tablet, Mobile)

- **Horizontal Overflow:** `0` (`overflowX: false`) on `/` and `/engagement` at `1920×1080`, `768×1024`, and `390×844`.
- **Image Integrity:** `41 / 41` images loaded on `/` and `19 / 19` on `/engagement` (`0` broken, `0` pending).
- **Routes & Downloads:** `/` (`200`), `/engagement` (`200`), `/rishiraj-ayushi-wedding.ics` (`download`), `/assets/rishiraj-ayushi-weekend-itinerary.jpg` (`download`), and Google Forms RSVP link all verified.
- **Lightbox:** Opens (`1 / 18`), advances (`2 / 18`), and closes cleanly.
