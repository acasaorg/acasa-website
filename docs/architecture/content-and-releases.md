# Content and releases

Status: Shipped · Risk: Green · Code: src/content.config.ts, src/lib/github-releases.ts, src/pages/releases, src/pages/blog, src/pages/roadmap.astro

How documentation, blog posts, roadmap items, and GitHub Releases from `acasaorg/acasa` are validated, rendered, indexed for search, and published as RSS feeds at build time.

## Rules

- Every collection is schema-validated at build time with Zod (`src/content.config.ts`).
- Release notes come from published GitHub Releases in `acasaorg/acasa`, fetched strictly at **build time** — never from the visitor's browser.
- Draft GitHub Releases (`draft: true`) and draft blog posts (`draft: true`) are never published.
- Offline builds (`OFFLINE_BUILD=1 bun run build`) must always succeed without network access.
- Search runs 100% locally in the browser using the build-time Pagefind index in `dist/pagefind/`.

## How it works

### Collections (`src/content.config.ts`)

| Collection | Source | Output |
| --- | --- | --- |
| `docs` | `src/content/docs/` via Starlight `docsLoader()` | `/docs/...` + Pagefind index |
| `blog` | `src/content/blog/**/*.{md,mdx}` via Astro `glob()` | `/blog/`, `/blog/<slug>/`, `/blog/rss.xml` |
| `releases` | `githubReleasesLoader({ owner: 'acasaorg', repo: 'acasa' })` | `/releases/`, `/releases/<tag>/`, `/releases/rss.xml` |
| `roadmap` | `src/content/roadmap/*.json` via Astro `glob()` | `/roadmap/` |

### Build-time GitHub Releases loader (`src/lib/github-releases.ts`)

1. If `OFFLINE_BUILD=1` is set (as in `make check`), the loader logs an info message and yields an empty collection without making network calls.
2. Otherwise, it queries `https://api.github.com/repos/acasaorg/acasa/releases?per_page=50` with an 8-second timeout, automatically sending `GITHUB_TOKEN` or `GH_TOKEN` if present in the environment.
3. Published releases (`!draft`) have their Markdown bodies compiled via Astro's `renderMarkdown()` into static HTML and stored alongside extracted summaries, tags, dates, pre-release flags, and GitHub links.
4. `src/pages/releases/index.astro` and `src/pages/releases/rss.xml.ts` render the timeline and RSS feed; when zero releases exist, `/releases/` renders a factual pre-release state and `/releases/rss.xml` renders a valid empty RSS channel.

### Static search (Pagefind)

Starlight invokes Pagefind automatically after Astro writes static HTML into `dist/`, indexing pages into chunked static files under `dist/pagefind/`.

## When it fails

- **GitHub API unreachable, rate-limited, or repository has no releases yet (404):** `githubReleasesLoader` logs a warning/info message and falls back to an empty `releases` collection so local builds never break.
- **Invalid frontmatter or roadmap JSON:** Zod schema validation fails `bun run check` and `bun run build` with field-level error messages.

## Why this way

Fetching releases at build time keeps the site 100% static with zero third-party client requests, guarantees offline resilience via `OFFLINE_BUILD=1`, and makes `acasaorg/acasa` the single source of truth for release tags and changelogs.

## Tests

- `bun run check` validates all collection schemas and dynamic routes.
- `OFFLINE_BUILD=1 bun run build` tests offline fallback, empty-collection handling for `blog` and `releases`, RSS XML generation, and Pagefind indexing.
- `bun run build` (online) tests the live GitHub API call against `acasaorg/acasa`.

## Not yet

- Rebuild trigger automation (for example from the owner's release script) so a fresh Cloudflare deploy runs automatically whenever a new tag is published in `acasaorg/acasa`.
