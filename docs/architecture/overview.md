# Overview

Status: Shipped · Risk: Green · Code: astro.config.mjs, src/pages, src/content

How the acasa website (`https://orga.casa`) is structured so the landing page, user manual, release notes, blog, roadmap, and installer link live cleanly in one static build.

## Rules

- Pure static output (`output: 'static'` into `dist/`). No server-side runtime is required to serve pages.
- Describe only what a released version of acasa does. No invented screenshots, numbers, quotes, or promises.
- Write user-facing pages for people who do not run servers: say what to do first, then why.
- Developer documentation stays in the code repositories (`acasaorg/acasa`, `acasaorg/.github`); link to it instead of duplicating it.
- Zero tracking and zero third-party scripts or external font/icon CDNs.

## How it works

Standard Astro pages in `src/pages/` coexist with Starlight documentation mounted under `/docs/`:

| Route | Source | Purpose |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Custom landing page with zero Starlight chrome |
| `/docs/...` | `src/content/docs/docs/` | Starlight 3-column user manual with offline Pagefind search |
| `/releases/` | `src/pages/releases/` | Release timeline, per-release detail pages, and `/releases/rss.xml` synced at build time from `acasaorg/acasa` |
| `/blog/` | `src/pages/blog/` | Editorial announcements, post pages, and `/blog/rss.xml` |
| `/roadmap/` | `src/pages/roadmap.astro` | Immich-style single-column vertical timeline (`Soon™` upcoming goals and dated milestones) |
| `/install.sh` | `public/_redirects` | Redirect to the acasa installer script (see [hosting-and-installer.md](hosting-and-installer.md)) |
| `/404.html` | `src/pages/404.astro` | Custom branded 404 page (`disable404Route: true` in Starlight avoids route collisions) |

All routes share one top navigation bar (`src/components/site/Header.astro`), one footer (`src/components/site/Footer.astro`), and one color/font token set (`src/styles/global.css`).

## When it fails

- **Missing Starlight doc slug or broken internal link:** `bun run check` (`astro check`) and `make check` (`lychee` over both `**/*.md` and `dist/**/*.html`) fail before anything ships.
- **Route collision (for example `/404`):** `astro check` and `astro build` warn or fail immediately.

## Why this way

Keeping `/` and content sections as standard Astro pages while delegating `/docs/` to Starlight avoids squeezing a custom landing page into a docs template and avoids rebuilding sidebar trees, scrollspy TOCs, mobile drawers, and Pagefind indexing by hand. See [2026-12-29-website-stack-and-docs.md](../design/2026-12-29-website-stack-and-docs.md).

## Tests

- `bun run check` verifies Astro templates, TypeScript types, and Content Collection schemas.
- `OFFLINE_BUILD=1 bun run build` builds all static routes, Pagefind search chunks, RSS feeds, and `sitemap-index.xml`.
- `make check` runs `typecheck`, `build`, `lychee` link validation, and `betterleaks` secret scanning.

## Not yet

- Full user manual guides (installing, storage, files, apps, backup, remote access) wait for the matching features to ship in released versions of `acasaorg/acasa`.
- Multi-language (`i18n`) docs content will be added once the English manual is written for the first release.
