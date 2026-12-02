# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring managers and recruiters filling AI agent engineering and forward-deployed engineering roles
(confirmed 2026-12-02). They arrive from a résumé link, LinkedIn or a search, and skim for seconds
before deciding whether to read further, open the résumé or get in touch.

## Product Purpose

Akshay Kalapgar's personal portfolio. It exists to get him interviews for AI agent, platform and
forward-deployed engineering roles. Success: within a few seconds a hiring manager sees his face,
understands that he builds production agent systems, and reaches the proof (experience, open
source, case studies) and then the résumé or contact.

## Positioning

An engineer who ships agent systems that run in production, with the surrounding evals,
observability and infrastructure, and who also builds and ships his own consumer apps. The proof is
specific and checkable: 1,180+ commits to the open-source Metta AI platform, 86 Claude Code skills
across 6 plugins, Goldi at 100K+ users.

## Operating Context

A single long home page plus case-study pages under `/work` and a privacy policy. Visitors mostly
read on a laptop during a hiring pass; phones matter for links opened from LinkedIn or email.

## Capabilities and Constraints

- Next.js 16 App Router as a static export (`output: "export"`), React 19, Tailwind v4 with tokens in
  `app/globals.css`, framer-motion 12, Lenis. Deployed as plain files on Vercel.
- All copy and the section registry live in `lib/content.ts`; components never hardcode content.
- The eight sections and their wording stay as they are through a redesign (confirmed 2026-12-02):
  About, Experience, Projects, Open source, Credentials, Kind words, Apps, Contact.
- App status labels are literal; nothing claims a launch that has not happened.
- `legacy/` holds the v1 site and is excluded from the build.

## Brand Commitments

- The portrait photo stays in the first screen (confirmed 2026-12-02).
- Coral is the accent colour, shared with Wingline (confirmed 2026-12-02).
- Light and dark themes both ship, following the visitor's system setting (confirmed 2026-12-02).
- Voice: plain, first person, specific numbers over adjectives.

## Evidence on Hand

- Portrait: `public/portrait-hero.webp`, `public/portrait-avatar.webp`.
- Project and product captures: `public/devdiagrams.webp`, `public/screenshot.webp`,
  `public/goldi-preview.webp`, `public/Factorbook.webp`, app icons and phone screens in
  `public/apps/`.
- Résumé `public/resume.pdf`; certificate PDFs in `public/`.
- Four named testimonials and all metrics in `lib/content.ts`.
- No customer logos, press or video. Do not invent any.

## Product Principles

1. A hiring manager's seconds come first: the pitch, the face and the proof are reachable without
   effort.
2. Memorable without being flashy: nothing that slows reading or gets in the way (anti-goals
   confirmed 2026-12-02: too flashy, too safe, too heavy).
3. Light to load: no dark, dense or slow pages.
4. Claims are checkable; every number links to or sits beside its source.

## Accessibility & Inclusion

WCAG AA contrast for all text in both themes; motion respects `prefers-reduced-motion`.
