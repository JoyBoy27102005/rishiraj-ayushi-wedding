# Rishiraj & Ayushi Wedding Website — Phase 6 Progress & Recovery Checkpoint

**Last Updated:** 16 December 2026  
**Current Phase:** Phase 6 — AI Cinematic Animation (Preparation Complete · Awaiting Manual `VID-02` Generation)  
**Website Code Status:** Phase 5 & Phase 5.1 complete and verified (`tsc -b && vite build` passing, `0` errors). All `77` files in `public/` (`70` original reference files + `7` approved decorative assets) remain untouched.

---

## 1. Environment & Service Availability Check

- **Checked Tools & Environment Variables:**
  - `higgsfield` CLI: **Not installed**
  - `HIGGSFIELD_*` / `KLING_*` / `VIDEO_*` / `FAL_*` / `REPLICATE_*` env vars: **None configured**
  - Connected MCP video tools: **None** (the `image-generator` subagent only generates static images via Nano Banana, not `.mp4` video)
  - Local `ffmpeg` (`v9.0.2-full_build-www.gyan.dev`) & `ffprobe` (`v9.0.2-full_build-www.gyan.dev`): **Verified & Available** for post-generation inspection, frame extraction, verification, and `H.264`/`VP9` web compression.
  - Output directory `public/assets/video/`: **Created and verified**.
- **Status:** **Preparation complete; paused before `VID-02` generation** because no automated Higgsfield video-generation service/API is connected in this CLI environment. Zero video credits were spent, zero website code was modified, and all `77` existing `public/` assets remain untouched.

---

## 2. Approved Video Specifications & Generation Queue

### `VID-02` — Floral Petals & Mogra Drift *(Current Priority — Prepared, Awaiting Manual Generation)*
- **Output Path (Original):** `public/assets/video/vid-02-floral-drift-original.mp4`
- **Duration & Aspect Ratio:** `4 seconds` · `16:9` (`4K` / `3840×2160` target original quality; compressed to `1280×720` `<= 1.2 MB` for web delivery)
- **Camera & Motion:** Static locked macro lens; elegant, realistic slow-motion downward petal drift.
- **Visuals & Palette:** Ivory-white mogra blossoms (`#FFF8ED`), muted rose petals (`#B77A80`), deep burgundy petals (`#430D20`), subtle champagne-gold dust motes (`#D6B477`) against a uniform deep burgundy-black background (`#0A0205`) for later `screen` blending.
- **Negative / Restrictions:** No people, no faces, no text, no logos, no watermarks, no audio.
- **Detailed Prompt:**
  > Slow-motion luxury macro cinematography of delicate creamy ivory mogra jasmine buds, muted dusty rose petals (#B77A80), and deep burgundy rose petals (#430D20) drifting gently downward through warm golden light rays, tiny champagne-gold bokeh sparkles (#D6B477), pure pitch-dark burgundy-black background (#0A0205) for screen blending, serene romantic Indian wedding atmosphere, 60fps slow motion feel, no people, no text.
- **Recommended Higgsfield Studio Settings:** Kling / Minimax Text-to-Video, Motion = Low-Medium, 24fps, Dark background.
- **Integration Location:** `CelebrationsOverview.tsx` & `GalleryShowcase.tsx` (subtle ambient layer behind `hf-02-floral-divider.png`).

### `VID-03` — Living Diya & Sky Lanterns *(Queued — Do Not Start Until `VID-02` Approved)*
- **Output Path (Original):** `public/assets/video/vid-03-diya-lanterns-original.mp4`
- **Duration & Aspect Ratio:** `5 seconds` · `16:9` (`1280×720`)
- **Detailed Prompt:**
  > Serene Indian wedding twilight evening sky in deep burgundy-plum (#240611), warm ivory and champagne-gold paper sky lanterns (#FFF8ED, #D6B477) floating gently upward in soft-focus bokeh depth, warm golden candle flicker, subtle floating ember sparkles, luxury cinematic wedding film look, ample dark negative space in the center for an invitation card, no people, no text, no watermarks.
- **Recommended Higgsfield Studio Settings:** Higgsfield I2V (anchored to `public/assets/backdrops/countdown-background.webp`) or DoP/Kling, Motion = Low, 24fps.

### `VID-01` — Hero Ambient Palace Dusk Loop *(Optional P1 — Queued)*
- **Output Path (Original):** `public/assets/video/vid-01-hero-palace-original.mp4`
- **Duration & Aspect Ratio:** `5 seconds` · `16:9` (`1280×720`)

### `VID-04` — Palace Twilight Finale *(Optional P1 — Queued)*
- **Output Path (Original):** `public/assets/video/vid-04-closing-palace-original.mp4`
- **Duration & Aspect Ratio:** `5 seconds` · `16:9` (`1280×720`)

---

## 3. Completed vs. Pending Tasks

- [x] Read all Phase 1–6 planning, design, QA, and polish documents.
- [x] Verify all `77` existing `public/` assets remain intact and untouched.
- [x] Check video-generation service/tool availability in the CLI environment.
- [x] Create `PHASE6_PROGRESS.md` recovery checkpoint.
- [x] Create `public/assets/video/` output directory and confirm target filename `public/assets/video/vid-02-floral-drift-original.mp4`.
- [x] Verify `ffmpeg` (`9.0.2`) and `ffprobe` (`9.0.2`) availability.
- [x] Prepare post-generation verification checklist for `VID-02` (resolution, duration, frame quality, background consistency, mobile cropping).
- [ ] Generate `VID-02` (`public/assets/video/vid-02-floral-drift-original.mp4`) via Higgsfield Studio (or connected video API).
- [ ] Verify `VID-02` playback, dimensions, duration, format, file size, and visual quality via `ffprobe` / frame extraction.
- [ ] Await user approval before `VID-03`.
- [ ] Compress approved videos with `ffmpeg` and integrate into React components (with `IntersectionObserver`, `saveData`, and `prefers-reduced-motion` fallbacks).

---

## 4. Recovery Instructions for a Fresh CLI Session

1. Read `PHASE6_PROGRESS.md` and `PHASE6_CINEMATIC_PLAN.md` first.
2. Check whether `public/assets/video/vid-02-floral-drift-original.mp4` has been placed by the user (from Higgsfield Studio) or if a Higgsfield/video API key/MCP tool is now configured.
3. If `vid-02-floral-drift-original.mp4` exists, immediately run `ffprobe` and extract key frames with `ffmpeg` to visually inspect for distorted petals, unnatural motion, artifacts, unwanted text, or colour drift, then report verification results and wait for approval before `VID-03`.
4. Do not modify React, TypeScript, CSS, or existing `public/` assets until video generation/verification is approved.

---

## 5. `VID-02` Post-Generation Verification Checklist

Once `public/assets/video/vid-02-floral-drift-original.mp4` is placed:
1. **Resolution & Streams (`ffprobe`):** Confirm `16:9` aspect ratio (`3840×2160` 4K target, or high-res `16:9` source), codec (`H.264`/`HEVC`), frame rate, and **zero audio streams** (strip audio with `-an` during compression if present).
2. **Duration (`ffprobe`):** Confirm duration is `~4.0s` (with smooth start/end flow suitable for looping).
3. **Frame Quality (`ffmpeg` keyframe extraction):** Extract start, mid, and end frames (e.g., `0.5s`, `2.0s`, `3.5s`) and inspect for distorted petals, motion smearing, compression artifacts, text, logos, watermarks, or faces/people.
4. **Background Consistency:** Verify uniform deep burgundy-black background (`#0A0205` / near-black) without bright edges, vignette banding, or harsh color shifts so CSS `mix-blend-mode: screen` blends cleanly over `#430D20` / `#240611`.
5. **Mobile Cropping (`9:16` / narrow viewports):** Confirm central `~35–40%` horizontal band has balanced petal and gold dust density so `object-fit: cover` on mobile screens still frames rich floral drift without empty dead zones.
