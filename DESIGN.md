---
name: Akshay Kalapgar Portfolio
description: A lecture bill for an AI agent engineer, printed in flat coral, ink and cool paper.
colors:
  coral: "#f2583e"
  on-coral: "#16100e"
  signal: "#b5341d"
  signal-bright: "#96260f"
  signal-dim: "rgba(242, 88, 62, 0.14)"
  blue: "#1b52b8"
  ochre: "#7a4f00"
  live: "#1c7033"
  paper: "#f3f4f2"
  paper-raised: "#ffffff"
  ink: "#16100e"
  ink-dim: "#4d4541"
  ink-faint: "#665d58"
  band: "#16100e"
  band-ink: "#f3f4f2"
  band-dim: "#bdb6b1"
  band-line: "#4a4340"
  line: "rgba(22, 16, 14, 0.16)"
  line-bright: "rgba(22, 16, 14, 0.34)"
typography:
  display:
    fontFamily: "Archivo, 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.5rem, 6.2vw, 5.25rem)"
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: "-0.012em"
    fontVariation: "'wdth' 62"
  headline:
    fontFamily: "Archivo, 'Arial Narrow', sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3rem)"
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: "-0.012em"
    fontVariation: "'wdth' 62"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.9vw, 1.5rem)"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'tnum'"
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.375
rounded:
  none: "0"
  sm: "2px"
spacing:
  gutter: "20px"
  gutter-wide: "44px"
  row: "24px"
  column-gap: "36px"
  column-gap-wide: "44px"
  band: "64px"
  band-wide: "96px"
  container: "88rem"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "0.65rem 1.4rem"
    height: "48px"
  button-solid-hover:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.on-coral}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.65rem 1.4rem"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  bill-row:
    backgroundColor: "{colors.band}"
    textColor: "{colors.band-ink}"
    rounded: "{rounded.none}"
    padding: "0.8rem 0.5rem 0.75rem"
  bill-row-hover:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.on-coral}"
  rule-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "24px 0"
  rule-row-hover:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.on-coral}"
  status-chip:
    backgroundColor: "transparent"
    textColor: "{colors.live}"
    rounded: "{rounded.none}"
    padding: "2px 8px"
  nav-bar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "56px"
  proof-tag:
    backgroundColor: "{colors.on-coral}"
    textColor: "{colors.band-ink}"
    rounded: "{rounded.none}"
    padding: "8px 14px"
---

# Design System: Akshay Kalapgar Portfolio

## Overview

**Creative North Star: "The Talk Bill"**

The site is printed like the bill for a headline speaker. One coral field owns whole regions of the page, ink and a cool paper white do everything else, and the name stands at poster scale beside a full-height portrait. Below the bill's face, each section is a full-width band that hangs from a heavy rule and announces its place in the running order with a two-digit numeral in the same condensed caps as its title.

The system is flat poster ink. The stylesheet contains no gradient, no blur and no box-shadow; depth is never simulated. Structure comes from three band tones (paper, coral, ink) and from hairline-ruled rows, so content sits in listings and columns divided by rules instead of in floating containers. Interaction is a hard cut: a row, a column or a button swaps its colours in one frame with no transition.

Light and dark both ship and follow the system setting. The coral field and the ink that sits on it are identical in both themes; only the paper ground, the body inks and the functional status colours change.

**Key Characteristics:**
- One coral field (`coral`) that owns regions, never a tint or a decoration.
- A single type family, Archivo, with the width axis: 62% width at weight 900 in caps for display, normal width for everything else.
- Three band tones: paper, coral, ink. Sections alternate tone at full width.
- Hairline-ruled rows and columns instead of cards; a 3px rule heads every section.
- Hover and focus invert to coral as one hard cut.
- Tabular figures everywhere; numerals are part of the poster voice.

## Colors

Three inks on one sheet: a warm coral, a brown-black ink and a cool white paper, with three small functional colours reserved for app status.

### Primary
- **Bill Coral** (`coral`): the field. It fills the hero's left column, the Kind words band, the Mission block, the phone menu sheet, and every hover or focus inversion. It also sets section numerals, list markers, link underlines, the active nav underline, the caret and the selection. It is the same value in light and dark.
- **Field Ink** (`on-coral`): the only text colour allowed on coral, in both themes (5.6:1). Also the ground of the portrait's proof tags.
- **Coral Text** (`signal`, `signal-bright`): coral darkened until it reads as text on paper (5.3:1). Used for the Beta status chip and legacy subpage labels. In dark it lifts to #ff7d66 and #ff9c89.

### Secondary
- **Status Blue** (`blue`), **Status Ochre** (`ochre`), **Status Green** (`live`): app status chips only (in development, in review, on the App Store). The chip always states its status in words; the colour only reinforces it. Dark values: #8fb4ff, #f0c062, #5fd47e.

### Neutral
- **Cool Paper** (`paper`): the page ground and the paper band. Dark: #141110.
- **Raised Paper** (`paper-raised`): the status strip under the hero, the portrait's backing and the phone outline's backing. Dark: #1e1a18.
- **Ink** (`ink`), **Ink Dim** (`ink-dim`), **Ink Faint** (`ink-faint`): headings and primary text; body paragraphs and descriptions (8.6:1); metadata such as dates, locations, issuers and tech lines (5.9:1). Dark: #f3f4f2, #c4bdb8, #9a928d.
- **Ink Band** (`band`, `band-ink`, `band-dim`, `band-line`): the inverse band used by the running order, the case-study strip, Contact and the footer, with its own text, secondary text and rule. In dark the band lifts off the ground to #241f1c; its inks do not change.
- **Hairline** (`line`, `line-bright`): row rules on paper. `line-bright` is the working rule; in dark both flip to the paper white at the same alpha.

### Named Rules
**The One Field Rule.** Coral is a region, not an accent sprinkle. It appears as a full band, a full block or a full row, or as a 2 to 4px stroke (underline, nav marker, rule). It is never a tint, a glow or a gradient stop.

**The Field Ink Rule.** Text on coral is always `on-coral`, in both themes. The one exception is the oversized section numeral and the phone-menu numerals on coral, which use `band-ink` as large display type.

**The Lockstep Rule.** Raw colour values live only in `:root` and its dark block in `app/globals.css`. Components use the semantic utilities (`bg-void`, `text-ink`, `bg-coral`, `bg-band`) and the field classes `on-coral` and `on-band`, which re-point buttons, links and focus rings for the ground they sit on.

## Typography

**Display Font:** Archivo variable at 62% width, weight 900 (with "Arial Narrow", sans-serif)
**Body Font:** Archivo at normal width (with ui-sans-serif, system-ui, sans-serif)
**Label/Mono Font:** none. The mono token resolves to Archivo; listings use the text face with tabular figures.

**Character:** One family doing two jobs through its width axis. The condensed heavy caps are the poster shouting a name; the normal-width text is the plain, specific small print underneath it.

### Hierarchy
- **Hero name** (900, 62% width, caps, `min(13.4vw, 19.5svh)` on large screens and `min(21.5vw, 11rem)` below, line-height 0.88): the page's only h1, two lines.
- **Display** (900, 62% width, caps, `clamp(2.5rem, 6.2vw, 5.25rem)`, 0.88): section titles and their running-order numerals. The six career figures use the same voice at `clamp(3rem, 5.4vw, 4.75rem)`.
- **Headline** (900, 62% width, caps, `clamp(2rem, 3.6vw, 3rem)`, 0.88): entity names inside a band, such as companies and app names (fixed steps of 2.5rem, 2.25rem, 1.75rem and 1.5rem also occur).
- **Title** (700, 1.5rem, 1.15, -0.015em): item titles at normal width, such as contributions, case studies and projects (1.19rem to 2rem by density).
- **Lead** (500, `clamp(1.25rem, 1.9vw, 1.5rem)`, 1.4): the first paragraph of a band and the hero role sentence (600 weight, up to 2rem).
- **Body** (400, 1.0625rem, 1.55): running text, capped between 58ch and 72ch.
- **Label** (600 to 700, 0.9375rem; 0.8125rem to 0.875rem for the smallest keys): dates, locations, tech lines, status values, nav items. No `text-transform`; tracking stays at 0 to 0.04em. Section annotations and status keys arrive in capitals from the copy in `lib/content.ts`, not from the type system.

### Named Rules
**The Two Widths Rule.** There are exactly two settings of Archivo: 62% width at weight 900 in caps (`.display`), and normal width at 400 to 700. Nothing sits between them, and no second family or monospace face is loaded.

**The Tabular Rule.** `font-variant-numeric: tabular-nums` is set on the body, so every date, count and running-order numeral aligns in its column.

## Layout

The page is a stack of full-width bands. Every band centres one container (max-width 88rem) with a 20px gutter that widens to 44px from the `md` breakpoint, and takes 64px of vertical padding, 96px from `md`.

The hero is the one composed viewport: from `lg` it is a grid of at least 100svh, a 3fr coral column beside a 2fr portrait column, with the running order pinned along the foot as an ink band of eight rows in four columns (two columns from `sm`, one below). Under `lg` the coral field, the portrait (5:4, then 16:10) and the running order stack.

Inside a band, content is a listing. Rows are grids with a narrow fixed first column (a date, a numeral or a key at 2.5rem to 11rem) and fluid columns after it, separated by 36px or 44px column gaps and 20 to 28px of row padding. Multi-column grids (metrics, status, apps) step 2, 3, 6 or 1, 2, 4 across `md` and `xl` and are divided by rules, never by gutters with backgrounds. Featured projects alternate image and text sides.

A section header is one baseline-aligned line: numeral, title and an optional annotation pushed to the far edge from `md`, all beneath a 3px rule in the band's text colour.

## Elevation & Depth

There is none, and that is a rule of the world. No element casts a shadow, no surface is blurred or translucent, and nothing overlaps another surface except the fixed nav bar and the phone menu sheet, which are opaque flat fills. Order and emphasis come from band tone (paper, raised paper, coral, ink), rule weight (1px hairline, 2px border, 3px section rule) and type scale.

### Named Rules
**The Flat Ink Rule.** `box-shadow`, `backdrop-filter`, `filter: blur` and gradients are absent from the build. A surface is distinguished by a solid tone change or a rule.

## Shapes

Square. Buttons carry a 2px radius, which is the only corner rounding in the interface itself; bands, rows, chips, tags, image frames and the nav are 0. Borders do the framing: 1px hairlines between rows, a 1px ink border around project captures, 2px ink borders on buttons, and 3px rules at section heads and under the active nav item. Icons are drawn as a single square-capped 2.5px stroke (menu, close, plus, minus).

Two things keep the shape of the object they depict: a phone screenshot sits in a 2px ink outline with a 1.25rem radius, and an app icon keeps its 22% platform corner. Neither is a surface style to reuse elsewhere.

## Components

### Buttons
Square-cornered ink blocks that invert as a hard cut.
- **Shape:** 2px radius, 2px border, min-height 48px, padding 0.65rem by 1.4rem, 1rem at weight 700.
- **Solid (primary):** ink fill with paper text. Hover and focus: coral fill, coral border, field-ink text.
- **Outline (secondary):** transparent with an ink border and ink text. Hover and focus: ink fill, paper text.
- **On coral:** borders and text use field ink; solid is field ink with paper text and inverts to paper; outline inverts to field ink with coral text.
- **On the ink band:** solid is coral with field-ink text and inverts to band-ink; outline uses band-ink and inverts to band-ink fill.
- **Active:** 1px downward nudge. There is no colour transition on any state.

### Running-order row (signature)
The numbered rows at the foot of the hero, which are also the page navigation. A three-column grid (2.5rem numeral, label, annotation) on the ink band with a `band-line` top rule; the numeral is coral, the annotation `band-dim`. On hover, focus or when current, the whole row becomes coral with field-ink text in one cut, and the focus outline is replaced by the inversion.

### Ruled rows and columns
The default container for any list: experience, projects, open source, credentials, skills, concepts. A 1px `line-bright` top rule, 20 to 28px vertical padding, and a closing bottom rule on the list. The hover variant (open source) and the case-study columns invert to coral with every descendant in field ink. Case-study columns inherit their colours from the band they sit on and rule in `currentColor`.

### Section header
A 3px rule in the band's text colour, then the two-digit numeral (coral on paper and ink bands, band-ink on coral), the title in display caps and an optional 0.9375rem annotation. Where scroll-driven animation is supported, the rule draws in from the left as the band enters.

### Chips and tags
- **Status chip:** square, 1px border in its own text colour, 0.875rem at weight 700, 2px by 8px padding, no fill. Colour by status (green, coral text, ochre, blue, ink-dim).
- **Proof tag:** field-ink block with band-ink text, 0.9375rem at 600, stacked flush to the portrait's bottom-right corner with 1px gaps.

### Links
Inline links carry a solid 2px coral underline, offset 0.2em, that thickens to 4px on hover and focus. On coral the underline is field ink. Quiet footer links are `band-dim` and step to `band-ink`.

### Navigation
At the top of the page the hero's running order is the navigation, so the bar is absent on desktop and only the menu button shows on phones. Past 60% of the first viewport a 56px paper bar with a 1px ink bottom border appears: the name in display caps at 1.5rem, section links at 0.9375rem and 600 in ink-dim, and a résumé link. The active section is marked by a 3px coral bottom border; hover shows an ink one. The phone menu is a full-screen coral sheet that wipes down by clip-path (300ms, house ease), listing sections in display caps between field-ink rules with their numerals.

### Disclosure
Experience rows expand with a plus that becomes a minus. The trigger is a 44px text button that inverts to ink on hover; the panel opens by animating grid rows over 300ms on the house ease (`cubic-bezier(0.16, 1, 0.3, 1)`).

### Motion
Hard cuts for state. Two authored movements: the hero name wipes up once on load (clip-path, 520ms, house ease, second line 90ms later), and section rules draw in on scroll. Everything is removed under `prefers-reduced-motion`.

### Focus
A 3px solid outline offset 3px: ink on paper, field ink on coral, coral on the ink band.

## Do's and Don'ts

### Do:
- **Do** give coral a whole region (band, block or row) or a 2 to 4px stroke, and set only `on-coral` text on it.
- **Do** set display type with `.display`: Archivo at 62% width, weight 900, caps, line-height 0.88.
- **Do** build lists as ruled rows or ruled columns with a 1px `line-bright` rule and a fixed narrow first column.
- **Do** open every section with the 3px rule, its two-digit numeral and its title on one baseline.
- **Do** make hover and focus a hard colour inversion with no transition.
- **Do** wrap content on coral in `on-coral` and on the ink band in `on-band` so buttons, links and focus rings re-point.
- **Do** state a status in words first and let its colour reinforce it.
- **Do** keep text at or above AA contrast in both themes and honour `prefers-reduced-motion`.

### Don't:
- **Don't** add `box-shadow`, blur, translucency or gradients to any surface.
- **Don't** round interface corners beyond 2px; only a depicted phone screen and app icon keep their own corners.
- **Don't** tint coral, lower its opacity for fills, or use it as small body text on paper (use `signal`).
- **Don't** load a second typeface or a monospace face, or set display caps at normal width.
- **Don't** float, tilt or pointer-follow anything; the world moves only by cuts and straight wipes.
- **Don't** put raw hex values in components, with one exception already in the stylesheet: the paper white used for solid buttons on coral.
