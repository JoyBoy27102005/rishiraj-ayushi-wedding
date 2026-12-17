# Rishiraj & Ayushi Wedding Website — Project Blueprint (Phase 1)

**Reference Source of Truth:** `https://rishiraj-ayushi-wedding.rishiraj-sol-9730.chatgpt.site/`  
**Sub-page Inspected:** `https://rishiraj-ayushi-wedding.rishiraj-sol-9730.chatgpt.site/engagement/`  
**Inspection Date:** 16 December 2026  

---

## 1. Executive Summary & Creative Direction

This blueprint documents the complete audit of the reference wedding invitation website for **Rishiraj & Ayushi** (12–14 February 2027, Ahmedabad) and defines the architecture for a luxury, cinematic recreation using **React, Vite, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Framer Motion, Three.js, and Lucide React**.

### Visual Identity & Aesthetic Direction
- **Palette:**
  - **Deep Burgundy / Royal Wine:** `#281216` / `#421D29` / `#1B0D11` (primary dark grounds, headers, velvet depth)
  - **Champagne Gold:** `#E7BB83` / `#F3CC9E` / `#FFE4BF` (borders, monograms, filigree, particle accents, CTAs)
  - **Warm Ivory / Parchment:** `#FBF1E4` / `#FFF8ED` (invitation paper, light surfaces, primary light text)
  - **Muted Rose / Terracotta:** `#B97778` / `#8C4D45` / `#AE5570` (romantic highlights, floral accents)
  - **Event-Specific Atmospheric Grounds:** Preserved from reference (Saffron/Terracotta for Ganesh Pooja, Deep Rose/Magenta for Mameru, Midnight Indigo for Garba, Marigold Amber for Haldi, Royal Burgundy for The Wedding, Plum Violet for The Reception).
- **Typography:** Upgrade from the reference's system fonts (`Georgia` / `Segoe UI`) to a curated luxury editorial pairing:
  - **Display Serif:** *Cormorant Garamond* (or *Playfair Display*) for regal headings, couple names, and quotes.
  - **Body Sans:** *Plus Jakarta Sans* (or *Inter*) for crisp schedules, addresses, and UI controls.
  - **Optional Script Accent:** *Pinyon Script* for subtle flourishes (`&`, monograms, sign-offs).
- **Atmospheric Details:** Royal Indian architectural framing (jharokha arches, carved borders), floral marigold/rose accents, warm diya/lantern lighting, and subtle Three.js golden particle dust.

---

## 2. Extracted Wedding Information (Verified Source of Truth)

> All names, dates, times, venues, quotes, and links below are extracted verbatim from the reference HTML and `.ics` file. Nothing has been invented.

### Couple & Main Wedding Date
- **Couple:** Rishiraj & Ayushi
- **Monogram:** `R&A`
- **Primary Ceremony Date & Time:** Saturday, 13 February 2027 · 4:00 PM IST onwards (`2027-02-13T16:00:00+05:30`)
- **Location:** Ahmedabad, Gujarat
- **Weekend Span:** 12–14 February 2027

### Family Invitation
- **Hosted / Warmly Invited By:** Jagrutiben Kanubhai Solanki & Kanubhai Ishwarbhai Solanki (*The Solanki Family*)
- **Quotes:**
  - *"Two families, one joyful beginning."*
  - *"We'll remember the vows, the dancing, and the people who shared it all with us."*
- **Primary Wedding Directions:** `https://maps.app.goo.gl/j6hYtDn6MV63Jokv5`
- **Calendar File:** `rishiraj-ayushi-wedding.ics` (`DTSTART:20270213T103000Z`, Summary: `Wedding of Rishiraj & Ayushi`, Location: `Raghav Farm, Chandkheda, Ahmedabad`)

### Complete 6-Event Schedule

| # | Event | Date & Time (IST) | Venue & Address | Google Maps Link | QR Asset |
|---|---|---|---|---|---|
| 1 | **Ganesh Pooja** | Fri, 12 Feb 2027 · 8:00 AM | **7th Devalaya Bunglows**, Near Old Nagarpalika Office, Chandkheda, Ahmedabad 382424 | `https://maps.app.goo.gl/BFkHxsKFs2TqZyaV8` | `map-home.svg` |
| 2 | **Mameru** | Fri, 12 Feb 2027 · 4:00 PM | **7th Devalaya Bunglows**, Near Old Nagarpalika Office, Chandkheda, Ahmedabad 382424 | `https://maps.app.goo.gl/BFkHxsKFs2TqZyaV8` | `map-home.svg` |
| 3 | **Garba** | Fri, 12 Feb 2027 · 8:00 PM | **Mangalmurti**, SH 71, Motera, Ahmedabad, Gujarat 382421 | `https://maps.app.goo.gl/JpQqqeen846RGFVV6` | `map-garba.svg` |
| 4 | **Haldi** | Sat, 13 Feb 2027 · 9:00 AM | **7th Devalaya Bunglows**, Near Old Nagarpalika Office, Chandkheda, Ahmedabad 382424 | `https://maps.app.goo.gl/BFkHxsKFs2TqZyaV8` | `map-home.svg` |
| 5 | **The Wedding** | Sat, 13 Feb 2027 · 4:00 PM onwards | **Raghav Farm**, Chandkheda, Ahmedabad | `https://maps.app.goo.gl/j6hYtDn6MV63Jokv5` | `map-wedding.svg` |
| 6 | **The Reception** | Sun, 14 Feb 2027 · 7:00 PM | **SCS Party Plot** *(no street address listed in reference)* | `https://maps.app.goo.gl/9ng3Gxne8QgmeLek9` | `map-reception.svg` |

### Event Details & Editorial Copy (Per Event)
Each event includes:
- **Tagline / Summary**
- **Tradition Heading**, **What happens**, **Why it matters**, and **2 Quotes**:
  1. **Ganesh Pooja** (*The first blessing*): *"May the first light of this wedding fall on a clear path ahead."* / *"Before the music begins, we take a moment to give thanks."*
  2. **Mameru** (*Blessings from the maternal family*): *"The gifts may be wrapped, but the blessings arrive out in the open."* / *"What we carry forward from today is the care our families have shown us."*
  3. **Garba** (*Everyone has a place in the circle*): *"When the first clap lands, there's always room for one more in the circle."* / *"A good Garba night is measured in the songs you stay for."*
  4. **Haldi** (*A morning in marigold yellow*): *"The yellow will wash away. The laughter will stay in the photographs."* / *"A little turmeric on our cheeks, and a whole room wishing us well."*
  5. **The Wedding** (*The promises under the mandap*): *"The vows take a few minutes. Keeping them is the life we begin today."* / *"Today we take our first steps as a married couple, surrounded by the people who helped us find our way here."*
  6. **The Reception** (*An evening to share*): *"Come for dinner, stay for a dance, and tell us a story we haven't heard yet."* / *"The evening belongs to everyone who came to celebrate with us."*

### RSVP Details
- **Heading:** *"We'd love to celebrate with you."*
- **External RSVP Form:** `https://docs.google.com/forms/d/e/1FAIpQLSdx7D6gIMRpG_dgDk7Obh9ZLBLuCGc1zVj4yTuskn68P0Qdug/viewform?usp=publish-editor`
- **Sign-off:** *"It would mean so much to have you with us."* / *"With love, Rishiraj & Ayushi"*

---

## 3. Reference Sections & Functionality Audit

| Requested Section | Present in Reference? | Reference Implementation & Behavior |
|---|---|---|
| 1. Cinematic opening invitation | **Yes** | `.palace-film` hero: opening still (`palace-film-opening.webp`), interactive trigger (*"Play the opening / Scroll or tap to enter"*), blob-preloaded `.mp4` video (desktop/mobile variants), video-frame-synced title arrival (`6.7s`–`8.55s`) & hold (`8.55s`–`8.9s`), scroll-lock during playback, and `prefers-reduced-motion` bypass. |
| 2. Bride & groom introduction | **Partial** | Introduced in Hero (`Rishiraj & Ayushi`, *"Together with our families"*) and Family Invitation (`The Wedding of Rishiraj & Ayushi`). *Note: No separate bio/love-story section exists in the reference; we will elevate the couple intro visually without inventing unverified bio facts.* |
| 3. Wedding countdown | **Yes** | Live JS countdown to `2027-02-13T16:00:00+05:30` displaying `Days`, `Hours`, `Minutes`, `Seconds` with `tabular-nums` and `visibilitychange` sync. |
| 4. Family introduction | **Yes** | `#family-invitation` card over `rsvp-background.webp` honoring Jagrutiben Kanubhai Solanki & Kanubhai Ishwarbhai Solanki (The Solanki Family), with quotes and 3 shortcut buttons (*View Schedule*, *Wedding Directions*, *Add to Calendar* `.ics`). |
| 5. Wedding celebrations | **Yes** | `#celebrations` backdrop (`opening-palace-at-blue-hour.webp`) with a 6-event grid linking to each event chapter, plus the **Wedding weekend itinerary** card. |
| 6. Individual event details | **Yes** | 6 full-bleed `<article class="event-chapter">` sections with sticky/layered hero artwork, datetime, summary, *"What happens"* & *"Why it matters"* tradition guide, quotes, and venue card. |
| 7. Venue information & Google Maps | **Yes** | Per-event venue cards with Google Maps links + scannable QR SVGs, PLUS a dedicated `#venues` interactive map (`venue-map-art.webp`) with 4 positioned pins (`Home`, `Wedding`, `Reception`, `Garba`) opening Google Maps. |
| 8. Pre-wedding photo gallery | **Partial** | `#photo-gallery` features a scroll-driven 3-photo **Engagement portraits** dissolve sequence, a 3-thumbnail **Our Engagement** teaser linking to `/engagement/` (18 photos total), and a **Pre-Wedding** card stating *"Photos coming soon."* |
| 9. Interactive image viewer | **Yes** | Native `<dialog class="photo-viewer">` lightbox on `/engagement/` supporting Previous/Next buttons, `ArrowLeft`/`ArrowRight` keyboard navigation, touch swipe (`>= 48px`), alt-text captioning, and focus restoration on close. |
| 10. RSVP functionality | **Yes** | `#rsvp` section with animated glowing CSS lanterns, backdrop photo, sign-off, and CTA button opening the Google Forms RSVP URL. |
| 11. Downloadable wedding itinerary | **Yes** | `#itinerary` section featuring `rishiraj-ayushi-weekend-itinerary.jpg` preview and direct `download` CTA. |
| 12. Background music controls | **No (Missing)** | **Not present** in the reference HTML/JS. No audio files exist on the reference server. Must be added as a new enhancement with user-friendly play/pause & mute controls. |
| 13. Footer | **Yes** | Minimal footer: `Rishiraj & Ayushi ✧ February 2027` with link back to `#top`. |

---

## 4. Asset Audit (Accessible vs. Missing)

All **62** media assets referenced in the reference HTML and CSS were tested and confirmed accessible (`HTTP 200 OK`).

### A. Reusable Original Assets (To Download & Organize in Phase 2)
1. **Palace Opening Film & Stills (6 files):**
   - `palace-film.mp4`, `palace-film-m.mp4`
   - `palace-film-opening.webp`, `palace-film-m-opening.webp`
   - `palace-film-poster.webp`, `palace-film-m-poster.webp`
2. **Section Backdrops & Share Cards (7 files):**
   - `opening-palace-at-blue-hour.webp`, `opening-palace-at-blue-hour-960.webp`
   - `rsvp-background.webp`, `countdown-background.webp`
   - `gallery-home-background.webp`, `gallery-engagement-background.webp`
   - `wedding-whatsapp-card.jpg`, `engagement-share.jpg`
3. **Event Chapter Hero Artworks (12 files):**
   - `event-ganesh-pooja.webp` (+ `-960.webp`)
   - `event-mameru.webp` (+ `-960.webp`)
   - `event-garba.webp` (+ `-960.webp`)
   - `event-haldi.webp` (+ `-960.webp`)
   - `event-the-wedding.webp` (+ `-960.webp`)
   - `event-the-reception.webp` (+ `-960.webp`)
4. **Itinerary & Maps (7 files):**
   - `rishiraj-ayushi-weekend-itinerary.jpg` (1080×1920)
   - `venue-map-art.webp` (1200×710), `venue-map-icons.png` (4-icon sprite)
   - `map-home.svg`, `map-garba.svg`, `map-wedding.svg`, `map-reception.svg`
   - `rishiraj-ayushi-wedding.ics` (calendar file)
5. **Engagement Photography (30 files — 15 unique full-res + 15 thumbnails):**
   - `engagement-s01-02`, `s01-05`, `s01-07`, `s01-10`, `s01-12`, `s01-22`, `s01-25`, `s02-20`, `s03-10`, `s03-18`, `s04-05`, `s04-20`, `s05-19`, `s09-03`, `s09-04`, `s09-13`, `s16-17`, `a01` (all `.webp` + `-thumb.webp`, totaling 18 gallery slots on `/engagement/`).

### B. Missing / Inaccessible Assets
1. **Background Music Audio Track:** No `.mp3`/`.ogg` exists in the reference. Needs a licensed/royalty-free or user-provided Indian instrumental track (e.g., soft shehnai/sitar/santoor).
2. **Pre-Wedding Photos:** Marked *"Photos coming soon"* on the reference. Must **not** be fabricated with AI couple photos; the UI will preserve the elegant *"Photos coming soon"* state until real photos are supplied.
3. **Custom Web Fonts:** Reference uses system fonts; we will load *Cormorant Garamond*, *Plus Jakarta Sans*, and *Pinyon Script*.
4. **Luxury Floral & Architectural Decorative Assets:** Reference uses pure CSS gradients for corners/motifs; we will create bespoke high-resolution decorative overlays via Higgsfield.

---

## 5. Higgsfield Asset Plan (Decorative & Atmospheric Only)

> **Rule:** Original couple photos, event artworks, and palace film assets will be preserved. Higgsfield will only generate luxury ornamental/architectural framing assets.

1. **Royal Jharokha Archway Frame** (`.webp`/`.png` with alpha): Carved sandstone/gold-leaf Indian palace arch for framing the Family Invitation and Hero overlays.
2. **Floral Garland & Corner Sprays** (`.png` with alpha): Marigold, mogra (jasmine), and deep burgundy rose corner flourishes for event cards and itinerary framing.
3. **Ornate Brass Diya & Floating Lantern Glow** (`.png` with alpha): Warm photorealistic brass oil lamps and sky lanterns to elevate the CSS-only lamps/lanterns in the Opening & RSVP sections.
4. **Mandap & Heritage Silk Texture Overlays** (`.webp`): Subtle seamless warm ivory handmade paper grain and deep burgundy brocade/silk textures for card surfaces.

---

## 6. Proposed Website Structure & Routes

We will build a fast, SEO-friendly, mobile-first React SPA (supporting hash/section navigation and dedicated `/engagement` route via React Router or clean state/route handling):

- **`/` (Main Wedding Invitation)**
  1. **Sticky Luxury Header:** `R&A` Monogram, Navigation (`Celebrations`, `Venues`, `Gallery`, `RSVP`), and compact **Music Toggle Pill**.
  2. **Section 1 — Cinematic Palace Opening (`HeroSection`):** Palace film video/still experience with interactive *"Enter / Play Opening"* gate, title reveal, and subtle Three.js golden dust particles.
  3. **Section 2 — Family Invitation & Countdown (`FamilyInvitationSection`):** Solanki Family invitation card, couple title, quotes, live 4-unit countdown timer, and quick-action bar (*View Schedule*, *Wedding Directions*, *Add to Calendar* `.ics`).
  4. **Section 3 — Celebrations Overview & Itinerary (`CelebrationsSection`):** Royal backdrop, 6-event interactive schedule grid, and downloadable **Wedding Weekend Itinerary** preview card.
  5. **Section 4 — Six Event Chapters (`EventChapter` × 6):** Full-bleed parallax hero artwork, datetime, editorial *"What happens"* & *"Why it matters"* tradition guide, quotes, and venue card with Google Maps CTA + scannable QR code.
  6. **Section 5 — Interactive Ahmedabad Venue Map (`VenueMapSection`):** Illustrated map with 4 animated, accessible venue pins (`Home`, `Wedding`, `Reception`, `Garba`) linking to Google Maps.
  7. **Section 6 — Photo Gallery Showcase (`GallerySection`):** Scroll-driven 3-frame Engagement Portrait dissolve sequence, 3-photo Engagement teaser grid linking to `/engagement`, and the *"Pre-Wedding — Photos coming soon"* card.
  8. **Section 7 — RSVP & Lanterns (`RsvpSection`):** Floating glowing lanterns, warm ivory card, Google Forms RSVP CTA, and couple sign-off.
  9. **Footer (`SiteFooter`):** `Rishiraj & Ayushi ✧ February 2027` + back-to-top + music status.
- **`/engagement` (Dedicated Engagement Album View)**
  - Sticky engagement backdrop, cover header, full 18-photo responsive masonry/grid, and the **Interactive Lightbox Viewer** (with keyboard, swipe, zoom-friendly containment, and counter).

---

## 7. React Component Architecture & Project Structure

```text
Rishiraj_Ayushi_Wedding/
├── public/
│   ├── assets/
│   │   ├── film/            # palace-film.mp4, palace-film-m.mp4, posters, openings
│   │   ├── events/          # 6 event hero webp + 960w variants
│   │   ├── engagement/      # 18 engagement full + thumb webps
│   │   ├── maps/            # venue-map-art.webp, venue-map-icons.png, 4 map-*.svg
│   │   ├── decor/           # Higgsfield floral, jharokha, diya, texture assets
│   │   ├── audio/           # ambient-wedding.mp3 (user-supplied / royalty-free)
│   │   ├── backdrops/       # palace blue hour, rsvp, countdown, gallery backdrops
│   │   └── rishiraj-ayushi-weekend-itinerary.jpg
│   ├── rishiraj-ayushi-wedding.ics
│   └── favicon.svg
├── src/
│   ├── data/
│   │   ├── weddingData.ts   # Couple, family, quotes, RSVP, ICS, metadata
│   │   ├── eventsData.ts    # 6 events, themes, traditions, venues, QR codes
│   │   └── galleryData.ts   # 18 engagement photos, portrait sequence, pre-wedding status
│   ├── hooks/
│   │   ├── useCountdown.ts
│   │   ├── useAudioPlayer.ts
│   │   ├── useReducedMotion.ts
│   │   └── usePalaceFilm.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SiteHeader.tsx
│   │   │   ├── SiteFooter.tsx
│   │   │   └── MusicController.tsx
│   │   ├── three/
│   │   │   └── GoldenParticlesCanvas.tsx   # Subtle Three.js floating gold dust
│   │   ├── sections/
│   │   │   ├── PalaceHero.tsx
│   │   │   ├── FamilyInvitation.tsx
│   │   │   ├── CountdownTimer.tsx
│   │   │   ├── CelebrationsOverview.tsx
│   │   │   ├── ItineraryCard.tsx
│   │   │   ├── EventChapter.tsx
│   │   │   ├── VenueMapGuide.tsx
│   │   │   ├── GalleryShowcase.tsx
│   │   │   └── RsvpSection.tsx
│   │   └── gallery/
│   │       ├── PortraitSequence.tsx
│   │       ├── EngagementGrid.tsx
│   │       └── PhotoLightbox.tsx
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   └── EngagementPage.tsx
│   ├── styles/
│   │   ├── index.css        # Tailwind v4/v3 base + custom theme tokens
│   │   └── themes.css       # 6 event color & motif variables
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 8. Animation Strategy (Performance-First)

All animations will respect `prefers-reduced-motion: reduce` and GPU-composited properties (`transform`, `opacity`) only.

| Technology | Role & Where Used |
|---|---|
| **GSAP + ScrollTrigger** | • **Portrait Sequence:** Pinned scroll-scrubbed cross-dissolve between the 3 featured engagement portraits.<br>• **Event Chapters:** Subtle background image parallax push (`scale(1.06) -> scale(1)`), staggered text/quote reveals.<br>• **RSVP Lanterns:** Scroll-linked upward float & warm glow intensity.<br>• **Floral Accents:** Gentle scroll-linked sway on corner garlands. |
| **Framer Motion** | • **UI & Page Transitions:** Smooth route transitions between `/` and `/engagement`.<br>• **Photo Lightbox:** Spring-animated modal open/close, swipe-to-navigate physics, and crossfade.<br>• **Interactive Cards & Pins:** Hover/tap micro-interactions on schedule rows, venue map pins, and music controller. |
| **Three.js** | • **Golden Dust Particles (`GoldenParticlesCanvas`):** A single lightweight, pointer-events-none WebGL canvas with ~120 soft-glowing champagne gold particles drifting gently over the Palace Hero and Family Invitation (paused when off-screen or on low-power/reduced-motion). |
| **CSS / Native Video Sync** | • **Palace Film:** `requestVideoFrameCallback`-driven `--arrival` & `--film-layer` CSS variables for frame-accurate title reveal over the opening film.<br>• **Lantern & Diya Shimmer:** Lightweight CSS keyframe flicker. |

---

## 9. Step-by-Step Development Roadmap

- **Phase 1: Discovery & Blueprint *(Current — Complete)***
  - Audit reference site, verify all 62 assets, extract wedding data, and finalize `PROJECT_BLUEPRINT.md`.
- **Phase 2: Project Scaffolding & Asset Acquisition**
  - Initialize Vite + React + TypeScript + Tailwind CSS project, install `gsap`, `framer-motion`, `three`, `@types/three`, `lucide-react`, `react-router-dom`.
  - Download and organize all 62 original assets from the reference site into `public/assets/`.
  - Generate/source Higgsfield decorative assets (jharokha frame, floral corners, brass diyas, silk textures) and ambient music track.
- **Phase 3: Core Data Layer, Typography & Design System**
  - Configure Google Fonts (*Cormorant Garamond*, *Plus Jakarta Sans*, *Pinyon Script*), Tailwind theme tokens, and 6 event color themes.
  - Populate `weddingData.ts`, `eventsData.ts`, and `galleryData.ts` with 100% verified copy.
- **Phase 4: Cinematic Opening, Family Invitation & Music Controls**
  - Build `PalaceHero` (with video frame-sync & reduced-motion fallback), `GoldenParticlesCanvas` (Three.js), `FamilyInvitation`, `CountdownTimer`, and `MusicController`.
- **Phase 5: Celebrations, Event Chapters, Itinerary & Interactive Venue Map**
  - Build `CelebrationsOverview`, `ItineraryCard` (with download), `EventChapter` (6 themed sections with GSAP ScrollTrigger parallax & QR codes), and `VenueMapGuide` (4 interactive pins).
- **Phase 6: Photo Galleries & Interactive Lightbox**
  - Build `PortraitSequence` (GSAP ScrollTrigger), `GalleryShowcase`, `EngagementPage` (18 photos), and `PhotoLightbox` (Framer Motion + keyboard + touch swipe).
- **Phase 7: RSVP, Polish, Accessibility & Performance Audit**
  - Build `RsvpSection` (glowing lanterns + Google Forms link) and `SiteFooter`.
  - Run responsive testing (mobile-first 360px to 1440px+), keyboard/screen-reader accessibility checks, Lighthouse performance optimization, and final production build verification.

---

*Awaiting user approval of `PROJECT_BLUEPRINT.md` before proceeding to Phase 2.*
