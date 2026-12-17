# Rishiraj & Ayushi Wedding Website — Asset Inventory & Phase 4 Audit

**Audit & Execution Date:** 16 December 2026  
**Workspace:** `C:\Users\asus laptop\OneDrive\Documents\Rishiraj_Ayushi_Wedding`  
**Reference Source:** `https://rishiraj-ayushi-wedding.rishiraj-sol-9730.chatgpt.site/`  

---

## 1. Current Project Structure (Phase 4 Complete)

```text
Rishiraj_Ayushi_Wedding/
├── public/
│   ├── rishiraj-ayushi-wedding.ics
│   └── assets/
│       ├── backdrops/           # 8 files (blue-hour, rsvp, countdown, gallery backdrops, share cards)
│       ├── decor/               # 7 approved Higgsfield assets (HF-01 through HF-07)
│       ├── engagement/          # 36 files (18 full-res .webp + 18 -thumb.webp)
│       ├── events/              # 12 files (6 event hero .webp + 6 -960.webp)
│       ├── film/                # 6 files (2 .mp4 + 4 opening/poster .webp)
│       ├── maps/                # 6 files (venue-map-art.webp, venue-map-icons.png, 4 map-*.svg)
│       └── rishiraj-ayushi-weekend-itinerary.jpg
├── src/
│   ├── components/
│   │   ├── gallery/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── three/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── styles/
│   │   └── index.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── ASSET_INVENTORY.md
├── DESIGN_SYSTEM.md
├── HIGGSFIELD_ASSET_PLAN.md
├── HIGGSFIELD_PROMPTS.md
├── PROJECT_BLUEPRINT.md
└── UI_UX_SPECIFICATION.md
```

---

## 1A. Project Setup & Installed Dependencies

- **Scaffold:** React + Vite + TypeScript + Tailwind CSS v4 (`tsc -b && vite build` verified passing in `701ms`, 0 vulnerabilities).
- **Installed Runtime Dependencies (`dependencies`):**
  - `react`: `19.3.1`
  - `react-dom`: `19.3.1`
  - `react-router-dom`: `7.18.7`
  - `gsap`: `3.15.1`
  - `framer-motion`: `12.43.0`
  - `three`: `0.173.0`
  - `lucide-react`: `0.475.0`
- **Installed Dev Dependencies (`devDependencies`):**
  - `vite`: `6.4.6`
  - `typescript`: `5.9.3`
  - `@vitejs/plugin-react`: `4.7.0`
  - `tailwindcss`: `4.3.5`
  - `@tailwindcss/vite`: `4.3.5`
  - `@types/react`: `19.3.4`
  - `@types/react-dom`: `19.3.0`
  - `@types/three`: `0.173.0`

---

## 2. Approved Decorative Assets (`public/assets/decor/`) — Verified

All 7 Phase 3 decorative assets exist locally, are unmodified, and pass format, dimension, and alpha/tiling checks:

| ID | Filename | Dimensions | Format / Mode | Size (Bytes) | Role |
|---|---|---|---|---|---|
| **HF-01** | `hf-01-floral-corner.png` | `1024 × 1024` | PNG (`Format32bppArgb`, RGBA) | `1,139,210` | L-shaped floral corner garland (4-corner mirrored) |
| **HF-02** | `hf-02-floral-divider.png` | `1600 × 320` | PNG (`Format32bppArgb`, RGBA) | `902,229` | Symmetrical horizontal floral divider spray |
| **HF-03** | `hf-03-jharokha-arch.png` | `1920 × 1080` | PNG (`Format32bppArgb`, RGBA) | `3,007,787` | Royal jharokha archway frame with transparent center |
| **HF-04** | `hf-04-brass-diya.png` | `768 × 768` | PNG (`Format32bppArgb`, RGBA) | `621,461` | Hammered antique brass diya with feathered flame |
| **HF-05** | `hf-05-sky-lantern.png` | `600 × 840` | PNG (`Format32bppArgb`, RGBA) | `503,458` | Glowing rice-paper & gold sky lantern |
| **HF-06** | `hf-06-ivory-paper.webp` | `1024 × 1024` | WebP (Opaque RGB, seamless) | `242,534` | Warm ivory handmade cotton-rag paper texture |
| **HF-07** | `hf-07-burgundy-brocade.webp` | `1024 × 1024` | WebP (Opaque RGB, seamless) | `415,076` | Deep burgundy Banarasi silk brocade texture |

**Total Decorative Assets Size:** `6,831,755` bytes (~`6.52 MB`).

---

## 3. Original Reference Assets — Downloaded & Verified (70 / 70 Files)

All **69** asset paths referenced in the original HTML/CSS plus `rishiraj-ayushi-wedding.ics` (**70** total files, `13,949,305` bytes) have been downloaded unmodified from `https://rishiraj-ayushi-wedding.rishiraj-sol-9730.chatgpt.site/`, opened/decoded locally (`Bitmap`, `ffprobe`, XML, `VCALENDAR`), and verified with **0 missing, 0 incomplete, and 0 corrupted files**.

| Category | Count | Local Path |
|---|---|---|
| Palace Film & Stills | 6 | `public/assets/film/` |
| Backdrops & Share Cards | 8 | `public/assets/backdrops/` |
| Event Chapter Hero Artworks | 12 | `public/assets/events/` |
| Venue Map Art, Icons & QR SVGs | 6 | `public/assets/maps/` |
| Weekend Itinerary Card | 1 | `public/assets/rishiraj-ayushi-weekend-itinerary.jpg` |
| Engagement Photos & Thumbs | 36 | `public/assets/engagement/` |
| Wedding Calendar (`.ics`) | 1 | `public/rishiraj-ayushi-wedding.ics` |
| **Total Original Reference Files** | **70** | `13,949,305` bytes (`0` errors) |
| **Approved Decorative Assets (`HF-01`–`HF-07`)** | **7** | `public/assets/decor/` (`6,831,755` bytes) |
| **Grand Total Local Assets** | **77** | `20,781,060` bytes |

### 3.1 Palace Opening Film & Stills (6 files)
- `assets/palace-film.mp4` (`video/mp4`)
- `assets/palace-film-m.mp4` (`video/mp4`)
- `assets/palace-film-opening.webp` (`image/webp`, 1920×1080)
- `assets/palace-film-m-opening.webp` (`image/webp`)
- `assets/palace-film-poster.webp` (`image/webp`, 1920×1080)
- `assets/palace-film-m-poster.webp` (`image/webp`)

### 3.2 Backdrops & Social Share Cards (8 files)
- `assets/opening-palace-at-blue-hour.webp` & `opening-palace-at-blue-hour-960.webp`
- `assets/rsvp-background.webp` (1600×900)
- `assets/countdown-background.webp` (1600×900)
- `assets/gallery-home-background.webp` (1600×900)
- `assets/gallery-engagement-background.webp` (1600×900)
- `assets/wedding-whatsapp-card.jpg` (1200×630)
- `assets/engagement-share.jpg` (1200×630)

### 3.3 Six Event Chapter Hero Artworks (12 files)
- `assets/event-ganesh-pooja.webp` & `event-ganesh-pooja-960.webp`
- `assets/event-mameru.webp` & `event-mameru-960.webp`
- `assets/event-garba.webp` & `event-garba-960.webp`
- `assets/event-haldi.webp` & `event-haldi-960.webp`
- `assets/event-the-wedding.webp` & `event-the-wedding-960.webp`
- `assets/event-the-reception.webp` & `event-the-reception-960.webp`

### 3.4 Itinerary, Maps, QR Codes & Calendar (8 files)
- `assets/rishiraj-ayushi-weekend-itinerary.jpg` (1080×1920)
- `assets/venue-map-art.webp` (1200×710)
- `assets/venue-map-icons.png` (4-icon sprite)
- `assets/map-home.svg`, `assets/map-garba.svg`, `assets/map-wedding.svg`, `assets/map-reception.svg`
- `rishiraj-ayushi-wedding.ics` (`text/calendar`)

### 3.5 Engagement Photography (36 files — 18 full-res `.webp` + 18 `-thumb.webp`)
1. `engagement-s01-10` (+ `-thumb`) — Seated on floral stage holding red engagement tray
2. `engagement-s01-12` (+ `-thumb`) — Smiling and holding hands beneath pastel arch
3. `engagement-s01-07` (+ `-thumb`) — Ayushi adjusting sunglasses with mehndi visible
4. `engagement-s01-22` (+ `-thumb`) — Standing side by side beneath pastel arch
5. `engagement-s02-20` (+ `-thumb`) — Side portrait of Rishiraj in banquet hall
6. `engagement-s03-10` (+ `-thumb`) — Rishiraj seated in banquet hall wearing sunglasses
7. `engagement-s03-18` (+ `-thumb`) — Rishiraj standing between two guests
8. `engagement-s09-03` (+ `-thumb`) — Couple seated on floral stage with three guests
9. `engagement-s09-04` (+ `-thumb`) — Wider group portrait around couple on floral stage
10. `engagement-s04-05` (+ `-thumb`) — Two guests posing together in banquet hall
11. `engagement-s04-20` (+ `-thumb`) — Looking down at their hands beneath pastel arch
12. `engagement-a01` (+ `-thumb`) — Couple onstage beside woman in blue dress and guests
13. `engagement-s01-02` (+ `-thumb`) — Rishiraj twirling Ayushi through low fog
14. `engagement-s01-05` (+ `-thumb`) — Couple smiling and holding hands on floral stage
15. `engagement-s09-13` (+ `-thumb`) — Raising hands to show rings
16. `engagement-s05-19` (+ `-thumb`) — Ayushi seated beside Rishiraj under pastel arch
17. `engagement-s01-25` (+ `-thumb`) — Rishiraj kissing Ayushi on the forehead
18. `engagement-s16-17` (+ `-thumb`) — Couple smiling as they walk toward camera

---

## 4. Missing Assets & External Dependencies

1. **Background Music Audio File:** Not present in the reference site. Needs a royalty-free or couple-provided ambient Indian instrumental loop (`public/assets/audio/wedding-ambient.mp3`).
2. **Pre-Wedding Photos:** Marked *"Photos coming soon."* on the reference site. Will remain an honest, styled placeholder until real photos are provided.
3. **Typography Web Fonts:** Reference uses system fonts (`Georgia` / `Segoe UI`). Phase 5 will load *Cormorant Garamond*, *Plus Jakarta Sans*, and *Pinyon Script* via Google Fonts.
4. **External Integrations (Preserved):**
   - **RSVP Form:** Google Forms URL (`docs.google.com/forms/d/e/1FAIpQLSdx7D6gIMRpG_dgDk7Obh9ZLBLuCGc1zVj4yTuskn68P0Qdug/viewform?usp=publish-editor`).
   - **4 Google Maps Links:** `BFkHxsKFs2TqZyaV8` (Home), `JpQqqeen846RGFVV6` (Garba), `j6hYtDn6MV63Jokv5` (Wedding), `9ng3Gxne8QgmeLek9` (Reception).

---

## 5. Recommended Final Project Directory Structure

```text
Rishiraj_Ayushi_Wedding/
├── public/
│   ├── assets/
│   │   ├── decor/               # HF-01 through HF-07 (already in place)
│   │   ├── film/                # palace-film*.mp4, *-opening.webp, *-poster.webp
│   │   ├── backdrops/           # blue-hour, rsvp, countdown, gallery backdrops, share cards
│   │   ├── events/              # 6 event hero .webp + -960.webp
│   │   ├── engagement/          # 18 full-res .webp + 18 -thumb.webp
│   │   ├── maps/                # venue-map-art.webp, venue-map-icons.png, 4 map-*.svg
│   │   ├── audio/               # wedding-ambient.mp3 (when provided)
│   │   └── rishiraj-ayushi-weekend-itinerary.jpg
│   ├── rishiraj-ayushi-wedding.ics
│   └── favicon.svg
├── src/
│   ├── data/
│   │   ├── weddingData.ts
│   │   ├── eventsData.ts
│   │   └── galleryData.ts
│   ├── hooks/
│   │   ├── useCountdown.ts
│   │   ├── useAudioPlayer.ts
│   │   ├── usePalaceFilm.ts
│   │   └── useReducedMotion.ts
│   ├── components/
│   │   ├── layout/              # SiteHeader, SiteFooter, MusicController
│   │   ├── three/               # GoldenParticlesCanvas
│   │   ├── sections/            # PalaceHero, FamilyInvitation, CountdownTimer,
│   │   │                        # CelebrationsOverview, ItineraryCard, EventChapter,
│   │   │                        # VenueMapGuide, GalleryShowcase, RsvpSection
│   │   └── gallery/             # PortraitSequence, EngagementGrid, PhotoLightbox
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   └── EngagementPage.tsx
│   ├── styles/
│   │   ├── index.css
│   │   └── themes.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```
