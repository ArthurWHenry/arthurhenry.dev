# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio website for Arthur Henry (arthurhenry.dev), built with Astro, TypeScript, and TailwindCSS. It is a fully static site deployed on Cloudflare Pages. The site showcases projects, provides information about Arthur, and displays recommendations from colleagues.

## Development Commands

- `npm run dev` - Start the dev server (http://localhost:4321)
- `npm run build` - Build the static site into `dist/`
- `npm run preview` - Serve the built `dist/` locally
- `npm run check` - Type-check `.astro` and `.ts` files with `astro check`

## Architecture

### Tech Stack
- **Framework**: Astro 7 (static output, `build.format: "file"` so pages are `projects.html`, served at `/projects`)
- **Language**: TypeScript (strict, via `astro/tsconfigs/strict`)
- **Styling**: TailwindCSS 3.3 through PostCSS (`postcss.config.mjs`, `tailwind.config.mjs`). Colors are named tokens (`page`, `surface`, `ink`, `muted`, `line`, `accent`, `accent-soft`) backed by CSS variables in `src/styles/globals.css`
- **Fonts**: Fraunces (serif, headings, `font-serif`) and Inter (sans, body, `font-sans`), both variable fonts from Fontsource
- **Images**: `astro:assets` `<Image>` (the portrait lives in `src/assets/`)

### Project Structure

```
/src
  /assets        - Images processed by astro:assets
  /components    - Astro components (Navigation, Footer, Section, SectionLink, ExperienceItem, ProjectCard, Recommendation, icons/)
  /data          - Static data (projects, recommendations)
  /layouts       - Base.astro: html/head, SEO meta tags, header, nav and footer
  /pages         - index (one long page: hero, about, experience, projects, recommendations, contact), projects, 404
  /styles        - Global CSS (Tailwind layers and custom classes)
  /types         - TypeScript type definitions
/public          - Files copied as-is (favicon.ico)
```

### Key Patterns

- **Layout and SEO**: every page renders inside `src/layouts/Base.astro`, passing `title` and an optional `description`. Base sets the Open Graph and description tags.
- **Design language**: Squarespace-like and editorial. Wide container (`.container-site`, `max-w-site`), full-width sections that alternate `page` and `surface` bands, large light-weight serif headings, small uppercase `.eyebrow` labels, square corners and generous vertical spacing. Reuse the component classes in `globals.css` (`.display`, `.section-title`, `.button-primary`, `.button-secondary`, `.arrow-link`, `.text-link`, `.tech-list`, `.bullet-list`) and the `Section` component (`tone`, `split`) before adding new styles.
- **Theme**: monochrome (off-white, gray and near-black; the accent is the ink color). Light by default; the dark palette inverts it and follows the visitor's `prefers-color-scheme`. There is no theme toggle. Use the color tokens, not raw Tailwind colors or `dark:` variants.
- **Pages**: the home page holds every section, and the nav links to its anchors (`/#about`, `/#experience`, `/#projects`, `/#contact`). `/projects` lists every project. `/about` redirects to `/#about` (`redirects` in `astro.config.mjs`).
- **Navigation**: the active link comes from `Astro.url.pathname`.
- **Client JavaScript**: none, except the small inline script in `Recommendation.astro` that toggles "Read more / Read less". Prefer plain Astro markup; add a framework island only if something truly needs it.
- **Path alias**: `@/*` maps to the repository root (e.g. `@/src/components/Footer.astro`).

### Data

- Experience and skills: `src/data/experience.ts` (shown on the home page; keep employer details general and public)
- Projects: `src/data/projects.ts` (active ones are featured on the home page; `earlier: true` moves a project to the compact Earlier list)
- Recommendations: `src/data/recommendations.ts`

## Important Notes

- Astro requires Node 22.23.4 or newer; `.nvmrc` is set to `22`.
- Cloudflare Pages must build with `npm run build` and serve `dist`.
- No test suite is currently configured.
