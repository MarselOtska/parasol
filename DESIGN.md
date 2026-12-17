---
name: Parasol
description: One day on an Aegean beach, scrolled from noon to dusk; sea ink ground, sand reading surfaces, sun-gold action.
colors:
  ink: 'oklch(0.235 0.055 236)'
  ink-2: 'oklch(0.31 0.07 228)'
  ink-3: 'oklch(0.4 0.075 222)'
  sea: 'oklch(0.63 0.11 205)'
  sand: 'oklch(0.875 0.072 80)'
  sand-2: 'oklch(0.81 0.088 74)'
  sand-ink: 'oklch(0.3 0.06 55)'
  sun: 'oklch(0.84 0.165 84)'
  sun-deep: 'oklch(0.74 0.16 70)'
  coral: 'oklch(0.67 0.175 36)'
  coral-deep: 'oklch(0.55 0.17 30)'
  foam: 'oklch(0.975 0.014 95)'
  foam-dim: 'oklch(0.86 0.03 210)'
typography:
  display:
    fontFamily: 'Gloock, Iowan Old Style, Georgia, serif'
    fontSize: 'clamp(3rem, 2rem + 5vw, 6rem)'
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: '-0.03em'
  headline:
    fontFamily: 'Gloock, Iowan Old Style, Georgia, serif'
    fontSize: 'clamp(2.6rem, 1.9rem + 3.4vw, 5rem)'
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: '-0.02em'
  title:
    fontFamily: 'Gloock, Iowan Old Style, Georgia, serif'
    fontSize: 'clamp(1.5rem, 1.3rem + 0.9vw, 2.1rem)'
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: '-0.02em'
  lead:
    fontFamily: 'Schibsted Grotesk Variable, Helvetica Neue, Arial, sans-serif'
    fontSize: 'clamp(1.2rem, 1.1rem + 0.45vw, 1.45rem)'
    lineHeight: 1.5
  body:
    fontFamily: 'Schibsted Grotesk Variable, Helvetica Neue, Arial, sans-serif'
    fontSize: 'clamp(1rem, 0.96rem + 0.2vw, 1.13rem)'
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: 'Schibsted Grotesk Variable, Helvetica Neue, Arial, sans-serif'
    fontSize: 'clamp(0.83rem, 0.8rem + 0.15vw, 0.92rem)'
    fontWeight: 600
  data:
    fontFamily: 'JetBrains Mono Variable, ui-monospace, SF Mono, Menlo, monospace'
    fontSize: 'clamp(0.83rem, 0.8rem + 0.15vw, 0.92rem)'
    letterSpacing: '0'
rounded:
  sm: '6px'
  md: '14px'
  lg: '28px'
  pill: '999px'
spacing:
  s-1: '4px'
  s-2: '8px'
  s-3: '12px'
  s-4: '16px'
  s-5: '24px'
  s-6: '32px'
  s-7: '48px'
  s-8: '72px'
  s-9: '112px'
  s-10: '160px'
components:
  button-primary:
    backgroundColor: '{colors.sun}'
    textColor: '{colors.ink}'
    typography: '{typography.body}'
    rounded: '{rounded.pill}'
    padding: '0 24px'
    height: '48px'
  button-ghost:
    backgroundColor: 'transparent'
    textColor: '{colors.foam}'
    rounded: '{rounded.pill}'
    padding: '0 24px'
    height: '48px'
  button-ink:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.foam}'
    rounded: '{rounded.pill}'
    padding: '0 24px'
    height: '48px'
  chip:
    backgroundColor: 'transparent'
    textColor: '{colors.foam}'
    typography: '{typography.label}'
    rounded: '{rounded.pill}'
    padding: '0 16px'
    height: '40px'
  chip-selected:
    backgroundColor: '{colors.foam}'
    textColor: '{colors.ink}'
  card-foam:
    backgroundColor: '{colors.foam}'
    textColor: '{colors.ink}'
    rounded: '{rounded.md}'
    padding: '24px 32px 32px'
---

# Design System: Parasol

## Overview

**Creative North Star: "One Day on the Sand"**

The page is a single beach day. Saturated sea ink is the ground; a fixed WebGL sea behind it changes light as the visitor scrolls, and `--day` / `--dusk` (0 to 1, written from JS) push the sand sections toward coral as evening arrives. Reading surfaces are hot sand or pale foam cards set into the dark sea. Sun gold is the one action colour.

The voice is warm editorial: a high-contrast serif for large lines, a humane grotesk for reading, a mono for sunbed numbers and clocks. Objects sit on the page like beach things, slightly tilted (foam cards rotate 1.5deg, the QR tag hangs at -4deg and straightens on hover). Density is generous: section padding is 160px above and 112px below.

**Key Characteristics:**

- Dark sea ink dominant, sand sections as reading islands.
- One action colour (sun gold), pill shaped.
- Time of day is a token, not a decoration: sand shifts up to 38% toward coral.
- Tilted foam paper objects (tags, receipts, cards) carry content.
- Umbrella stripe (coral and foam, 14px bands) is the ornament.

## Colors

Deep marine ink with sun-bleached sand and one hot gold; coral only as evening.

### Primary

- **Sun Gold** (`sun`): every primary button, focus ring, selection, scrollbar thumb (via sun-deep), clock text. Gold on ink or on sand-ink only.
- **Sun Deep** (`sun-deep`): scrollbar thumb, pressed or secondary gold.

### Secondary

- **Dusk Coral** (`coral`, `coral-deep`): umbrella stripe, caret colour, dusk blend into sand, retail receipt stamp.
- **Aegean Sea** (`sea`): shader and map water accent.

### Neutral

- **Sea Ink** (`ink`, `ink-2`, `ink-3`): page ground, header glass, fallback gradient (`ink-2` to `ink`), text on foam.
- **Hot Sand** (`sand`, `sand-2`): reading sections via `--sand-now`, which blends toward coral with `--dusk`.
- **Sand Ink** (`sand-ink`): body text on sand sections.
- **Foam** (`foam`, `foam-dim`): default text on ink, card surfaces; `foam-dim` for secondary text on ink.

### Named Rules

**The Day Clock Rule.** Sand surfaces use `--sand-now`, never raw `sand`, so they follow the time of day.
**The One Gold Rule.** Sun gold marks the action and focus; nothing else is gold.

## Typography

**Display Font:** Gloock (Iowan Old Style, Georgia fallback)
**Body Font:** Schibsted Grotesk Variable (Helvetica Neue, Arial fallback)
**Label/Mono Font:** JetBrains Mono Variable (tabular numerals)

**Character:** A fat, stately serif against a friendly grotesk; the mono turns sunbed numbers and times into printed tags.

### Hierarchy

- **Display** (400, `--step-5` 3rem to 6rem, 1.02, -0.03em): hero line only, max 11ch.
- **Headline** (400, `--step-4` 2.6rem to 5rem, 1.02, -0.02em): section h2, max 16ch.
- **Title** (400, `--step-2` 1.5rem to 2.1rem): receipt and card headings. `--step-3` exists in the ramp.
- **Lead** (400, `--step-1`, 1.5): intro lines, max 36ch.
- **Body** (400, `--step-0` 1rem to 1.13rem, 1.55): prose max 62ch.
- **Label** (500 to 600, `--step--1` 0.83rem to 0.92rem): nav, chips, captions.
- **Data** (mono, tabular-nums): sunbed numbers, clock, queue times.

### Named Rules

**The Serif Is Big Rule.** Gloock appears only at step-2 and above (and the brand mark); small text is always the grotesk or the mono.

## Layout

Single column of full-width sections inside a `.wrap`: `min(100% - 2*gutter, 82rem)`, gutter `clamp(1rem, 0.5rem + 3vw, 3.5rem)`. Spacing is a 4px-base scale (`s-1` 4px to `s-10` 160px). Heroes and stages use asymmetric two-column grids (1.5fr/1fr, 1.6fr/1fr, 1.1fr/1fr) that collapse to one column at 860px or 959px; header nav collapses at 880px. Sections alternate ink (transparent over the sea, or solid `ink`) and sand. Section heads are a grid with 24px gap and 72px below. The beach map pins while scrolling.

## Elevation & Depth

Hybrid: tonal layering (sand and foam surfaces against ink) plus two soft, ink-tinted shadows. Header gains a 14px backdrop blur and a 1px white hairline on scroll.

### Shadow Vocabulary

- **Rest** (`0 1px 2px oklch(0.2 0.05 240 / 0.18), 0 6px 18px -6px oklch(0.2 0.05 240 / 0.25)`): buttons, queue cards.
- **Lifted** (`0 2px 4px oklch(0.2 0.05 240 / 0.2), 0 24px 60px -18px oklch(0.18 0.06 240 / 0.55)`): foam cards, QR tag, button hover.

### Named Rules

**The Tinted Shadow Rule.** Shadows are blurred and tinted with sea ink, never black and never hard-offset.

## Shapes

Pills for anything you press (999px: buttons, chips, clock). Soft paper corners for objects (6px, 14px, 28px; map frame 28px; QR tag 14px top, 28px bottom). Borders are 1.5px, either currentColor (ghost button, receipt stamp) or white at 35%. The stripe band (coral and foam, 14px repeat, 10px high) tops tags.

## Components

### Buttons

- **Shape:** full pill (999px), min-height 48px (small: 40px), 24px side padding, weight 600.
- **Primary:** sun gold on ink text, Rest shadow.
- **Hover / Focus:** lifts 2px with Lifted shadow; active returns and scales to 0.98; focus is a 2px sun outline offset 3px; disabled is 50% opacity.
- **Ghost / Ink:** ghost is a 1.5px inset currentColor ring; ink is ink with foam text.

### Chips

- **Style:** 40px pill, 1.5px white-35% border, translucent ink fill.
- **State:** `aria-pressed` fills foam with ink text.

### Cards / Containers

- **Foam card:** 14px radius, foam on ink text, Lifted shadow, rotated 1.5deg (flat below 959px), padding 24px 32px 32px.
- **Queue card:** 14px radius, Rest shadow.

### Navigation

Fixed glass header: transparent at top, 82% ink with blur once scrolled. Brand in Gloock at step-1; links at label size with 85% opacity, underline on hover. A sun-coloured mono clock pill shows time of day.

### QR Tag (signature)

Hanging foam tag with a punched hole, coral and foam stripe band, mono sunbed number; tilts -4deg and straightens to 1deg on hover. It is a working button into the demo.

### Receipt

Foam paper with a bordered, uppercase 0.06em stamp (service or retail), as a printed object, not a section label.

## Do's and Don'ts

### Do:

- **Do** put reading text on `--sand-now` with `sand-ink`, or on foam with ink; use foam on ink for everything else.
- **Do** build new sections from the spacing and type steps in the frontmatter.
- **Do** keep motion on `--ease-out` (160ms, 320ms, 700ms) and honour reduced motion.
- **Do** keep focus visible as the 2px sun ring.

### Don't:

- **Don't** use gold for decoration or add a second action colour.
- **Don't** use Gloock below step-2.
- **Don't** use hard offset or black shadows.
- **Don't** hard-code a sand value; go through `--sand-now`.
