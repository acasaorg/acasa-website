# acasa website

The website of acasa (`https://orga.casa`), and the manual for the people who use it.

> **Pre-release.** The website structure is scaffolded with Astro v7, Starlight, Tailwind CSS v4, and Bun. Content describes only released versions of acasa; full user manual guides will be added as releases ship (see the [build order](https://github.com/acasaorg/acasa/blob/main/docs/architecture/build-order.md)).

## What it includes

- Landing page (`/`)
- User manual (`/docs/`): installing, storage, files, apps, backup, and remote access
- Release notes (`/releases/`): synced at build time from published releases in `acasaorg/acasa`
- Blog (`/blog/`): project updates and release summaries, with RSS
- Roadmap (`/roadmap/`): current focus areas grouped by status

Docs for people who change the code stay in the repository that owns the code.

## Commands

Install [mise](https://mise.jdx.dev), then:

```bash
mise install
bun install
bun run dev      # local development server
bun run build    # static production build into dist/
make check       # typecheck, build, links, and leaked secrets
```

To test an offline build without calling the GitHub API for releases:

```bash
OFFLINE_BUILD=1 bun run build
```

## Hosting

Configured for **Cloudflare Workers (Static Assets)** via [wrangler.jsonc](wrangler.jsonc) and [public/_headers](public/_headers). Ensure Cloudflare Web Analytics and Rocket Loader remain disabled so no third-party scripts are injected.

## Contributing

Read the [contribution guide](https://github.com/acasaorg/.github/blob/main/CONTRIBUTING.md). Architecture decisions for this repository are listed in [docs/README.md](docs/README.md).

## Licence

[AGPL-3.0-or-later](LICENSE)
