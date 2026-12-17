# Rishiraj & Ayushi Wedding Website — Higgsfield Asset Plan

**Phase:** 2 — Creative Direction & UI/UX Design  
**Guiding Principle:** Preserve 100% of the couple's original photographs, palace film videos, event artworks, and map assets. Use Higgsfield **exclusively** for bespoke royal Indian decorative overlays, architectural frames, lighting elements, and surface textures.

---

## 1. Original Reference Assets Preserved (Do NOT Regenerate)

The following **62 verified assets** from the reference site will be downloaded as-is in Phase 3 and **must not** be replaced by AI-generated imagery:
- **Palace Opening Film & Stills (6):** `palace-film.mp4`, `palace-film-m.mp4`, `palace-film-opening.webp`, `palace-film-m-opening.webp`, `palace-film-poster.webp`, `palace-film-m-poster.webp`.
- **Couple Engagement Photos (30):** All 15 unique full-resolution `.webp` files and 15 `-thumb.webp` files across 18 gallery slots.
- **6 Event Hero Artworks (12):** `event-ganesh-pooja`, `event-mameru`, `event-garba`, `event-haldi`, `event-the-wedding`, `event-the-reception` (`.webp` and `-960.webp`).
- **Backdrops & Share Cards (8):** `opening-palace-at-blue-hour.webp` (+ `-960`), `rsvp-background.webp`, `countdown-background.webp`, `gallery-home-background.webp`, `gallery-engagement-background.webp`, `wedding-whatsapp-card.jpg`, `engagement-share.jpg`.
- **Itinerary & Maps (6):** `rishiraj-ayushi-weekend-itinerary.jpg`, `venue-map-art.webp`, `venue-map-icons.png`, `map-home.svg`, `map-garba.svg`, `map-wedding.svg`, `map-reception.svg`.

---

## 2. Higgsfield AI-Generated Asset List

| ID | Asset Name | Priority | Target Section(s) | Format & Dimensions | Aspect Ratio | Alpha / Blending |
|---|---|---|---|---|---|---|
| **HF-01** | **Floral Corner Garland (Marigold & Rose)** | **P0 (High)** | Family Invitation, RSVP Card, Itinerary | `.webp` / `.png` (Transparent) · `1024×1024` | `1:1` | True Alpha PNG/WebP |
| **HF-02** | **Floral Horizontal Divider Spray** | **P0 (High)** | Section transitions (above Celebrations, Gallery) | `.webp` / `.png` (Transparent) · `1600×320` | `5:1` | True Alpha PNG/WebP |
| **HF-03** | **Royal Rajasthani/Gujarati Jharokha Arch** | **P0 (High)** | Hero vignette overlay & Family Invitation frame | `.webp` / `.png` (Transparent center) · `1920×1080` | `16:9` | True Alpha PNG/WebP |
| **HF-04** | **Ornate Brass Diya (Lit Oil Lamp)** | **P1 (Med)** | Family Invitation & Ganesh Pooja accent | `.webp` / `.png` (Transparent) · `768×768` | `1:1` | Alpha or `screen` blend |
| **HF-05** | **Glowing Sky Lantern (Wedding Motif)** | **P1 (Med)** | RSVP Section (replacing CSS-only lanterns) | `.webp` / `.png` (Transparent) · `600×840` | `5:7` | Alpha + warm outer glow |
| **HF-06** | **Warm Ivory Handmade Paper Texture** | **P2 (Low)** | Family Invitation & RSVP ivory card surfaces | `.webp` (Seamless tile) · `1024×1024` | `1:1` | `multiply` / `overlay` at 8–12% opacity |
| **HF-07** | **Deep Burgundy Silk Brocade Texture** | **P2 (Low)** | Header, Footer, Event Details velvet cards | `.webp` (Seamless tile) · `1024×1024` | `1:1` | `soft-light` at 6–10% opacity |

---

## 3. Higgsfield Creative Direction & Prompt Specifications

### HF-01: Floral Corner Garland (Marigold, Mogra & Muted Rose)
- **Visual Style:** Botanical luxury watercolor-meets-editorial photography, crisp edges, isolated on pure transparent background.
- **Elements:** Deep burgundy roses (`#430D20`), muted dusty rose (`#B77A80`), fresh white mogra (jasmine) buds, and warm golden marigold petals with subtle champagne-gold leaf accents (`#D6B477`).
- **Usage:** Mirrored across all 4 corners of the Family Invitation and RSVP cards (`clamp(4rem, 10vw, 8.5rem)`), with gentle GSAP scroll sway.

### HF-02: Floral Horizontal Divider Spray
- **Visual Style:** Symmetrical horizontal garland of mogra jasmine strands, muted roses, and delicate gold-dusted eucalyptus leaves, centered with tapered ends.
- **Usage:** Placed between major dark sections to soften transitions with organic Indian wedding elegance.

### HF-03: Royal Jharokha Architectural Archway
- **Visual Style:** Intricate carved sandstone and antique champagne-gold (`#D6B477`) Indian palace jharokha arch silhouette with delicate jaali filigree along the inner rim, dark burgundy shadow falloff at outer edges, and a completely clear/transparent interior opening.
- **Usage:** Subtle framing layer (`opacity: 0.25–0.40`) around the Family Invitation and Palace Hero on desktop.

### HF-04 & HF-05: Ornate Brass Diya & Glowing Sky Lantern
- **Visual Style:** Photorealistic antique hammered brass diya with a warm golden flame (`HF-04`); warm paper-and-brass Indian wedding sky lantern glowing from within (`#FFF8ED` core to `#D6B477` amber rim) (`HF-05`).
- **Usage:** `HF-05` replaces the 4 CSS-only lanterns in `.rsvp__lanterns` for a truly cinematic, high-craft look while keeping the exact 4-lantern positioning and scroll-glow animation.

### HF-06 & HF-07: Luxury Paper & Brocade Textures
- **Visual Style:** Seamless, subtle, non-distracting micro-textures (cotton rag paper grain in `#FFF8ED`; tonal jacquard/brocade weave in `#430D20`) so surfaces feel tactile like a physical luxury wedding suite.

---

## 4. Non-Visual Asset Note (Background Music)
- Higgsfield handles visual/video assets only. For **Section 9 (Background Music Controls)**, we will need **1 ambient Indian wedding instrumental audio file** (`.mp3` + `.ogg` fallback, ~90–120s seamless loop, `< 2 MB`, e.g., soft shehnai, sitar, or bansuri flute). This should be sourced from a royalty-free library or provided by the couple in Phase 3.
