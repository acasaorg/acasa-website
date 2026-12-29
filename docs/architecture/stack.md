# Stack

Status: Shipped · Risk: Green · Code: package.json, bun.lock, mise.toml, Makefile

What `acasa-website` is built with, how dependencies and local tools are pinned, and how checks run on the developer's own machine.

## Rules

1. **Latest stable version of everything.** Exceptions are documented in [held-back.md](../held-back.md).
2. **Exact pins in lockfiles.** `bun.lock` locks JavaScript packages and `mise.lock` locks CLI tools across platforms.
3. **Zero GitHub Actions.** Every check runs locally via `make check` and `../.github/tools/checks.sh`.
4. **Zero known vulnerabilities.** `osv-scanner` scans `bun.lock` on every check run; vulnerable transitive packages are patched via `overrides` in `package.json` until upstream catches up.

## How it works

### Web stack

| Need | Choice | Notes |
| --- | --- | --- |
| Framework | Astro 7 (`astro@^7.5`) | Static HTML by default, Vite 8 / Rolldown bundler, Rust `.astro` and Markdown/MDX compiler |
| User manual | Starlight (`@astrojs/starlight@^0.43`) | 3-column docs, sidebar autogeneration, accessibility, and built-in Pagefind search |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite` + `@astrojs/starlight-tailwind`) | CSS-first `@theme` tokens synchronized with Starlight `--sl-*` variables |
| Interactive UI | React 19 (`@astrojs/react`) | Configured for opt-in interactive islands when needed, leaving prose and timeline pages at 0 KB React JS |
| Feeds & sitemap | `@astrojs/rss`, Starlight built-in `@astrojs/sitemap` | Static XML feeds for `/blog/rss.xml` and `/releases/rss.xml` plus `sitemap-index.xml` |
| Typography | `@fontsource-variable/google-sans`, `@fontsource/google-sans-code` | SIL OFL-1.1 fonts bundled as local `.woff2` files into `dist/_astro/` |
| Type checking | `@astrojs/check` + `typescript@^6` | TypeScript 6 is temporarily held back; see [held-back.md](../held-back.md) |
| Package manager & runtime | Bun (`bun = "1.5.0"` in `mise.toml`) | Human-readable `bun.lock`, fast installs, blocks third-party postinstall scripts by default |

### Local checks and tooling (`mise.toml` & `Makefile`)

- `mise install` installs pinned versions of `bun`, `lychee`, `betterleaks`, `osv-scanner`, and `shellcheck`.
- `make check` runs `bun run check`, `OFFLINE_BUILD=1 bun run build`, `lychee` on Markdown sources and built HTML in `dist/`, and `betterleaks git --redact .`.
- `../.github/tools/checks.sh` additionally validates that every doc is listed in `docs/README.md`, every `docs/architecture/*.md` has a valid `Status:` header, and `osv-scanner` finds zero vulnerabilities.

## When it fails

- **Vulnerable transitive dependency:** `osv-scanner` fails `checks.sh`. Add a targeted version bump in `package.json` `overrides`, re-run `bun install`, and verify `osv-scanner` reports zero issues.
- **TypeScript / Astro schema mismatch:** `bun run check` reports exact file and line diagnostics before any build output is written.

## Why this way

Astro 7 + Starlight + Bun delivers zero-JS static reading pages, full React island support when interactivity is needed, built-in build-time image optimization and Pagefind search, and one pinned `bun` binary in `mise.toml`. Next.js static export (`output: 'export'`), Hugo, VitePress, and Docusaurus were evaluated and rejected; see [2026-12-29-website-stack-and-docs.md](../design/2026-12-29-website-stack-and-docs.md).

## Tests

- `mise install --locked` verifies tool checksums.
- `bun install --frozen-lockfile` verifies lockfile integrity.
- `make check` and `../.github/tools/checks.sh` run the full local validation suite.

## Not yet

- Upgrade to TypeScript 7 once Astro's stable type-checker supports it.
- Automated Playwright visual and accessibility checks once the site grows beyond the initial scaffold.
