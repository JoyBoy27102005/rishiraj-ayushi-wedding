# Rishiraj & Ayushi Wedding Website — UI/UX & Animation Specification

**Phase:** 2 — Creative Direction & UI/UX Design  
**Target Stack:** React + Vite + TypeScript + Tailwind CSS + GSAP (ScrollTrigger) + Framer Motion + Three.js + Lucide React  

---

## 1. Information Architecture & Navigation

### 1.1 Routes
- **`/` (Main Invitation):** Single-scroll editorial experience containing Sections 1–9.
- **`/engagement` (Engagement Photo Album):** Dedicated full-album experience with all 18 engagement photographs and the interactive fullscreen lightbox viewer.

### 1.2 Global Chrome
- **Sticky Header (`SiteHeader`):**
  - **Left:** `R&A` Royal Monogram (`Cormorant Garamond`, champagne gold `&` in italic).
  - **Center/Right (Desktop):** `Celebrations`, `Venues`, `Gallery`, `RSVP` links (`min-height: 44px`) with animated gold underline on hover/active.
  - **Far Right:** Compact **Music Controller** pill (`Play/Pause` + subtle animated waveform bars + track label on desktop).
  - **Mobile (`< 768px`):** `R&A` Monogram + Music Toggle Pill + clean Menu Drawer button (Framer Motion slide-down ivory/burgundy sheet) so header stays uncluttered.
- **Footer (`SiteFooter`):**
  - Deep burgundy (`#240611`) with `1px` top gold hairline.
  - Displays `Rishiraj & Ayushi ✧ February 2027 · Ahmedabad` + quick *"Back to Top"* smooth-scroll link.

---

## 2. Section-by-Section UI/UX & Animation Plan

### Section 1: Cinematic Opening Invitation (`PalaceHero`)
- **Layout:** Full-viewport (`100svh - headerHeight`) dark palace backdrop (`#240611`). Layered stack from back to front:
  1. `palace-film-opening.webp` / `palace-film-m-opening.webp` (high-priority still).
  2. `<video>` (`palace-film.mp4` / `palace-film-m.mp4` blob-preloaded).
  3. Three.js `GoldenParticlesCanvas` (~100–120 soft champagne-gold bokeh/dust particles drifting upward).
  4. Higgsfield **Royal Jharokha Archway** subtle vignette frame + directional burgundy-obsidian gradient scrim (`rgba(20, 4, 10, 0.85)` left/bottom).
  5. Editorial typography block (bottom-left on desktop, bottom-center on mobile):
     - Eyebrow: `TOGETHER WITH OUR FAMILIES`
     - `h1`: `Rishiraj` / `& Ayushi`
     - Date & Time: `Saturday, 13 February 2027 · 4:00 PM IST onwards`
     - Primary CTA: `Read the Invitation ↓`
  6. Interactive Gate Trigger (when film is ready): *"Play the Opening · Scroll or tap to enter"*.
- **Animation:**
  - **Video-Synced Reveal:** Preserves `requestVideoFrameCallback` cue points (`6.7s–8.55s` arrival, `8.55s–8.9s` hold) driving smooth title opacity/scale.
  - **Three.js Particles:** Continuous 60fps gentle drift (`#D6B477`), automatically paused via `IntersectionObserver` when scrolled past hero or when `prefers-reduced-motion: reduce` is active.
  - **Reduced Motion Fallback:** Skips video playback and displays the final `palace-film-poster.webp` with crisp static typography immediately.

### Section 2: Couple & Family Introduction (`FamilyInvitation`)
- **Layout:** Full-bleed atmospheric section over `rsvp-background.webp` with a deep burgundy radial scrim. Centered **Warm Ivory (`#FFF8ED`) / Frosted Velvet (`#240611` alt)** royal invitation card featuring double-hairline gold borders and Higgsfield **Floral Corner Overlays** (marigold, mogra, muted rose).
  - **Top Block (Couple Intro):**
    - Monogram crest `R & A`
    - Title: `The Wedding of Rishiraj & Ayushi`
    - Quote: *"Two families, one joyful beginning."*
  - **Middle Block (Family Introduction):**
    - Kicker: `WARMLY INVITED BY`
    - Hosts: **Jagrutiben Kanubhai Solanki** `&` **Kanubhai Ishwarbhai Solanki**
    - Subtitle: `THE SOLANKI FAMILY`
  - **Bottom Block (Action Bar):**
    - `View Schedule`, `Wedding Directions` (Google Maps), `Add to Calendar` (`rishiraj-ayushi-wedding.ics` download).
- **Animation (GSAP ScrollTrigger + Framer Motion):**
  - Card enters with a gentle `y: 28px -> 0`, `opacity: 0 -> 1` reveal (`0.85s`, `power3.out`).
  - Floral corner overlays subtly scale/sway on scroll (`scrub: 1.2`).
  - Hairline gold border draws in smoothly on viewport entry.

### Section 3: Wedding Countdown (`CountdownTimer`)
- **Layout:** Integrated seamlessly beneath the Family Invitation quote (or as a dedicated champagne-gold band within the invitation flow) with 4 architectural arch-topped cells: `Days`, `Hours`, `Minutes`, `Seconds` targeting `2027-02-13T16:00:00+05:30`.
  - Caption below: `Saturday, 13 February 2027 · 4:00 PM IST`
  - Closing quote: *"We'll remember the vows, the dancing, and the people who shared it all with us."*
- **Animation:**
  - Framer Motion `AnimatePresence` / vertical digit roll (`y: 8px -> 0`, `0.25s`) on seconds tick, using `tabular-nums` so layout never shifts.
  - Syncs on `visibilitychange` when returning to browser tab.

### Section 4: Celebrations Overview & Downloadable Itinerary (`CelebrationsOverview` + `ItineraryCard`)
- **Layout:** Set over `opening-palace-at-blue-hour.webp` with a dark burgundy/indigo scrim.
  - **Top:** `12–14 February 2027 · Ahmedabad` / `The Celebrations` + 3×2 (desktop), 2×3 (tablet), 1×6 (mobile) interactive schedule grid. Each cell shows Event Name, Date/Time IST, Venue name, and an animated gold arrow jumping smoothly to `#ganesh-pooja`, `#mameru`, `#garba`, `#haldi`, `#the-wedding`, or `#the-reception`.
  - **Bottom (Itinerary Card):** 2-column split card (1-column on mobile). Left: `Wedding Weekend Itinerary` heading, description (*"Save the dates, times and venues for all six celebrations."*), and `Download Itinerary` button (`rishiraj-ayushi-weekend-itinerary.jpg`). Right: Framed preview of the vertical itinerary card with subtle gold bezel.
- **Animation (GSAP ScrollTrigger):**
  - Staggered reveal (`stagger: 0.08s`) for the 6 schedule cards.
  - Itinerary preview image has a subtle 3D tilt/hover elevation via Framer Motion (`whileHover={{ y: -4 }}`).

### Section 5: Individual Event Chapters (`EventChapter` × 6)
- **Layout:** Six full-bleed chapters (`Ganesh Pooja`, `Mameru`, `Garba`, `Haldi`, `The Wedding`, `The Reception`), each styled with its signature `--event-bg` and `--event-accent` theme:
  - **Upper Hero Band (`min-height: 70svh`):** Sticky/parallax event artwork (`event-*.webp`), dark directional gradient scrim, IST datetime pill, large `Cormorant Garamond` event title, summary, and two actions: `Venue & Directions ↓` and `About this event ↓`.
  - **Lower Details Card:** Frosted dark-velvet container (`max-width: 74rem`) split into:
    - **Left (1.35fr) — Editorial Tradition Guide:** Tradition headline (e.g., *"The first blessing"*), *"What happens"*, *"Why it matters"*, and the two italic blockquotes with a muted rose/gold left border.
    - **Right (1fr) — Venue & QR Card:** Venue name, full address (where provided), `Open in Google Maps ↗` button, and scannable `160×160` SVG QR code (`map-*.svg`) framed in Warm Ivory.
- **Animation (GSAP ScrollTrigger):**
  - Background artwork performs a smooth cinematic zoom-out (`scale: 1.07 -> 1.0`, `scrub: true`) as the chapter scrolls into view.
  - Editorial text and venue card reveal with staggered `y: 24px -> 0` fade-in.

### Section 6: Interactive Venue Map (`VenueMapGuide`)
- **Layout:** Dark twilight-burgundy band (`#venues`) with header: `Ahmedabad` / `Where We'll Celebrate` / *"Tap a marker to open the venue in Google Maps."*
  - Centered interactive map stage (`venue-map-art.webp`, `1200×710` aspect ratio on desktop, `4/5` on mobile) with 4 pulsing champagne-gold markers (`Home — 7th Devalaya Bunglows`, `Wedding — Raghav Farm`, `Reception — SCS Party Plot`, `Garba — Mangalmurti`) using `venue-map-icons.png`.
  - **Enhancement:** Clicking/tapping a marker on mobile or desktop opens a crisp floating mini-popover (with address + `Open in Google Maps ↗` link) OR navigates directly on second tap, preventing accidental mis-taps on touch screens.
- **Animation (Framer Motion + CSS):**
  - Subtle gold ripple ring around each pin.
  - Pins stagger in (`scale: 0.8 -> 1`, `opacity: 0 -> 1`) on scroll entry.

### Section 7: Photo Gallery & Interactive Lightbox (`GalleryShowcase` + `EngagementPage` + `PhotoLightbox`)
- **Main Page (`#photo-gallery`):**
  - Over `gallery-home-background.webp` with Higgsfield floral divider.
  - **Engagement Portrait Sequence:** Sticky `16:9` (desktop) / `1:1` (mobile) stage where 3 featured engagement portraits (`engagement-s01-10.webp`, `engagement-s01-05.webp`, `engagement-s09-13.webp`) cross-dissolve smoothly via **GSAP ScrollTrigger** (`pin: true`, `scrub: true`) over a `145svh` scroll track, accompanied by `View Engagement Photos →` CTA.
  - **Album Teasers:**
    - *Our Engagement:* 3-thumbnail preview linking directly to `/engagement#engagement-photo-1`, `#engagement-photo-2`, `#engagement-photo-13`.
    - *Pre-Wedding:* Elegant locked/coming-soon card (*"Photos coming soon."*).
- **`/engagement` Page & `PhotoLightbox`:**
  - Sticky `gallery-engagement-background.webp` + cover header + responsive 4-col (desktop), 3-col (tablet), 2-col (mobile) grid of all **18** engagement photos.
  - **Fullscreen Interactive Lightbox (`PhotoLightbox`):** Built with Framer Motion (`AnimatePresence`) + accessible dialog semantics:
    - Displays full-res `.webp`, photo alt-text caption, `1 / 18` counter, `Previous` / `Next` buttons, `Close ×` button, keyboard (`Escape`, `ArrowLeft`, `ArrowRight`), and horizontal touch-swipe gestures.

### Section 8: RSVP & Floating Lanterns (`RsvpSection`)
- **Layout:** Set over `countdown-background.webp` with warm amber/burgundy gradient. Flanked by 4 glowing floating lanterns (enhanced with Higgsfield lantern/diya visuals).
  - Centered **Warm Ivory (`#FFF8ED`)** invitation card with double gold border and muted rose accents:
    - Eyebrow: `RSVP`
    - `h2`: *"We'd love to celebrate with you."*
    - Primary Burgundy CTA: `RSVP on Google Forms ↗` (opens original Google Forms URL in new tab).
    - Sign-off: *"It would mean so much to have you with us."* / *"With love, Rishiraj & Ayushi"* (with `Pinyon Script` accent).
- **Animation (GSAP ScrollTrigger):**
  - Lanterns gently drift upward and brighten (`opacity: 0.25 -> 1`, `y: 30px -> -10px`) scrubbed to scroll, plus continuous subtle CSS float.

### Section 9: Background Music Controls (`MusicController`)
- **UX Behaviour:**
  - Respects browser autoplay policies: starts muted/paused by default; offers a subtle prompt or auto-starts **only** upon user clicking *"Play the Opening"* (if unmuted) or clicking the header Music Pill.
  - Controls: Play/Pause toggle, animated 3-bar gold equalizer when playing, accessible `aria-label` & `aria-pressed`.

---

## 3. Responsive Design Matrix (Mobile vs. Desktop)

| Feature | Mobile (`< 640px` – `767px`) | Tablet (`768px` – `1023px`) | Desktop (`1024px+`) |
|---|---|---|---|
| **Navigation** | `R&A` + Music Pill + Slide-down Menu | Inline links + Music Pill | Inline links + Music Pill + hover underlines |
| **Palace Hero** | Portrait video (`palace-film-m.mp4`), bottom-aligned text | Responsive still/video | Landscape video (`palace-film.mp4`), bottom-left editorial lockup |
| **Schedule Grid** | 1-column vertical list | 2-column grid (3 rows) | 3-column grid (2 rows) |
| **Event Details** | 1-column stack (Story → Venue → QR) | 1-column or 1.2fr/1fr | 2-column (`1.35fr` Story / `1fr` Venue) |
| **Venue Map** | `4:5` portrait crop, compact pin labels | `1200:710` landscape | `1200:710` landscape, full pin labels |
| **Portrait Sequence** | `1:1` square stage | `16:9` widescreen stage | `16:9` widescreen stage (`max-h: 67svh`) |
| **Engagement Grid** | 2-column grid | 3-column grid | 4-column grid |
| **Three.js Particles** | Reduced particle count (~45) for battery/FPS | ~80 particles | ~120 particles |

---

## 4. Performance & Accessibility Guardrails
- **Image Loading:** `fetchpriority="high"` on Hero opening image; `loading="lazy"` + `decoding="async"` on all below-the-fold images and thumbnails.
- **Reduced Motion:** Global `@media (prefers-reduced-motion: reduce)` and `useReducedMotion()` hook disable Three.js, GSAP scrubs, and video scroll-locks while preserving full content access.
- **Semantic HTML:** Proper landmark regions (`<header>`, `<main>`, `<article>`, `<nav>`, `<footer>`), skip-to-content link, `aria-live="polite"` on lightbox counter, and `inert` management during modal/film lock.
