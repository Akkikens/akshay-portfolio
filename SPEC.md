# SPEC — Akshay Kalapgar Portfolio v4 "The Talk Bill"

> v4 (2026-12) replaces v3 "Liquid glass". The glass panels, the drifting colour backdrop, the tilt
> cards, the magnetic buttons and the per-section rise-and-fade reveals are gone; see git history
> for the v3 spec. Still no WebGL and no video.

Content comes from `lib/content.ts` — never hardcode copy in components. Colours come from the
tokens in `app/globals.css` — never put raw hex in components. Product facts live in `PRODUCT.md`;
the durable design system is recorded in `DESIGN.md`; the home page's direction contract is in
`.impeccable/surfaces/app-page-tsx.md`.

## 0. Concept

Akshay is an AI agent engineer, and the page is aimed at hiring managers for AI agent and
forward-deployed engineering roles. In five seconds they should see his face, know he builds
production agent systems, and reach the proof and the résumé or contact.

The look is a **lecture bill**: he is billed like a headline speaker. One flat coral field carries
his name at poster scale beside a full-height portrait, and the page's eight sections are printed
along the foot of the first screen as a numbered running order, which is also the navigation.
Below that, every section is a full-width band hanging from a heavy rule. It refuses both the dark
terminal portfolio and the soft glass hero with floating cards.

## 1. Stack

- Next.js 16 App Router, `output: 'export'` (static, `images.unoptimized`), React 19, TypeScript strict
- Tailwind CSS v4, CSS-first (`@theme` in `app/globals.css`, no tailwind.config)
- lenis smooth scroll; framer-motion is used only for the nav's scroll position
- One font via `next/font/google`: **Archivo** variable with the width axis (`--font-archivo`)

## 2. Design tokens (`app/globals.css`)

Raw values live in `:root` (light) and `@media (prefers-color-scheme: dark)`; `@theme inline` maps
them to the semantic utilities components use, so both themes stay in lockstep.

| Token | Light | Dark | Use |
|---|---|---|---|
| `void` | `#ffffff` | `#0b0c0e` | page ground |
| `raised` | `#f2f3f5` | `#17191c` | status strip, image grounds |
| `ink` / `ink-dim` / `ink-faint` | `#0d0e10` / `#43474e` / `#5d626b` | `#ffffff` / `#c3c7cd` / `#949aa3` | text (all ≥ 4.5:1 on ground) |
| `coral` | `#f2583e` | same | the field: hero, mission block, Kind words band, hover inversions |
| `on-coral` | `#0d0e10` | same | text and rules on the coral field, in both themes |
| `signal` | `#b5341d` | `#ff7d66` | coral as small text on the ground (the field colour fails AA there) |
| `band` / `band-ink` / `band-dim` / `band-line` | `#0d0e10` / `#ffffff` / `#b9bdc4` / `#3d4148` | `#1a1c20` / same | the inverse band: running order, case studies, contact, footer |

The neutrals are deliberately untinted: pure white and a cool near-black. A warm off-white ground
beside coral reads as another product's palette, so do not warm them up.
| `blue` / `ochre` / `live` | status words | lighter tints | app status labels only |
| `line` / `line-bright` | ink at 16% / 34% | paper at 16% / 34% | row rules |

No gradients, no blur, no shadows. Corners are square (2px on buttons); the only curves are the
phone outline around app screenshots and app icons.

**Type**: Archivo throughout. `.display` is the poster voice: width 62, weight 900, uppercase,
line-height 0.88. Text is Archivo at normal width, 17px, line-height 1.55. There is no mono face;
listings use tabular figures. Body measure stays under about 72 characters.

**Fields**: a container on coral takes `.on-coral`; one on the inverse band takes `.on-band`. Those
classes retheme buttons, links and focus rings inside it.

**Motion**: straight wipes and scroll choreography; hover states still invert as hard cuts.
- *Load*: the hero builds itself in order in CSS: the coral field draws across, the portrait is
  unveiled while the picture settles, the name rises line by line, the copy and proof tags settle,
  and the running order prints row by row.
- *Pin*: on screens at least 1024px wide and 860px tall the hero is sticky and the rest of the
  page slides up over it while it eases back and darkens (`.hero-pin`, `Hero.tsx`).
- *Scroll-scrubbed* (CSS `animation-timeline: view()`, finished state where unsupported): section
  rules draw in, listing rows rise, project captures are unveiled (`.curtain`), phone screens
  travel at different speeds (`.lift`), and the name fills the footer as the page ends (`.finale`).
- *On arrival*: section titles rise word by word (`components/motion/Words`), the six career
  figures count up (`components/motion/CountUp`).
- *Ticker*: one line of poster caps under the status strip that drifts and takes speed and
  direction from the scroll (`components/motion/Ticker`); decorative and `aria-hidden`.
- A coral line along the nav bar shows scroll progress.
Text is always in the server HTML; components only hide it after mount when it is still below the
fold. Nothing follows the pointer. `prefers-reduced-motion` removes all of it.

## 3. Primitives

- `components/ui/Section` — a band. Header is one line: place in the running order, the title in
  poster caps, the annotation at the far edge, under a 3px rule. `tone`: `paper`, `coral` or `band`.
- `components/ui/Button` — square ink block. `solid` is filled, `outline` is ruled.
- `.bill-row` — a running-order row; inverts to coral on hover, focus or when current.
- `.rule-row` — a ruled listing row; `.rule-row--hover` inverts to coral on hover or focus.
- `.link-sweep` — inline link with a coral underline that thickens on hover.
- `.phone-frame` — plain ruled outline for app screenshots.

## 4. Page (`app/page.tsx`)

`Nav` → Hero (with the running order) → StatusStrip → About (01) → Experience (02) → case studies
band → Projects (03) → Open source (04) → Credentials (05) → Kind words (06, coral) → Apps (07) →
Contact (08, ink band) → Footer. The section registry (`sections` in `lib/content.ts`) drives the
numbering, the running order and the nav scroll-spy.

## 5. Sections

- **Hero** — at `lg` and up it fills the first screen. Left 60%: the coral field with the status
  line and location, the name (the only h1) in poster caps, the role sentence, the tagline and the
  two actions: *See my agent work* (solid, to Experience) and *Résumé* (outline, download). Right
  40%: the portrait at full field height with the three proof tags stacked in its lower right
  corner. Along the foot: the running order, all eight sections as numbered rows in four columns.
  Below `lg` the field, the portrait and the running order stack in that order.
- **Nav** — at the top of the page the running order is the navigation, so on desktop the bar is
  hidden and on phones only the menu button shows. Past about 60% of the first screen a slim ruled
  bar appears with the name, five links (the current one underlined in coral) and the résumé link.
  Phones get a full-screen coral menu with focus trap, scroll lock and `inert` page; it stays
  mounted and is driven by state.
- **StatusStrip** — six ruled key/value cells (2 / 3 / 6 columns).
- **About** — bio at reading size with the mission on a coral block, the skills as a ruled listing
  beside it, and the six career figures in a full-width grid, one per cell.
- **Experience** — one ruled row per role: dates, company in poster caps, title, location and an
  expandable detail list. The current role opens by default.
- **Case studies** — three ruled columns on the ink band linking to `/work/<slug>/`; a column
  inverts to coral on hover.
- **Projects** — the two featured projects with a capture beside the write-up, alternating sides;
  the rest as ruled rows. Stack is one plain line, links are text.
- **Open source** — a numbered ledger; rows invert to coral on hover.
- **Credentials** — two-column ruled list with PDF and Verify links where they exist.
- **Kind words** — four quotes in two ruled columns on the coral field.
- **Apps** — one column per app (4 / 2 / 1 across breakpoints): the real screenshot in a phone
  outline, icon, name, **status** in words (On the App Store / Beta / In review / In development /
  Concept; colour only reinforces the word) with the literal detail beneath, the pitch, two or
  three features, platforms, credit where owed, and links. Concepts get one quiet row with no
  screenshot. Status copy is literal: an app is "On the App Store" only once its listing is live.
- **Contact** — on the ink band: the headline as the section title, the blurb, the email address
  as one large link, then *Write to me* and the profile buttons.
- **Footer** — continues the ink band: copyright, repo credit, profile links, then case studies,
  privacy and `/llms.txt`.
- **Subpages** — `/work`, `/work/<slug>` and the privacy policy share the tokens, the ruled rows
  and `SubpageHeader`. The 404 is a full coral screen with the number at poster scale.
- **OG / Twitter images** — still the v3 artwork (dark ground, coral accent); not yet redrawn.

## 6. Accessibility & performance floor

- One h1. Sections h2, entries h3. Visible 3px focus ring everywhere (ink on paper, ink on coral,
  coral on the ink band); touch targets ≥ 44px.
- Text contrast ≥ 4.5:1 in both themes. Coral is a field colour: small text on the ground uses
  `signal`, never `coral`.
- All images: WebP where we control them, width/height set, `loading="lazy"` below the fold,
  descriptive alt. External links: `target="_blank" rel="noopener noreferrer"`.
- No WebGL, no video, no third-party UI libs. Target Lighthouse mobile ≥ 90.

## 7. Copy rules

- No em dashes, and no spaced en dashes or hyphens used as dashes, anywhere a visitor or crawler
  reads (content, metadata, OG images, `public/llms.txt`). Use periods, commas or colons. Date
  ranges read "May 2025 to present"; metadata may use an unspaced en dash for a range.
- Goldi's scale is "100K+ users" everywhere.

## 8. What not to do

- No raw hex in components (exceptions: OG image generators, which can't read CSS).
- No gradients, glass, blur or shadows. No cards: structure is bands and ruled rows.
- No small label above a heading. The section number sits on the heading's own line.
- No theme toggle — the system setting decides.
- No pointer-following, tilt or float effects, and no identical entrance on every section.

## 9. SEO and case studies

- Homepage title "Akshay Kalapgar · AI Agent Engineer"; every page has its own title, ~155-char
  description and canonical. Subpages that set openGraph/twitter must pass `shareImages` from
  `lib/site.ts` (a child block replaces the root one, file images included).
- JSON-LD via `components/seo/JsonLd.tsx`: Person + WebSite + ProfilePage on `/`, Article +
  BreadcrumbList on each case study.
- Case studies (`/work/<slug>/`, data in `lib/caseStudies.ts`) are server-rendered with one H1 and
  Problem / Approach / Architecture / Results sections. Claims come only from `lib/content.ts` and
  the résumé; where those stop, stay high level.
- Subpages use `SubpageHeader`, not the scroll-spy `Nav`. Internal page links use `next/link`.
- Content that carries links or the LCP never starts hidden. The one exception is the hero name's
  half-second wipe on load.
