# Common Ground Literacy

Astro static website for [Common Ground Literacy](https://commongroundliteracy.com/) — a structured, compassion-first English-language literacy program teaching ages 2 through adult, founded in Hong Kong (2012).

> **Practice Good Language.**

## Stack

- [Astro 5](https://astro.build) — static SSG
- TypeScript (strict)
- Content Collections + MDX
- Hand-rolled CSS using the canonical CGL design tokens (no Tailwind)

## Quick start

```bash
npm install
npm run dev      # http://localhost:4321
```

```bash
npm run build    # outputs to ./dist
npm run preview  # serve dist locally
npm run verify   # asset path guard against ./dist
```

## Project layout

```
src/
├── styles/        # cgl-base.css + cgl-tokens.css (verbatim from design pack)
├── content/       # markdown content collections (pages, programs, blog)
├── data/          # cross-cutting structured data (badges, stages, testimonials, …)
├── layouts/       # Base, Editorial, BlogPost
├── components/
│   ├── layout/    # Head, Header, Footer, SkipLink
│   ├── cgl/       # design-system component wrappers (Button, Streetsign, Badge, …)
│   └── sections/  # composite page sections
└── pages/         # 8 routes + 404
public/
├── assets/        # design pack assets (logos, badges/, stages/, photos, pattern)
├── images/        # editorial images referenced from markdown
└── resources/     # PDFs (assessment rubric + sample reports)
```

## Design system

The canonical source of truth is the **CGL Design System v2** handoff bundle. Two CSS files are mirrored verbatim into `src/styles/`:

- `cgl-base.css` — base tokens (colors, fonts, spacing, radii, shadows) + `.cgl-typography`
- `cgl-tokens.css` — extended tokens (badge family, stage family, marketing scale) + component classes

**One surgical patch** to the second file: `--cgl-pattern-letters` URL was rewritten from relative `assets/...` to root-absolute `/assets/...` so it survives Vite's CSS hashing into `/_astro/`.

Component conventions live in the design pack's `SKILL.md` (consult before adding styles): never bold Playfair Display, never redeclare brand colors, never introduce a 4th color, body-size brand-color text uses the `*-text` deeps for AA contrast.

## Content

Markdown is mirrored from [`venetanji/cgl-crawl`](https://github.com/venetanji/cgl-crawl). To re-pull, copy from `cgl-crawl/content/` into `src/content/{pages,programs,blog}/` and rewrite image paths `images/...` → `/images/...`.

## Deployment

Cloudflare Pages auto-deploys `main` to `cgl-8z9.pages.dev`. Feature branches get preview URLs.

## Known gaps

- The `/book` form has no backend — `action="mailto:..."` for v1.
- DDMHW blog posts split from one source file may need editorial pass per post.
- Web fonts load via Google Fonts `@import`; self-hosting is a future perf win.
