# Rishiraj & Ayushi Wedding Website — Phase 5 Visual Quality Assurance Report

**Review Date:** 16 December 2026  
**Environment:** Vite Preview (`http://127.0.0.1:4173`) · Headless Google Chrome (`1920×1080`, `768×1024`, `390×844`)  
**Code Changes During QA:** None (read-only visual & interactive audit per Phase 5 QA rules).

---

## 1. Screenshots Captured

All screenshots were captured in an isolated Chrome profile (`%TEMP%\RishirajWedding_QA_Chrome`) and visually inspected:

| Target | Viewport | Screenshot File Path |
|---|---|---|
| `/` (Hero Viewport) | Desktop (`1920×1080`) | `C:\Users\asus laptop\.gemini\antigravity-cli\brain\45de8570-05d2-4b82-9e02-949ab10183a0\scratch\qa\hero-desktop.png` |
| `/` (Hero Viewport) | Mobile (`390×844`) | `C:\Users\asus laptop\.gemini\antigravity-cli\brain\45de8570-05d2-4b82-9e02-949ab10183a0\scratch\qa\hero-mobile.png` |
| `/` (Full Page) | Desktop (`1920×1080`) | `C:\Users\asus laptop\.gemini\antigravity-cli\brain\45de8570-05d2-4b82-9e02-949ab10183a0\scratch\qa\home-desktop-full.png` |
| `/` (Full Page) | Tablet (`768×1024`) | `C:\Users\asus laptop\.gemini\antigravity-cli\brain\45de8570-05d2-4b82-9e02-949ab10183a0\scratch\qa\home-tablet-full.png` |
| `/` (Full Page) | Mobile (`390×844`) | `C:\Users\asus laptop\.gemini\antigravity-cli\brain\45de8570-05d2-4b82-9e02-949ab10183a0\scratch\qa\home-mobile-full.png` |
| `/engagement` (Full Page) | Desktop (`1920×1080`) | `C:\Users\asus laptop\.gemini\antigravity-cli\brain\45de8570-05d2-4b82-9e02-949ab10183a0\scratch\qa\engagement-desktop-full.png` |
| `/engagement` (Full Page) | Tablet (`768×1024`) | `C:\Users\asus laptop\.gemini\antigravity-cli\brain\45de8570-05d2-4b82-9e02-949ab10183a0\scratch\qa\engagement-tablet-full.png` |
| `/engagement` (Full Page) | Mobile (`390×844`) | `C:\Users\asus laptop\.gemini\antigravity-cli\brain\45de8570-05d2-4b82-9e02-949ab10183a0\scratch\qa\engagement-mobile-full.png` |
| `/engagement` (Lightbox) | Desktop (`1920×1080`) | `C:\Users\asus laptop\.gemini\antigravity-cli\brain\45de8570-05d2-4b82-9e02-949ab10183a0\scratch\qa\engagement-lightbox.png` |

---

## 2. Automated DOM, Asset & Interactive Test Results

| Check | Desktop (`1920×1080`) | Tablet (`768×1024`) | Mobile (`390×844`) |
|---|---|---|---|
| **Horizontal Overflow (`/`)** | `scrollWidth: 1905 <= 1920` (**Pass**) | `scrollWidth: 768 <= 768` (**Pass**) | `scrollWidth: 390 <= 390` (**Pass**) |
| **Horizontal Overflow (`/engagement`)** | `scrollWidth: 1905 <= 1920` (**Pass**) | `scrollWidth: 768 <= 768` (**Pass**) | `scrollWidth: 390 <= 390` (**Pass**) |
| **Image Integrity (`/`)** | `42 / 42` loaded, `0` broken | `42 / 42` loaded, `0` broken | `42 / 42` loaded, `0` broken |
| **Image Integrity (`/engagement`)** | `19 / 19` loaded, `0` broken | `19 / 19` loaded, `0` broken | `19 / 19` loaded, `0` broken |
| **Header Navigation Links** | 4 links (`Celebrations`, `Venues`, `Gallery`, `RSVP`) verified | Verified | Mobile drawer button (`44×44`) verified |
| **Countdown Timer** | 4 tabular-numeral units (`Days`, `Hours`, `Minutes`, `Seconds`) active | Active | Active |
| **Itinerary Download** | `href="/assets/rishiraj-ayushi-weekend-itinerary.jpg"`, `download="rishiraj-ayushi-weekend-itinerary.jpg"` | Verified | Verified |
| **Calendar Download** | `href="/rishiraj-ayushi-wedding.ics"`, `download="rishiraj-ayushi-wedding.ics"` | Verified | Verified |
| **RSVP Google Form Link** | Verified exact original Google Forms URL | Verified | Verified |
| **Engagement Lightbox** | Opens (`1 / 18`), advances on Next (`2 / 18`), closes cleanly | Verified | Verified |

---

## 3. Visual Inspection Findings & Issues

### Issue 1 — Hero Title Remains Hidden Until "Play the Opening" Button Is Clicked *(Severity: Medium)*
- **Observation:** In `hero-desktop.png` and `hero-mobile.png`, the palace still, `hf-03-jharokha-arch.png` frame, Three.js golden particles, and *"PLAY THE OPENING / Tap to enter the palace"* trigger render cleanly. However, `PalaceHero.tsx` currently only triggers `playOpening()` on button click (not on `wheel`, `scroll`, `touchmove`, or `ArrowDown` as in the reference). If a visitor scrolls past the hero without clicking the button, the hero title stays at `opacity: 0`.
- **Recommended Correction (Phase 6):** Add `wheel`, `scroll > 18`, `touchmove`, and `ArrowDown`/`Space` listeners to trigger `playOpening()`, and automatically finish/reveal the hero title if the user scrolls past the hero.

### Issue 2 — Mobile Venue Map "Home" Pin Label Touches Left Frame Border *(Severity: Medium)*
- **Observation:** In `home-mobile-full.png` (`390×844`), the `Home / 7th Devalaya Bunglows` pin at `left: 18%` has a centered label (`-translate-x-1/2`) whose left edge sits right against the left border of the `4:5` map container.
- **Recommended Correction (Phase 6):** On `< 640px` viewports, reduce pin label `max-width` to `6.5rem` and anchor `Home`'s label slightly inward (`left-0 translate-x-0 sm:left-1/2 sm:-translate-x-1/2`) so it has clean breathing room from the frame edge.

### Issue 3 — Initial JS Bundle Size Exceeds 500 kB *(Severity: Low)*
- **Observation:** `vite build` emitted `dist/assets/index-*.js` at `1,038.58 kB` (`307.18 kB` gzip) because `three`, `gsap`, `framer-motion`, and `EngagementPage` are bundled eagerly.
- **Recommended Correction (Phase 6):** Code-split `EngagementPage` and `GoldenParticlesCanvas` via `React.lazy()` + `Suspense` so the initial landing bundle loads significantly faster on mobile networks.

### Issue 4 — Intentional Pending Items *(Severity: Informational)*
- **Background Music:** `MusicController` renders the UI toggle (`Music Off` / `Music Ready`) with no audio playback until an approved audio track is provided.
- **Pre-Wedding Album:** Displays *"Photos coming soon."* matching the reference site.

---

## 4. Section-by-Section Sign-Off Summary

- **Palace Hero & Jharokha Frame:** Symmetrical `hf-03-jharokha-arch.png` framing looks crisp on desktop with transparent center opening over the blue-hour palace; subtle Three.js gold particles are tasteful and non-distracting. *(See Issue 1 for scroll trigger.)*
- **Family Invitation & Countdown:** Warm ivory cotton-rag card (`hf-06-ivory-paper.webp`), 4-corner `hf-01-floral-corner.png`, `hf-04-brass-diya.png`, Solanki Family typography, and 4-column countdown are balanced and legible across all 3 viewports.
- **Celebrations & Itinerary:** `hf-02-floral-divider.png` transitions cleanly into the 6-event schedule grid and downloadable itinerary preview.
- **Six Event Chapters:** All 6 themes (`Ganesh Pooja`, `Mameru`, `Garba`, `Haldi`, `The Wedding`, `The Reception`) maintain high text contrast, crisp typography, and scannable QR codes.
- **Venue Map:** Clear illustrated map with all 4 venue markers. *(See Issue 2 for mobile left-pin label padding.)*
- **Engagement Gallery & Lightbox:** 18-photo grid (`4-col` desktop, `3-col` tablet, `2-col` mobile) and fullscreen lightbox (`2 / 18` inspected) render cleanly with zero cropping distortion.
- **RSVP & Footer:** 4 floating `hf-05-sky-lantern.png` lanterns frame the warm ivory RSVP card, and the `hf-07-burgundy-brocade.webp` footer is clean and consistent.
