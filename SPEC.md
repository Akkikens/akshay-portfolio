# SPEC — Akshay Kalapgar Portfolio v5 "Proof Sheet"

> v5 (2026-12) replaces v4 "The Talk Bill". The accent hero field, the condensed all-caps display
> type, the numbered section headers, the running order, the ticker, the pinned hero, the count-up
> figures and the full-width footer name are all gone; see git history for the v4 spec.

Content comes from `lib/content.ts` — never hardcode copy in components. Colours come from the
tokens in `app/globals.css` — never put raw hex in components. Product facts live in `PRODUCT.md`.

## 0. Why v5 exists

The owner's verdict on v4, in his words: it "looks like claude has made my portfolio", "i dont see
readability", "theres huge numbers", "nthg special". v4 failed because every element was
poster-sized, so nothing had priority and the reading text was an afterthought; because flat colour
plus heavy condensed caps is a recognisable machine default; and because the design was made of
type tricks instead of his own pictures.

v5 answers each point:

1. **Readable first.** Sentence-case headings at modest sizes, 18px body text in full-strength ink,
   a 65-character measure, and exactly one large thing per screen.
2. **Built on his pictures.** The portrait, the project captures and the app screens are the
   largest objects on the page. Type serves them.
3. **One signature interaction.** Every picture has a second version printed underneath it. Moving
   the pointer over a picture slides a round lens across it that shows the print (§4). This is the
   memorable thing; nothing else competes with it.

## 1. Concept

A photographer's **proof sheet**: a clean white sheet of frames with short notes beside them, and
a loupe you slide over a frame to look closer. Calm, precise, obviously hand-arranged. The page is
aimed at hiring managers for AI agent engineering roles (see `PRODUCT.md`): in five seconds they
see his face, read what he does in one sentence, and can reach the work, the résumé and contact.

Refuse on sight: all-caps display type, any text larger than the hero name, numbered section
headers, small tracked uppercase labels above headings, cards with shadows, glass, gradients,
coloured full-width bands, pills, emoji, marquee tickers, counters that animate.

## 2. Stack (unchanged)

Next.js 16 App Router, static export, React 19, TypeScript strict, Tailwind v4 CSS-first
(`@theme` in `app/globals.css`), framer-motion 12, lenis. No new dependencies.

## 3. Tokens and type (`app/globals.css`)

Keep the existing neutral tokens exactly as they are on `main` (`void` `#ffffff` / `#0b0c0e`,
`raised`, `ink`, `ink-dim`, `ink-faint`, `signal`, `accent`, `on-accent`, `band*`, `line`,
`line-bright`, `blue`, `ochre`, `live`). Light and dark both ship and follow the system setting.

**Accent blue is now a mark, not a field.** It is used only for: the primary button fill, the lens ring,
the underline on links, the current-item marker in the nav, list markers, and focus rings on dark
grounds. No accent backgrounds larger than a button. `.on-accent` survives only for the button.

**Font.** Replace Archivo with **Schibsted Grotesk** via `next/font/google` (variable, weights
400 to 900, `--font-sans`). One family for everything. Remove the `.display` class and every use
of it.

**Type scale** (rem, weight, line-height, tracking). Nothing outside this list:

| Role | Size | Weight | LH | Tracking | Used for |
|---|---|---|---|---|---|
| name | `clamp(2.75rem, 6vw, 5rem)` | 700 | 1.0 | -0.035em | the h1 only |
| h2 | `clamp(1.75rem, 3vw, 2.5rem)` | 700 | 1.1 | -0.025em | section titles |
| h3 | `1.375rem` | 650 | 1.2 | -0.015em | entry titles (company, project, app) |
| lead | `clamp(1.25rem, 1.8vw, 1.5rem)` | 450 | 1.4 | -0.01em | hero role, first About paragraph |
| body | `1.125rem` | 400 | 1.6 | 0 | all running text, in `ink` (not `ink-dim`) |
| note | `0.9375rem` | 500 | 1.45 | 0 | captions, dates, stack lines, in `ink-faint` |
| figure | `1.75rem` | 700 | 1.1 | -0.02em | the six career figures |

All sentence case. No `text-transform: uppercase` anywhere (the registry's annotation strings are
stored in capitals; do not render annotations at all in v5). Tabular figures are **off** on body
text: in Schibsted Grotesk the feature also widens full stops and commas ("Next .js"). Body measure
capped at `65ch`. `text-wrap: balance` on headings, `pretty` on paragraphs.

**Layout.** One container: `max-w-[76rem]`, gutters 20px / 40px. Sections are separated by
whitespace (`py-20 md:py-28`) and a single 1px `line-bright` rule above each section title, not by
coloured bands. The only non-white band is the footer + contact, on `band`. Corner radius: 10px on
pictures, 8px on buttons, 0 elsewhere. No shadows.

**Section header** (`components/ui/Section.tsx`): a 1px rule, then a two-column row on `md+`:
the h2 on the left in a fixed `16rem` column, the section body on the right. Below `md` the h2
sits above the body. No number, no annotation. Keep the `id`, `scroll-mt` and the `tone` prop
signature only if still needed; `tone` may be removed.

## 4. The lens (signature interaction)

`components/motion/Lens.tsx`, a client component:

```tsx
<Lens
  src="/portrait-hero.webp"         // the picture
  under="/print/portrait-hero.webp" // its print twin, same pixel size
  alt="…" width={597} height={746}
  size={220}                         // lens diameter in px, default 220; 150 for phone screens
  priority                           // eager + fetchPriority high (hero only)
  className="…" imgClassName="…"     // imgClassName carries object-fit / object-position
/>
```

Behaviour:

- Renders the picture as a normal `<img>` (server HTML, real `alt`, width/height set). The print
  twin is a second, `aria-hidden`, absolutely positioned `<img>` with the **same box and the same
  object-fit / object-position**, so the two register exactly. It is clipped by
  `clip-path: circle(var(--r) at var(--x) var(--y))`.
- On `pointerenter` with a fine pointer the radius springs from 0 to `size/2`; the centre follows
  the pointer through a spring (`stiffness 260, damping 28, mass 0.6`) so the lens trails slightly
  and settles; on `pointerleave` the radius springs back to 0. Drive `--x`, `--y`, `--r` from
  framer-motion motion values with `useMotionTemplate` or by setting CSS variables in a
  `useMotionValueEvent` handler; never set React state per pointer move.
- A 2px accent ring is drawn at the lens edge (a separate absolutely positioned element moved with
  the same motion values, `pointer-events: none`).
- Touch and coarse pointers: `pointerdown` + drag moves the lens under the finger
  (`touch-action: pan-y` on the wrapper so vertical scrolling still works); it closes on release.
- The print twin is `loading="lazy"` and is not requested until the picture is near the viewport,
  except in the hero where it is preloaded.
- `prefers-reduced-motion`: no spring; the lens appears at the pointer immediately and follows it
  1:1. It is still available, because it is user-initiated.
- The first time the hero portrait is on screen, the lens runs one **hint pass**: it opens at the
  lower left, travels along a shallow arc to the face over 1.6s, holds 0.4s and closes. Once per
  page load, skipped under reduced motion and cancelled the moment the pointer enters.
- The wrapper has `cursor: none` while the lens is open on a fine pointer (the ring is the cursor).

**What a twin is (third version).** No orange anywhere: the owner rejected first a three-colour
threshold print ("hover effect isnt looking good") and then an orange thermal rendering ("i still
dont like the orange color ... like line w code sthg good get rid of orange"). The accent is now a
cobalt blue (`#2f5cff`, taken from the suit in the portrait) and the twins are:

- **The portrait, built out of code.** The photo redrawn as this site's own source text (Menlo,
  9px at twice the photo's pixel size), each character coloured by the photo's brightness on a
  near-black ground: dark blue-grey through cobalt to white, bold above mid-tone.
- **Only the portrait has a twin.** The owner asked to "just keep that hover effect on my pic rest
  get rid of it", so project captures, app screens and the filmstrip are plain pictures. `Lens`
  renders a plain image when `under` is absent; do not add twins back to them.

`Lens` registers a twin by box and object-fit, not by pixel size. The generator is
`scripts/make-lens-twins.py` (Python with Pillow; run it with the repo path as its argument). Twins live
in `public/under/` (renamed from `public/print/` so cached copies of the old ones are not reused).

Print twins already exist in `public/under/` with the same basenames as their sources:
`portrait-hero`, `devdiagrams`, `screenshot`, `wingline-screen`, `mafia-night-screen`,
`liftspark-screen`, `spark-studio-screen` (all `.webp`). Add an optional `print` field next to each
image in `lib/content.ts` (`hero.portrait.print`, `Project.image.print`, `App.screen.print`) and
fill it in; components pass it to `Lens` and fall back to a plain `<img>` when it is absent.

Use `Lens` on: the hero portrait, both featured project captures, the four app screens, and the
tall phone image on `/work/wingline/` (via its `App`/case-study image if a twin exists).

## 5. Page (`app/page.tsx`)

`Nav` → Hero → About → Experience → Case studies → Projects → Open source → Credentials →
Kind words → Apps → Contact → Footer. Same eight registry sections, same order, same copy. Remove
`StatusStrip` as a separate band (its facts move into the hero, below) and delete `Ticker`,
`CountUp`, `Words` and the `.hero-*`, `.bill-row`, `.finale`, `.ticker*`, `.words*`, `.curtain`,
`.lift` styles. Remove the sticky hero and the `z-10` wrapper around the rest of the page.

### Nav (`components/layout/Nav.tsx`)

Always visible. A 64px bar, `void` background, 1px `line` rule beneath once scrolled past 8px.
Left: the name (h3 weight, links to `#top`). Centre/right on `md+`: the five nav links in `note`
size at weight 550, `ink-dim`, the current one in `ink` with a 2px accent underline; then the résumé
link as a small outline button. Keep the existing scroll-spy logic, the phone menu's focus trap,
scroll lock, `inert` handling and the always-mounted pattern exactly; restyle the phone menu as a
`void` sheet with the links at h2 size in sentence case. Drop the scroll-progress line.

### Hero (`components/sections/Hero.tsx`)

`min-h` is content-driven, with `pt-32 pb-20` (`md`). Two columns on `lg+`, 7fr / 5fr, top
aligned, 64px gap; stacked below `lg` with the portrait second.

- Left column: the status line as a `note` with an 8px static `live` dot; the h1 (first and last
  name on one line where it fits, `text-wrap: balance`); the role sentence at `lead` size in `ink`;
  the tagline at `body` size in `ink-dim`, max `52ch`; the two actions (*See my agent work* solid
  accent, *Résumé* outline); then the status facts from `status` as a compact two-column definition
  list in `note` size under a 1px rule (keys in `ink-faint` as written in the registry but rendered
  in sentence case via CSS `text-transform: lowercase` + `::first-letter` uppercase, values in
  `ink`). Skip the `STATUS` row; the status line above already says it.
- Right column: the portrait through `Lens` (`priority`, size 220), aspect 4:5, radius 10px, with
  a one-line caption beneath in `note`: the three `hero.proof` items joined with " · ".

### Sections

Each uses the two-column `Section` (§3). Inside the body column:

- **About** — first paragraph at `lead`, the rest at `body`, measure 65ch. The mission as a plain
  paragraph introduced by a bold run-in "Mission." (no box). The six figures as a 3 × 2 grid
  (2 × 3 on phones) of `figure` + `note` label, separated by 1px rules, no animation. The skill
  groups as a definition list: group name (sentence case via the same CSS as above) in `note`
  weight 650, skills as one comma-separated line at `body` size in `ink-dim`.
- **Experience** — one entry per job, 1px rule between. Row 1: company (h3, linked when it has a
  URL) and, right-aligned, the period in `note`. Row 2: title and location in `note`. Then the
  bullets: the current role's are open; the others sit behind the existing accessible
  show/hide control (keep `inert`, `aria-expanded`, the grid-rows transition). Bullets at `body`
  size, `list-disc`, accent markers, measure 65ch.
- **Case studies** — stays between Experience and Projects, as a `Section`-styled block titled
  "How the agent work was built" (keep the `aria-labelledby` id). Three columns of: org and period
  in `note`, title at h3, description at `body` in `ink-dim`, and the "Read the … case study" link.
  White ground, 1px rule above each column. Hover: the title takes the accent underline; no
  background inversion.
- **Projects** — the two featured projects each get a full-width row: the capture through `Lens`
  (aspect 16:9, radius 10px, 1px `line-bright` border) at 7/12, the write-up at 5/12 (h3,
  description at `body`, stack line in `note`, *Source* / *Live* links), alternating sides. The
  remaining four as a two-column list of h3 + description + stack + links, 1px rule above each.
- **Open source** — three entries, same pattern as the remaining projects but single column:
  h3 link, organisation in `note`, description at `body`, stack in `note`. No numbers.
- **Credentials** — the existing two-column ruled list, at `body` size with issuer in `note`.
- **Kind words** — white ground. Two columns of quotes at `body` size in `ink`, each with a 1px
  rule above and the author (weight 650) and role in `note` below. No quote glyphs.
- **Apps** — one product per row (a 2 × 2 grid left too little room for text beside the screen);
  each row is the phone screen through `Lens` (width 11rem, aspect 9:16, radius 22px, 1px `line-bright`
  border, size 150) beside the text: icon 40px + name (h3), kind in `note`, the status word
  (keep the `CHIP` wording and colours, rendered as plain coloured text at weight 650, no box)
  with the status detail in `note`, description at `body`, the highlights as a short `list-disc`,
  platforms and credit in `note`, links as buttons. The concept gets one ruled row below, as now.
- **Contact** — on `band`: the headline at h2 size, the blurb at `body`, the email address as a
  `lead`-size link, then the three buttons. No oversized type.
- **Footer** — continues `band`: one row of copyright, repo credit and profile links, one row of
  case studies / privacy / llms.txt. Nothing else.

### Subpages

`/work`, `/work/[slug]`, `/privacy-policy` and the 404 adopt the same scale: h1 at `name` size on
`/work` and 404, `h2` size for case-study titles and section headings, `body` text, the same
container. The 404 becomes a white page with "404" at `name` size, the sentence and the button.
`SubpageHeader` matches the new `Nav` bar. Remove the legacy `.glass-*` and `.span-label` classes
and every use of them.

## 6. Motion (everything other than the lens)

Quiet and short. House ease `cubic-bezier(0.16, 1, 0.3, 1)`.

- Hero on load: the left column's children rise 12px and fade in over 500ms with a 60ms stagger;
  the portrait fades in over 600ms. CSS only, so it runs before hydration.
- On scroll, where `animation-timeline: view()` is supported: each section's rule draws in from the
  left, and each `.rule-row` / entry rises 16px and fades in across the first 180px of its entry.
  Finished state where unsupported.
- Buttons: background and colour transition 150ms; `:active` translateY(1px).
- Links: the accent underline thickens 2px → 3px on hover.
- Nothing follows the pointer except the lens. No parallax, no pinning, no counters, no ticker.
- `prefers-reduced-motion`: all of the above off.

## 7. Accessibility and performance floor

- One h1. Sections h2, entries h3. Focus ring: 2px `ink` (accent on `band`), offset 3px. Touch
  targets ≥ 44px. Text contrast ≥ 4.5:1 in both themes.
- The lens is an enhancement: every picture has real alt text, and no information exists only in a
  print twin.
- Images: width/height set, lazy below the fold, WebP. External links
  `target="_blank" rel="noopener noreferrer"`.
- No layout shift from fonts or pictures. No WebGL, no video, no new libraries.

## 8. Copy rules (unchanged)

- No em dashes, and no spaced en dashes or hyphens used as dashes, anywhere a visitor or crawler
  reads. Date ranges read "May 2025 to present".
- Goldi's scale is "100K+ users" everywhere. App status copy stays literal.

## 9. SEO and case studies (unchanged)

Titles, descriptions, canonicals, JSON-LD (`components/seo/JsonLd.tsx`), `shareImages`, the
case-study data in `lib/caseStudies.ts` and the route structure are not to change. Internal links
use `next/link`. Text and links are always in the server HTML and never start hidden by script.

## 11. v5.1 enrichment (wins wherever it conflicts with §3 to §6)

The owner's verdict on v5 as first shipped: "this one is too simple". v4 was too loud and v5 too
plain, so v5.1 keeps everything that made v5 readable (the type scale in §3, sentence case, body
measure, accent as a mark, the lens) and adds richness in three ways only: **bigger and more
pictures, real interactive components, and print-sheet detail**. It must not bring back all-caps
type, text larger than the name, numbered section headers, tickers or counters.

### 11.1 Sheet furniture (small crafted detail)

- `components/ui/Frame.tsx`: wraps a `Lens` (or any picture). Draws four L-shaped crop marks
  (10px arms, 1px `ink-faint`) just outside the picture's corners, and an optional caption row
  beneath in `note` size: a frame number in tabular figures on the left (`01`, `02` … in the order
  frames appear on the page; small, never larger than `note`) and a label on the right. Use it
  for every `Lens` on the site.
- A faint dot grid (`radial-gradient` dots, 1px, `line` colour, 24px pitch) as the background of
  the hero only, fading out toward the bottom with a mask.
- `.link-sweep` underline now draws in from the left on hover (background-size transition, 220ms)
  instead of thickening.

### 11.2 Hero

- `lg+`: fills the first screen (`min-h-[100svh]`, content vertically centred, nav overlaps).
  Columns 6fr / 6fr. Name size becomes `clamp(3rem, 7vw, 6rem)`; this is the largest text on the
  site and the only place it is used.
- Under the name, a hand-drawn accent underline: one inline SVG path (a loose two-pass scribble,
  `stroke-width` 5, round caps, `accent`), spanning the name's width, drawn on load with
  `stroke-dashoffset` over 700ms after the name appears. `aria-hidden`.
- The portrait becomes a **stack of two prints**: the print twin as its own full frame behind
  (rotated -4°, shifted 28px left and 18px down, 1px `line-bright` border, 8px `void` mat), and
  the photograph in front (rotated 1.5°, same mat and border) carrying the `Lens`. Hovering the
  stack springs the back print a further 22px out and to -7°; leaving returns it. Max height
  `76svh`, aspect 4:5. Below `lg` the rotations halve and the back print shifts only 12px.
- The status facts stay, as in v5.

### 11.3 Filmstrip (new, between Hero and About)

`components/sections/Filmstrip.tsx`: one horizontal row of every picture that has a print twin
except the portrait (two captures, four app screens), each in a `Frame` with its `Lens`, all at
the same height (`clamp(15rem, 34vh, 22rem)`), captures at 16:9 and screens at 9:16, 28px gaps.

- `lg+` and fine pointer: the row is wider than the page and translates horizontally as the
  section passes through the viewport (framer-motion `useScroll` with the section as target,
  `useTransform` from 0 to `-(rowWidth - containerWidth)`, through a spring). No pinning.
- Otherwise: a native horizontally scrollable row with `scroll-snap-type: x mandatory`, hidden
  scrollbar, and 20px side padding.
- Each frame's caption is the project or app name and links to its entry (`#projects` or
  `#apps`). The section has a visually hidden h2 "Selected work, in pictures".
- Reduced motion: the native scrollable row.

### 11.4 Experience becomes a two-pane browser (`lg+`)

- Left pane (18rem): the companies as a vertical ARIA tablist (company in `h3` weight at `body`
  size, period beneath in `note`). The selected tab has a 2px accent bar on its left edge
  (drawn with a full-height pseudo-element inside a square-cornered row) and `ink` text; others
  are `ink-dim`. Arrow keys move selection (roving tabindex, `aria-selected`,
  `aria-controls`). Hover does not select; click and keyboard do.
- Right pane: the selected job's title and location in `note`, then its bullets at `body` size.
  Switching cross-fades (150ms out, 220ms in, 8px rise). All panels are in the server HTML;
  unselected ones are `hidden`.
- Below `lg`: the v5 accordion, unchanged.

### 11.5 Projects

Each featured project is a full-width block in the body column: the capture in a `Frame` at the
full column width (16:9), then beneath it a two-column row (`md+`) of title + stack on the left
and description + links on the right. 96px between the two. The other four stay a two-column
ruled list.

### 11.6 Apps on the night band

- The Apps section takes `tone="band"` (dark in both themes) so the phones read as lit objects.
- A row of the four product screens, bottom-aligned, each in a `Frame` with its `Lens`, each a
  button in an ARIA tablist. The selected one is 15rem wide with a 2px accent outline offset 6px;
  the others are 11rem wide at 70% opacity. Selecting animates width and opacity with a spring.
  The first app is selected initially.
- Beneath the row, the selected app's panel: icon, name (h2 size), kind, status word and detail,
  description, highlights, platforms, credit and links, in two columns on `lg+`. Cross-fade as in
  §11.4. All panels are in the server HTML.
- Below `md`: the row becomes a horizontal snap scroller of equal 11rem screens; tapping selects.
- The concept row stays beneath, restyled for the band.

### 11.7 Kind words

The first testimonial is a pull quote at `lead` size spanning the body column, with a 3px accent
rule above it. The remaining three sit beneath in a three-column ruled row at `body` size
(one column below `lg`).

### 11.8 Rhythm

- Case studies sit on `raised` (the pale grey), full width, as the one tinted paper band.
- Apps and Contact are on `band`. Everything else stays `void`.

### 11.9 Motion additions

- Every `Frame` enters with a scroll-scrubbed unveil where `animation-timeline: view()` is
  supported: `clip-path: inset(0 0 100% 0)` to `inset(0)` and the picture scaling 1.08 to 1 across
  the first 320px of entry. Finished state elsewhere.
- Section h2s slide in 24px from the left with the same scrub over 200px.
- Nothing else is added. Reduced motion removes all of it, the hero scribble included (it is
  simply drawn).

### 11.10 Done means, additionally

- The §10 checks still pass (the grep included), and no text exceeds the hero name's size.
- Experience tabs and Apps tabs are fully keyboard operable and announce selection.
- The filmstrip never causes horizontal page overflow at 1440, 1024, 768 or 390 wide.
- Both themes still pass contrast, including text on `band` and on `raised`.

## 10. Done means

- `npx tsc --noEmit`, `npm run lint` and `npm run build` pass.
- `grep -rn "uppercase\|\.display\|font-stretch\|Archivo" app components` returns nothing.
- No text on any page is larger than the hero name; no element uses a accent background larger than
  a button.
- The lens works on the hero portrait, both featured captures and all four app screens: the print
  registers exactly with the picture, the ring follows with a slight trail, and it closes on leave.
- Both themes, 1440 × 900 and 390 × 844, have no horizontal overflow.
