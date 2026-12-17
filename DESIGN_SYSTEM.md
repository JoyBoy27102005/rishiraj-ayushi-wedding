# Rishiraj & Ayushi Wedding Website — Design System

**Phase:** 2 — Creative Direction & UI/UX Design  
**Aesthetic Direction:** Royal Indian Heritage × Modern Luxury Editorial × Cinematic Wedding Film  

---

## 1. Colour Palette & Tonal Architecture

### 1.1 Core Brand Tokens

| Token Name | Hex | RGB | Role & Usage |
|---|---|---|---|
| `--color-burgundy` | `#430D20` | `67, 13, 32` | Primary royal ground, hero/section velvet depth, primary action buttons on light surfaces, luxury card borders. |
| `--color-gold` | `#D6B477` | `214, 180, 119` | Primary metallic accent, monogram `&`, hairline borders, filigree, eyebrows, Three.js particles, primary CTAs on dark surfaces. |
| `--color-ivory` | `#FFF8ED` | `255, 248, 237` | Primary light text on dark surfaces, warm invitation parchment cards, high-contrast editorial surfaces. |
| `--color-rose` | `#B77A80` | `183, 122, 128` | Romantic secondary accent, floral highlights, subtle dividers, active/hover states, quote marks. |
| `--color-brown` | `#35231F` | `53, 35, 31` | Primary body ink on light/ivory surfaces, deep warm grounding for typography and subtle shadows. |

### 1.2 Extended Tonal Scale & Surfaces

| Token Name | Hex | Role & Usage |
|---|---|---|
| `--color-burgundy-deep` | `#240611` | Obsidian burgundy for header, footer, and cinematic video scrims. |
| `--color-burgundy-soft` | `#5C1730` | Hover state for primary burgundy buttons and interactive dark cards. |
| `--color-gold-light` | `#EED4A4` | Hover state for champagne gold CTAs, active nav indicators, diya glow core. |
| `--color-gold-muted` | `rgba(214, 180, 119, 0.38)` | Subtle hairline borders (`1px`), card dividers, countdown rules. |
| `--color-ivory-warm` | `#F7EBD9` | Secondary parchment surface for nested invitation cards and itinerary framing. |
| `--color-brown-muted` | `#6B504A` | Secondary/caption ink on ivory surfaces (dates, addresses, sign-off helper text). |
| `--color-scrim-dark` | `rgba(26, 7, 14, 0.78)` | Frosted glass / dark velvet card backing over full-bleed photography. |

### 1.3 Event-Specific Atmospheric Themes
Each of the 6 wedding celebrations retains its distinct mood while harmonizing with the core `#430D20` / `#D6B477` / `#FFF8ED` palette:

| Event | Ground (`--event-bg`) | Accent (`--event-accent`) | Mid-tone (`--event-mid`) | Mood |
|---|---|---|---|---|
| **Ganesh Pooja** | `#4A1F14` | `#F4CA7E` | `#B56B2B` | Sacred morning saffron, lit diya warmth |
| **Mameru** | `#521830` | `#F3C4A0` | `#A44B68` | Festive Gujarati rose & bandhani silk |
| **Garba** | `#1A1D3D` | `#E8C99B` | `#5A4C82` | Starlit indigo night & dandiya energy |
| **Haldi** | `#5B3510` | `#FCE895` | `#CE8B22` | Marigold yellow & sun-drenched turmeric |
| **The Wedding** | `#430D20` | `#EED4A4` | `#B77A80` | Royal deep burgundy & sacred mandap fire |
| **The Reception** | `#2B1830` | `#E7C28D` | `#724167` | Twilight plum, champagne & evening lights |

### 1.4 Contrast & Accessibility Standards
- All primary text on dark grounds (`#FFF8ED` on `#430D20` or `#240611`) exceeds **WCAG AAA (10.5:1+)**.
- All primary text on light grounds (`#35231F` on `#FFF8ED`) exceeds **WCAG AAA (12.8:1)**.
- Champagne Gold (`#D6B477`) on `#430D20` achieves **~6.2:1 (WCAG AA+)** for headings, eyebrows, and buttons; never used for tiny body copy on ivory.

---

## 2. Typography System

### 2.1 Font Family Recommendations (Google Fonts / Self-Hosted WOFF2)
1. **Display & Editorial Serif:** **`Cormorant Garamond`** (Weights: `400`, `500`, `600`, `400 Italic`, `600 Italic`)
   - *Why:* High-contrast strokes, razor-sharp serifs, and regal proportions that evoke carved royal invitations and luxury editorial magazines.
2. **UI & Body Sans-Serif:** **`Plus Jakarta Sans`** (Weights: `400`, `500`, `600`, `700`)
   - *Why:* Clean geometric clarity with warm humanism; effortless legibility at small sizes for IST timestamps, Chandkheda/Motera addresses, and navigation.
3. **Calligraphic Accent (Sparingly):** **`Pinyon Script`** (Weight: `400`)
   - *Why:* Reserved strictly for decorative ampersands (`&`), subtle section watermarks, or the *"With love"* sign-off—never for essential dates or addresses.

### 2.2 Fluid Type Scale (`clamp()`)

| Role | Font Family | Size (`clamp`) | Line Height | Letter Spacing | Weight |
|---|---|---|---|---|---|
| **Hero Display (`h1`)** | Cormorant Garamond | `clamp(3.25rem, 8.5vw, 7.75rem)` | `0.92` | `-0.03em` | `400` |
| **Section Heading (`h2`)** | Cormorant Garamond | `clamp(2.25rem, 5.5vw, 4.5rem)` | `1.02` | `-0.025em` | `400` |
| **Card / Event Title (`h3`)** | Cormorant Garamond | `clamp(1.65rem, 3.2vw, 2.75rem)` | `1.10` | `-0.02em` | `500` |
| **Editorial Quote** | Cormorant Garamond (Italic) | `clamp(1.15rem, 2.2vw, 1.65rem)` | `1.35` | `0` | `400` |
| **Eyebrow / Kicker** | Plus Jakarta Sans | `0.75rem` (`12px`) | `1.30` | `0.18em` (Uppercase) | `600` |
| **Body Copy** | Plus Jakarta Sans | `clamp(0.95rem, 1.1vw, 1.0625rem)` | `1.65` | `0.005em` | `400` |
| **Countdown Numerals** | Cormorant Garamond | `clamp(2rem, 5.5vw, 3.75rem)` | `1.00` | `-0.02em` (`tabular-nums`) | `500` |
| **Button / CTA** | Plus Jakarta Sans | `0.8125rem` (`13px`) | `1.20` | `0.12em` (Uppercase) | `600` |

---

## 3. Spacing, Grid & Elevation System

### 3.1 Layout & Container Tokens
- **Horizontal Gutter:** `clamp(1.25rem, 5vw, 5rem)`
- **Max Content Width:** `76rem` (`1216px`) for wide grids; `52rem` (`832px`) for editorial cards (Family, RSVP).
- **Section Vertical Rhythm:** `clamp(4rem, 9vw, 8rem)` padding-block.
- **Sticky Header Height:** `4.5rem` (`72px`) desktop, `4rem` (`64px`) mobile.

### 3.2 Border & Ornamentation Language
- **Double-Hairline Frame:** Outer `1px solid rgba(214, 180, 119, 0.45)` + inset `1px solid rgba(214, 180, 119, 0.22)` (`8px–12px` inset) to mirror traditional foil-stamped wedding cards.
- **Corner Radii:** Sharp editorial corners (`2px`–`4px`) for cards and buttons; `9999px` (pill) reserved for the floating Music Controller and Venue Map markers.
- **Shadows:** Warm dark-burgundy tinted shadows (`0 24px 48px -12px rgba(20, 4, 10, 0.65)`) rather than cold black/grey shadows.

---

## 4. UI Component Patterns

### 4.1 Buttons & Actions
- **Primary Gold (`--variant-gold`):** Background `#D6B477`, Text `#35231F`, Hover `#EED4A4`. Used on dark/burgundy backgrounds (*Read the Invitation*, *View Schedule*, *Download Itinerary*).
- **Primary Burgundy (`--variant-burgundy`):** Background `#430D20`, Text `#FFF8ED`, Border `1px solid #D6B477`, Hover `#5C1730`. Used on Warm Ivory cards (*RSVP on Google Forms*).
- **Ghost Champagne (`--variant-ghost`):** Transparent background, `1px solid rgba(214, 180, 119, 0.65)`, Text `#FFF8ED`, Hover fill `rgba(214, 180, 119, 0.14)`. Used for secondary links (*Add to Calendar*, *About this event*).
- **Touch Target Minimum:** All interactive controls enforce `min-height: 44px; min-width: 44px;`.

### 4.2 Interactive States & Focus
- **Focus Ring:** `2px solid #EED4A4` with `outline-offset: 4px` for high visibility on both dark and light surfaces.
- **Micro-Elevation:** Cards subtly lift (`translateY(-3px)`) with border brightening (`#D6B477`) on hover.
