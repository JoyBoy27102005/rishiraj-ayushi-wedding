# Rishiraj & Ayushi Wedding Website — Higgsfield Generation Prompts (Phase 3)

**Source Plan:** [HIGGSFIELD_ASSET_PLAN.md](file:///C:/Users/asus%20laptop/OneDrive/Documents/Rishiraj_Ayushi_Wedding/HIGGSFIELD_ASSET_PLAN.md)  
**Design Tokens:** Deep Burgundy `#430D20` · Champagne Gold `#D6B477` · Warm Ivory `#FFF8ED` · Muted Rose `#B77A80` · Dark Brown `#35231F`  
**Strict Rule:** Decorative & architectural assets only. Zero people, faces, or couple portraits. All 62 original reference assets remain untouched.

---

## Generation Order & Priority
1. **HF-03:** Royal Jharokha Architectural Archway *(First Generation Priority)*
2. **HF-01:** Floral Corner Garland (Marigold, Mogra & Muted Rose) *(P0)*
3. **HF-02:** Floral Horizontal Divider Spray *(P0)*
4. **HF-04:** Ornate Brass Diya (Lit Oil Lamp) *(P1)*
5. **HF-05:** Glowing Sky Lantern (Wedding Motif) *(P1)*
6. **HF-06:** Warm Ivory Handmade Paper Texture *(P2)*
7. **HF-07:** Deep Burgundy Silk Brocade Texture *(P2)*

---

## 1. HF-03 — Royal Jharokha Architectural Archway *(First Priority)*

1. **Production-Ready Prompt:**
   > Intricate royal Rajasthani and Gujarati palace jharokha archway frame viewed straight-on in symmetrical architectural elevation, carved dark sandstone and antique champagne gold leaf (#D6B477) cusped Mughal-Rajput arch with delicate geometric jaali lattice filigree along the outer pillars and spandrels, subtle deep burgundy shadow depth (#430D20) on the outer carved recesses, completely empty hollow transparent center opening, luxury editorial wedding invitation framing element, ultra-crisp edges, isolated on pure transparent background, photorealistic architectural relief, 8k detail.
2. **Visual Composition:**
   - Centered, perfectly symmetrical front-facing archway framing the outer 15–20% perimeter of the canvas (pillars on left/right, cusped scalloped arch across the top).
   - At least 65% of the central interior must remain completely open and unobstructed so hero typography, palace video, or the Family Invitation card sits cleanly inside.
3. **Dimensions & Aspect Ratio:**
   - `1920 × 1080 px` · **16:9** landscape (export as `.webp` / `.png` with alpha).
4. **Background & Transparency Requirements:**
   - Genuinely transparent interior opening and outer bleed (`RGBA` alpha channel). No solid sky, no palace interior behind the arch, no floor.
5. **Lighting & Colour Specifications:**
   - Soft warm directional rim light from upper-right catching champagne gold leaf (`#D6B477` / `#EED4A4`) bevels; deep burgundy-brown ambient occlusion (`#430D20` / `#35231F`) in carved crevices.
6. **Negative Prompt:**
   - `people, couple, bride, groom, faces, hands, silhouettes, sky, clouds, palace interior, furniture, text, watermark, signature, blurry edges, flat vector, cartoon, neon colors, solid background`
7. **Recommended Higgsfield Settings:**
   - **Style / Mode:** Photorealistic Architectural Detail / Luxury Editorial
   - **Aspect Ratio:** `16:9` (1920×1080)
   - **Background:** Transparent / Alpha PNG (or clean dark-isolated matte for alpha extraction)
   - **Guidance / Fidelity:** High (`7.5–9.0`) for strict symmetry and clean cusped arch geometry.

---

## 2. HF-01 — Floral Corner Garland (Marigold, Mogra & Muted Rose)

1. **Production-Ready Prompt:**
   > Luxury botanical corner floral garland arrangement shaped in an L-curve for the top-left corner of an invitation card, featuring lush deep burgundy garden roses (#430D20), dusty muted rose blooms (#B77A80), delicate creamy ivory mogra jasmine buds (#FFF8ED), subtle golden-amber marigold petals, and fine champagne gold-dusted foliage (#D6B477), fine-art botanical editorial photography meets delicate watercolor realism, crisp isolated petals, zero drop shadow, genuinely transparent background.
2. **Visual Composition:**
   - Anchored tightly in the top-left corner, tapering gracefully along the top edge (rightward) and left edge (downward) in an organic L-shape, leaving the bottom-right 60% of the canvas empty.
   - Designed to be CSS-mirrored (`scaleX(-1)`, `scaleY(-1)`, `scale(-1)`) for all 4 card corners.
3. **Dimensions & Aspect Ratio:**
   - `1024 × 1024 px` · **1:1** square (export as transparent `.png` / `.webp`).
4. **Background & Transparency Requirements:**
   - 100% genuine transparent `RGBA` background with clean anti-aliased petal edges and zero white/grey haloing.
5. **Lighting & Colour Specifications:**
   - Soft diffused natural studio light; rich burgundy (`#430D20`), muted rose (`#B77A80`), warm ivory (`#FFF8ED`), and soft metallic champagne gold (`#D6B477`) highlights.
6. **Negative Prompt:**
   - `people, hands, vase, pot, table, paper background, drop shadow, harsh black outline, text, watermark, cropped petals touching right or bottom edge, plastic flowers, oversaturated neon`
7. **Recommended Higgsfield Settings:**
   - **Style / Mode:** Botanical Editorial / Isolated Object
   - **Aspect Ratio:** `1:1` (1024×1024)
   - **Background:** Transparent
   - **Guidance:** `7.5–8.5`

---

## 3. HF-02 — Floral Horizontal Divider Spray

1. **Production-Ready Prompt:**
   > Symmetrical horizontal Indian wedding floral garland spray centered horizontally, woven with creamy white mogra jasmine strands (#FFF8ED), muted dusty rose blossoms (#B77A80), deep burgundy rose accents (#430D20), and fine champagne gold leaf sprigs (#D6B477), tapering delicately toward both left and right ends, luxury editorial botanical arrangement, overhead flat-lay studio lighting, isolated on pure transparent background.
2. **Visual Composition:**
   - Centered horizontal ribbon/spray occupying the middle 80% width and middle 50% height, tapering cleanly at both ends without clipping any edge.
3. **Dimensions & Aspect Ratio:**
   - `1600 × 320 px` · **5:1** ultra-wide banner (or `1920 × 384 px`, transparent `.png` / `.webp`).
4. **Background & Transparency Requirements:**
   - Genuinely transparent `RGBA` background; no tabletop, no cast shadows.
5. **Lighting & Colour Specifications:**
   - Even, luminous top-down editorial lighting; harmonious `#FFF8ED`, `#B77A80`, `#430D20`, and `#D6B477` tones.
6. **Negative Prompt:**
   - `people, hands, ribbon text, vertical orientation, clipped edges, background texture, drop shadow, dark vignette, cartoon, vector clip art`
7. **Recommended Higgsfield Settings:**
   - **Style / Mode:** Botanical Flat-Lay / Isolated Ornament
   - **Aspect Ratio:** Custom wide (`5:1` / `16:3` cropped cleanly)
   - **Background:** Transparent
   - **Guidance:** `8.0`

---

## 4. HF-04 — Ornate Brass Diya (Lit Oil Lamp)

1. **Production-Ready Prompt:**
   > Single ornate traditional Indian hammered antique brass diya oil lamp viewed at a subtle three-quarter eye-level angle, intricate lotus-petal carved rim in warm champagne gold brass (#D6B477) with deep bronze-brown patina (#35231F), holding a serene glowing golden flame with a soft warm ivory-amber core (#FFF8ED), no smoke, luxury cinematic still life photography, isolated on pure transparent background.
2. **Visual Composition:**
   - Centered single diya occupying ~65% of the frame with generous headroom above the flame tip so the glow never clips.
3. **Dimensions & Aspect Ratio:**
   - `768 × 768 px` · **1:1** square (transparent `.png` / `.webp`).
4. **Background & Transparency Requirements:**
   - Genuinely transparent `RGBA` background; warm flame glow should feather smoothly into transparency without hard rectangular edges.
5. **Lighting & Colour Specifications:**
   - Self-illuminated warm flame (`#FFF8ED` core -> `#D6B477` amber halo) reflecting softly off hammered brass (`#D6B477`) and dark brown/burgundy patina (`#35231F` / `#430D20`).
6. **Negative Prompt:**
   - `people, hands, multiple diyas, table, cloth, rangoli floor, heavy smoke, fire hazard, text, watermark, solid black box`
7. **Recommended Higgsfield Settings:**
   - **Style / Mode:** Cinematic Still Life / Product Isolation
   - **Aspect Ratio:** `1:1` (768×768)
   - **Background:** Transparent
   - **Guidance:** `7.5`

---

## 5. HF-05 — Glowing Sky Lantern (Wedding Motif)

1. **Production-Ready Prompt:**
   > Single delicate Indian wedding sky lantern floating upright, translucent warm ivory rice-paper body (#FFF8ED) with fine champagne gold brass wire ribs (#D6B477) and subtle muted rose-burgundy lower rim trim (#430D20), illuminated from within by a soft golden-amber candle glow, serene atmospheric evening aesthetic, isolated on pure transparent background with soft feathered inner radiance.
2. **Visual Composition:**
   - Centered upright lantern occupying ~70% of the canvas height with clean breathing room on all sides so 4 scaled instances can float in the RSVP section.
3. **Dimensions & Aspect Ratio:**
   - `600 × 840 px` · **5:7** vertical portrait (transparent `.png` / `.webp`).
4. **Background & Transparency Requirements:**
   - Genuinely transparent `RGBA` background; no night sky, no stars, no bokeh behind the lantern.
5. **Lighting & Colour Specifications:**
   - Warm internal candle luminance (`#FFF8ED` center fading to `#D6B477` warm gold edges and `#35231F` wire frame).
6. **Negative Prompt:**
   - `people, crowd, night sky, stars, city lights, multiple lanterns, text, Chinese characters, neon pink, solid dark background`
7. **Recommended Higgsfield Settings:**
   - **Style / Mode:** Cinematic Object Isolation
   - **Aspect Ratio:** `5:7` (or `3:4` vertical)
   - **Background:** Transparent
   - **Guidance:** `7.5`

---

## 6. HF-06 — Warm Ivory Handmade Paper Texture

1. **Production-Ready Prompt:**
   > Seamless tileable macro texture of luxury warm ivory handmade cotton rag invitation paper (#FFF8ED), ultra-subtle organic deckle fiber grain and soft warm cream tonal variation, completely flat even top-down illumination, zero vignette, zero creases or folds, minimalist luxury stationery surface.
2. **Visual Composition:**
   - Edge-to-edge uniform flat surface texture with zero focal object or directional gradient, engineered for seamless CSS `background-repeat: repeat`.
3. **Dimensions & Aspect Ratio:**
   - `1024 × 1024 px` · **1:1** square (seamless tileable `.webp`).
4. **Background & Transparency Requirements:**
   - Opaque seamless tile (used at 8–14% opacity or `multiply` blend over `#FFF8ED` ivory cards).
5. **Lighting & Colour Specifications:**
   - Perfectly even flat studio lighting; warm ivory (`#FFF8ED`) with micro-fibers in subtle warm parchment (`#F2E4CE`).
6. **Negative Prompt:**
   - `vignette, shadows, folds, tears, stains, text, calligraphy, gold foil border, flowers, directional light gradient, seams`
7. **Recommended Higgsfield Settings:**
   - **Style / Mode:** Seamless Material Texture / Tileable
   - **Aspect Ratio:** `1:1` (1024×1024)
   - **Tiling:** Enabled (Seamless)
   - **Guidance:** `6.5–7.5`

---

## 7. HF-07 — Deep Burgundy Silk Brocade Texture

1. **Production-Ready Prompt:**
   > Seamless tileable macro texture of royal Indian deep burgundy Banarasi silk brocade fabric (#430D20), ultra-subtle tone-on-tone woven paisley and lotus motif in slightly darker wine (#240611) with whisper-fine muted antique gold thread sheen (#D6B477 at very low contrast), flat even illumination, zero folds or draping, luxury textile surface.
2. **Visual Composition:**
   - Perfectly flat, uncreased top-down fabric weave with uniform scale across all edges for seamless tiling.
3. **Dimensions & Aspect Ratio:**
   - `1024 × 1024 px` · **1:1** square (seamless tileable `.webp`).
4. **Background & Transparency Requirements:**
   - Opaque seamless tile (blended at 6–10% opacity over `#430D20` / `#240611` velvet sections).
5. **Lighting & Colour Specifications:**
   - Even soft diffused lighting; deep burgundy `#430D20` base, `#240611` shadow weave, subtle `#D6B477` micro-shimmer.
6. **Negative Prompt:**
   - `folds, drapes, wrinkles, people, clothing, sari border, bright shiny gold, high contrast, vignette, seams, text, watermark`
7. **Recommended Higgsfield Settings:**
   - **Style / Mode:** Seamless Textile / Tileable Surface
   - **Aspect Ratio:** `1:1` (1024×1024)
   - **Tiling:** Enabled (Seamless)
   - **Guidance:** `7.0`
