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
- **Framework**: Astro 7 (static output, `build.format: "file"` so pages are `about.html`, served at `/about`)
- **Language**: TypeScript (strict, via `astro/tsconfigs/strict`)
- **Styling**: TailwindCSS 3.3 through PostCSS (`postcss.config.mjs`, `tailwind.config.mjs`), dark mode via the `dark` class
- **Font**: Archivo variable font from Fontsource (`@fontsource-variable/archivo`)
- **Images**: `astro:assets` `<Image>` (the portrait lives in `src/assets/`)

### Project Structure

```
/src
  /assets        - Images processed by astro:assets
  /components    - Astro components (Navigation, Footer, Section, SectionLink, ProjectCard, Recommendation, icons/)
  /data          - Static data (projects, recommendations)
  /layouts       - Base.astro: html/head, SEO meta tags, header, nav and footer
  /pages         - index, about, projects, 404
  /styles        - Global CSS (Tailwind layers and custom classes)
  /types         - TypeScript type definitions
/public          - Files copied as-is (favicon.ico)
```

### Key Patterns

- **Layout and SEO**: every page renders inside `src/layouts/Base.astro`, passing `title` and an optional `description`. Base sets the Open Graph and description tags.
- **Theme**: the site is dark only; `<html class="dark">` is set in Base. There is no theme toggle.
- **Navigation**: the active link comes from `Astro.url.pathname`.
- **Client JavaScript**: none, except the small inline script in `Recommendation.astro` that toggles "Read more / Read less". Prefer plain Astro markup; add a framework island only if something truly needs it.
- **Path alias**: `@/*` maps to the repository root (e.g. `@/src/components/Footer.astro`).

### Data

- Projects: `src/data/projects.ts` (sorted active first on the projects page)
- Recommendations: `src/data/recommendations.ts`

## Important Notes

- Astro requires Node 22.23.4 or newer; `.nvmrc` is set to `22`.
- Cloudflare Pages must build with `npm run build` and serve `dist`.
- No test suite is currently configured.
