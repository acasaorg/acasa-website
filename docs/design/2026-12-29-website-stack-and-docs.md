# Website stack and custom docs

Status: built · 29 December 2026 · Green

The present is in [overview.md](../architecture/overview.md), [stack.md](../architecture/stack.md), and [design-system.md](../architecture/design-system.md).

## Problem

`acasa-website` needs to serve five distinct areas at `https://orga.casa`: a consumer-facing landing page, a searchable user manual for people who do not run servers, release notes synced from `acasaorg/acasa`, a blog, and an Immich-style roadmap — all as a static site with zero tracking, zero third-party scripts, self-hosted Google Sans typography, and a custom Tailscale-inspired docs look.

## Options considered

1. **Astro 7 + customized Starlight + Tailwind CSS v4 + React islands + Bun**
   - Standard Astro routes handle `/`, `/releases/`, `/blog/`, and `/roadmap/` with total design freedom; Starlight handles `/docs/` with built-in offline Pagefind search and 3-column docs navigation.
   - Thin component overrides (`Header`, `Footer`, `PageTitle`) plus shared CSS tokens remove the default Starlight appearance while preserving upgrades.
   - React islands (`@astrojs/react`) allow rich interactive widgets (such as roadmap filters or future demos) without shipping a JS runtime to plain reading pages.
   - `Google Sans` (`@fontsource-variable/google-sans`) and `Google Sans Code` (`@fontsource/google-sans-code`) are SIL OFL-1.1 and bundle directly as local `.woff2` files.
   - Bun replaces both Node and pnpm with one pinned binary in `mise.toml`, with native `bun.lock` support in `osv-scanner` and Renovate.
2. **Next.js static export (`output: 'export'`) + Turbopack + Fumadocs**
   - Unified React codebase and SPA navigation, but static export disables `next/image` optimization, middleware, headers, and redirects, requires manual static search wiring, and ships React hydration overhead on every text page.
3. **Hugo + Pagefind**
   - Zero npm dependencies and single binary in `mise.toml`, but Go templates add friction for building a polished consumer landing page and interactive components like the roadmap filter board.
4. **VitePress / Docusaurus**
   - Docs-first frameworks where bespoke marketing landing pages feel bolted on; Docusaurus also carries a heavier React/Webpack dependency tree.

## Decision

Choose **Option 1: Astro 7 + customized Starlight + Tailwind CSS v4 + React islands + self-hosted Google Sans + Bun**.

- Keeps the landing page and docs unified under one Immich-inspired centered header (with `GitHub ↗` linking to `https://github.com/acasaorg`), Tailscale neutral light-grey/dark-grey surfaces, and a restrained `#f8b5cb` light pink accent matching `acasa/design/tokens.json`.
- Keeps the landing page focused on a single hero section and uses a pure static Immich-style vertical timeline for `/roadmap/` (zero client-side JS needed).
- Keeps every page free of third-party requests and fast to build and audit locally.
- Holds `typescript` at `^6` (documented in [held-back.md](../held-back.md)) until `@astrojs/check` supports TypeScript 7.
