---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Home page (`/`)

Scope: the portfolio home page and the shared chrome (nav, footer, section header) the `/work` pages inherit. Visitor mode: Persuade.

Audience and job: a hiring manager for AI agent or forward-deployed roles, skimming for seconds. Action: open "See my agent work" or the résumé. Proof: the six metrics, the Softmax and Climb Together roles, three case studies, four named testimonials. Constraints: copy from `lib/content.ts` unchanged, portrait in the first screen, coral accent, light and dark themes, nothing flashy, safe or heavy.

Chosen direction: The Talk Bill. Memorable moment: the name at poster scale on a flat coral field beside the full-height portrait, with the page's running order printed along the foot.

## Direction contract

THESIS: Akshay is billed like a headline speaker. The page is a lecture bill, not a developer dashboard: it refuses the dark terminal portfolio and the soft glass hero with floating cards.

OWN-WORLD: flat poster ink. One coral field (#f2583e) that owns whole regions, ink (#16100e) and a cool white (#f3f4f2); no gradients, no blur, no shadows, square corners with a 2px radius at most. Archivo throughout: condensed 900 caps for display, normal width for text, tabular figures in every listing. Structure comes from full-width bands and hairline-ruled rows, never cards.

STORY: the visitor sees who he is and what he does in one glance, reads the running order as proof there is substance below, then follows "See my agent work" to the experience band or takes the résumé.

FIRST VIEWPORT: coral field over the left 60% holding the status line, the name in condensed caps about 13vw tall across two lines, the role sentence and the two actions (solid ink "See my agent work", outlined "Résumé") at its foot. The portrait fills the right 40% at full field height with one proof tag in its corner. An ink band along the bottom prints the eight sections as a numbered running order in four columns; each row is a link.

FORM: lecture poster and speaker bill, position 5 on the ordered list; seed:d725ceb15b8ba05b. Signature interaction: a running-order row, on hover or focus, inverts to coral with ink text as one hard cut. Motion grammar: hard cuts and short straight wipes (clip-path, 180 to 320ms, ease-out); the hero name wipes up once on load; nothing floats, tilts or follows the pointer.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
