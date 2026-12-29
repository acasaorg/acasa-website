# Docs

For people and agents who change the website. The user manual for people who *use* acasa lives in `src/content/docs/`. Decisions about the acasa server itself stay in the [docs of the acasa repository](https://github.com/acasaorg/acasa/blob/main/docs/README.md).

## How these docs work

| Place | What it holds |
| --- | --- |
| `architecture/` | **The truth about the present.** How each part of the website works now, one file per area. Rewritten when behaviour changes. It never tells the history |
| `design/` | **Thinking before building.** Dated notes such as `2026-12-29-website-stack-and-docs.md`. A note states the problem, the options and the decision. When it ships, its result moves into `architecture/`, and the note says where. Afterwards it is not edited |

- Every file under `docs/` is listed below with one line about it. `../.github/tools/checks.sh` enforces this.
- Every file under `docs/architecture/` starts with a `Status:` line (`Planned`, `Partial` or `Shipped`) on line 2 or 3.
- Keep each file concise and under about 1,500 words.

## Architecture

| Doc | What it covers |
| --- | --- |
| [Overview](architecture/overview.md) | Site routes, how marketing pages and Starlight docs share one repo, and the static build output |
| [Stack](architecture/stack.md) | What the website is built with, why, version rules, and local checks |
| [Design system](architecture/design-system.md) | Google Sans typography, light and dark tokens, shared header with GitHub button, Starlight overrides, and roadmap UI |
| [Content and releases](architecture/content-and-releases.md) | Content Collections, build-time GitHub Releases sync from `acasaorg/acasa`, offline builds, RSS, and Pagefind search |
| [Hosting and installer](architecture/hosting-and-installer.md) | Cloudflare Workers (Static Assets), strict CSP headers, and the `/install.sh` endpoint |
| [Held back](held-back.md) | Versions held below the latest release, why, and what ends each hold |

## Design notes

| Note | What it decided |
| --- | --- |
| [Website stack and custom docs](design/2026-12-29-website-stack-and-docs.md) | Choosing Astro 7, customized Starlight, Tailwind CSS v4, Bun, and self-hosted Google Sans over Next.js static export and other SSGs |
| [Hosting and install script](design/2026-12-29-hosting-and-install-script.md) | Choosing Cloudflare Workers (Static Assets) over GitHub Pages, and serving `/install.sh` via a temporary 302 during alpha before switching to a release-pinned static asset |
