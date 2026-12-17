# Rishiraj & Ayushi Wedding Website — Phase 6 AI Cinematic Animation Plan

**Planning Date:** 16 December 2026  
**Stage:** Planning Only (Zero videos generated, zero website code modified)  
**Source References:** `PROJECT_BLUEPRINT.md`, `DESIGN_SYSTEM.md`, `UI_UX_SPECIFICATION.md`, `ASSET_INVENTORY.md`, `HIGGSFIELD_ASSET_PLAN.md`, `PHASE5_VISUAL_QA.md`, `PHASE5_1_REPORT.md`

---

## 1. Strategic Audit: What Genuinely Needs AI Video vs. Existing Assets

To preserve **fast mobile loading**, **low bandwidth**, **credit efficiency**, and **100% of the couple's original media**, we should NOT generate redundant videos where original footage or GPU-accelerated GSAP/Three.js already excels:

| Sequence | Existing Asset / Animation | Recommendation | Priority |
|---|---|---|---|
| **1. Hero Cinematic Opening** | Original `palace-film.mp4` (`16:9`) + `palace-film-m.mp4` (`9:16`) + `hf-03-jharokha-arch.png` + Three.js gold particles | **Keep original `palace-film.mp4` as primary opening.** Optionally generate a 5s ambient post-opening palace dusk loop (`VID-01`) only if desired. | **P1 (Optional)** |
| **2. Floral Transitions** | Static `hf-01-floral-corner.png` & `hf-02-floral-divider.png` | **Generate 1 clean floral petal/mogra drift loop (`VID-02`)** or animate `hf-02` + CSS/GSAP petals. A 4s transparent/dark-blended mogra & marigold drift adds luxury motion without heavy weight. | **P0 (High Impact)** |
| **3. Wedding Atmosphere (Diya & Lanterns)** | Static `hf-04-brass-diya.png`, `hf-05-sky-lantern.png`, CSS float | **Generate 1 warm Diya Flame & Floating Lantern atmosphere loop (`VID-03`)** for the RSVP / Family backdrop—replaces static backdrop with living golden warmth. | **P0 (High Impact)** |
| **4. Event Transitions (6 Events)** | 6 high-res original `event-*.webp` artworks + GSAP ScrollTrigger scale push | **Skip AI video for all 6 events.** Generating 6 separate videos would add `12–20 MB` of mobile bandwidth and hurt scroll performance. GSAP parallax + subtle CSS ember/shimmer overlays on the original artworks look sharper and load instantaneously. | **Skip (Use GSAP + Original Art)** |
| **5. Closing Sequence** | Static `countdown-background.webp` + `hf-05-sky-lantern.png` + `SiteFooter` | **Generate 1 short 5s Royal Palace Twilight Closing Loop (`VID-04`)** above/behind the RSVP sign-off (or reuse `VID-03` to save credits). | **P1 (Optional)** |

> **Result:** Instead of generating 10+ heavy videos, **2–3 tightly curated, short (4–5s) seamless loops** deliver maximum cinematic luxury while keeping total added video weight under **4.5 MB** on desktop and **2.5 MB** on mobile.

---

## 2. Environment & Higgsfield Model/Workflow Check

- **Current Environment Note:** No native Higgsfield MCP or video-generation CLI is connected in this workspace; static assets in Phase 3 were generated via the `image-generator` subagent, and local `ffmpeg` (`v9.0.2`) is installed for post-processing.
- **Recommended Higgsfield Studio Workflow:**
  1. Generate each approved clip in **Higgsfield Studio** using **Image-to-Video (I2V)** anchored to our approved Phase 3 assets (`hf-04-brass-diya.png`, `hf-05-sky-lantern.png`, `opening-palace-at-blue-hour.webp`) or **Text-to-Video** where no anchor exists, to guarantee **zero style drift** from our `#430D20` / `#D6B477` / `#FFF8ED` palette.
  2. **Recommended Higgsfield Models:**
     - **Higgsfield DoP / Kling 1.6 Pro (or 2.0):** Best for slow, controlled architectural camera push-ins (`VID-01`, `VID-04`) and realistic flame/lantern physics (`VID-03`).
     - **Minimax Hailuo / Seedance (Standard/Pro):** Great for organic floral petal drift (`VID-02`) with smooth motion coherence.
  3. **Local `ffmpeg` Optimization (before `public/assets/video/` integration):**
     - Re-encode to web-optimized **MP4 (`H.264`, `crf 24`, `-movflags +faststart`, muted `-an`)** + **WebM (`VP9`)** at `720p` (`1280×720`) for ambient loops so every clip stays `<= 1.5 MB`.

---

## 3. Detailed Video Specifications

### VID-01 — Hero Ambient Palace Dusk Loop *(P1 — Optional Post-Opening Loop)*
- **Scene Description:** After the original `palace-film.mp4` finishes, a subtle 5-second seamless ambient loop of the illuminated Rajasthani/Gujarati palace courtyard at blue hour with gently flickering torchlights and drifting golden dust, framed behind the `Rishiraj & Ayushi` title.
- **Detailed Higgsfield Prompt:**
  > Cinematic luxury Indian palace courtyard at blue hour twilight, warm golden architectural uplighting on carved sandstone arches and jharokhas, tiny warm oil lamps softly flickering along palace balconies, gentle drifting golden dust motes in the night air, deep burgundy and twilight indigo shadows, ultra-slow imperceptible breathing camera motion, photorealistic wedding film aesthetic, no people, no text.
- **Camera Movement:** Ultra-slow forward push-in (`1–2%` zoom) with locked horizon (no pan/tilt) so foreground `Rishiraj & Ayushi` typography remains rock-steady.
- **Lighting & Atmosphere:** Deep twilight indigo sky, warm champagne-gold (`#D6B477`) sandstone uplights, soft burgundy shadow falloff (`#430D20`).
- **Duration & Aspect Ratio:** `5 seconds` · `16:9` (`1280×720` optimized web delivery) + optional `9:16` (`720×1280`) mobile crop.
- **Recommended Model / Settings:** Higgsfield Image-to-Video (anchored to `opening-palace-at-blue-hour.webp`), *Standard/Pro Motion = Low (0.2–0.3)*, *24 fps*, *Loopable*.
- **Integration Location:** `PalaceHero.tsx` (crossfades in behind the title *after* `palace-film.mp4` completes, paused when scrolled out of view).
- **Fallback Option:** Original `palace-film-poster.webp` + Three.js `GoldenParticlesCanvas` (already implemented and verified).

---

### VID-02 — Floral Petals & Mogra Drift Overlay *(P0 — High Impact)*
- **Scene Description:** Delicate slow-motion drift of creamy ivory mogra jasmine petals, muted dusty rose petals, and fine golden shimmer falling gently across a deep burgundy (`#240611`) void, used as a subtle `screen`/`lighten` atmospheric transition band above Celebrations and Gallery.
- **Detailed Higgsfield Prompt:**
  > Slow-motion luxury macro cinematography of delicate creamy ivory mogra jasmine buds, muted dusty rose petals (#B77A80), and deep burgundy rose petals (#430D20) drifting gently downward through warm golden light rays, tiny champagne-gold bokeh sparkles (#D6B477), pure pitch-dark burgundy-black background (#0A0205) for screen blending, serene romantic Indian wedding atmosphere, 60fps slow motion feel, no people, no text.
- **Camera Movement:** Static locked macro lens; motion comes purely from gentle, weightless petal drift.
- **Lighting & Atmosphere:** Soft warm rim light catching petal edges against an obsidian-burgundy (`#0A0205`) background.
- **Duration & Aspect Ratio:** `4 seconds` · `16:9` (`1280×720`, `screen` blend mode at `35–45%` opacity).
- **Recommended Model / Settings:** Kling / Minimax Text-to-Video, *Motion = Low-Medium*, *Slow-motion / 24fps*, *Dark background*.
- **Integration Location:** `CelebrationsOverview.tsx` & `GalleryShowcase.tsx` (subtle ambient layer behind `hf-02-floral-divider.png`).
- **Fallback Option:** Static `hf-02-floral-divider.png` + GSAP ScrollTrigger subtle horizontal/vertical sway.

---

### VID-03 — Wedding Atmosphere: Living Diya & Sky Lanterns *(P0 — High Impact)*
- **Scene Description:** Warm, serene living backdrop for the RSVP & Family atmosphere: softly glowing paper sky lanterns rising slowly into a deep twilight-burgundy sky with warm golden candle flicker.
- **Detailed Higgsfield Prompt:**
  > Serene Indian wedding twilight evening sky in deep burgundy-plum (#240611), warm ivory and champagne-gold paper sky lanterns (#FFF8ED, #D6B477) floating gently upward in soft-focus bokeh depth, warm golden candle flicker, subtle floating ember sparkles, luxury cinematic wedding film look, ample dark negative space in the center for an invitation card, no people, no text, no watermarks.
- **Camera Movement:** Locked tripod shot with subtle upward drift of background lanterns.
- **Lighting & Atmosphere:** Warm candlelight amber (`#D6B477`) against velvety `#240611` evening sky; calm, romantic, never chaotic.
- **Duration & Aspect Ratio:** `5 seconds` · `16:9` (`1280×720`, seamlessly crossfaded loop).
- **Recommended Model / Settings:** Higgsfield I2V (anchored to `countdown-background.webp`) or DoP/Kling, *Motion = Low*, *24 fps*.
- **Integration Location:** `RsvpSection.tsx` background layer behind the floating `hf-05-sky-lantern.png` lanterns and ivory RSVP card.
- **Fallback Option:** Existing `countdown-background.webp` + CSS `.animate-lantern-float` on `hf-05-sky-lantern.png` (already implemented).

---

### VID-04 — Closing Sequence: Palace Twilight Finale *(P1 — Optional)*
- **Scene Description:** A 5-second romantic closing backdrop above the footer showing distant palace arches bathed in warm golden lantern light as golden particles rise, framing the *"With love, Rishiraj & Ayushi"* sign-off.
- **Detailed Higgsfield Prompt:**
  > Romantic twilight Indian heritage palace terrace seen through a carved sandstone archway in soft focus, warm golden diyas glowing along the balustrade, gentle champagne-gold bokeh particles rising into a deep burgundy night sky (#240611), serene cinematic wedding film finale, no people, no couples, no text.
- **Camera Movement:** Very slow, gentle crane-up (`1–2%`) toward the twilight sky.
- **Lighting & Atmosphere:** Warm diya gold (`#D6B477`) transitioning into deep `#240611` night sky to blend seamlessly into `SiteFooter`.
- **Duration & Aspect Ratio:** `5 seconds` · `16:9` (`1280×720`).
- **Recommended Model / Settings:** Higgsfield DoP / Kling 1.6, *Motion = Low*, *24 fps*.
- **Integration Location:** Optional dedicated closing band between `RsvpSection` and `SiteFooter` (or merged with `RsvpSection` if `VID-03` is skipped).
- **Fallback Option:** `SiteFooter` directly beneath `RsvpSection` (current clean layout).

---

## 4. Generation Budget & Credit Management

| Clip ID | Priority | Duration | Est. Generations (incl. 1 retry max) | Target Web Size (MP4) |
|---|---|---|---|---|
| **VID-02** (Floral Drift) | **P0** | 4s | 1–2 runs | `<= 1.2 MB` |
| **VID-03** (Diya & Lanterns) | **P0** | 5s | 1–2 runs | `<= 1.5 MB` |
| **VID-01** (Hero Ambient Loop) | **P1** | 5s | 1–2 runs | `<= 1.5 MB` |
| **VID-04** (Closing Sequence) | **P1** | 5s | 1–2 runs | `<= 1.3 MB` |
| **Event Transitions (×6)** | **Skipped** | — | `0` runs (GSAP + Original Art) | `0 MB` |

- **Recommended Initial Batch (P0 Only):** Generate **VID-02** and **VID-03** first (2–4 generations total), inspect visually, compress with `ffmpeg`, and test mobile performance before deciding if `VID-01` / `VID-04` are needed.

---

## 5. Mobile Bandwidth, Performance & Accessibility Rules

1. **Lazy & Intersection-Gated Playback:** Ambient `<video>` loops use `preload="none"` + `IntersectionObserver` so they only fetch when scrolled near and automatically `pause()` when off-screen.
2. **Data-Saver & Mobile Guardrail:** Check `navigator.connection?.saveData` and skip ambient loops on Save-Data connections, falling back cleanly to the static `.webp` posters.
3. **Reduced Motion (`prefers-reduced-motion: reduce`):** All ambient AI videos are **not rendered** when `useReducedMotion()` is `true`; visitors see the crisp static `.webp` backdrops and `hf-*` decorative layers with zero motion.
4. **No Fake Couple Imagery:** Zero AI-generated people, faces, or couple portraits in any video prompt.
