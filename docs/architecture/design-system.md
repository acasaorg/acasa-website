# Design system

Status: Shipped · Risk: Green · Code: src/styles/global.css, src/components/site, src/components/starlight, src/pages/index.astro, src/pages/roadmap.astro

How `acasa-website` looks and behaves: Tailscale-inspired neutral light grey and dark grey surfaces, a single restrained light pink accent (`#f8b5cb` from `acasa/design/tokens.json`), and Immich-inspired simplicity across the header, hero landing page, and vertical roadmap timeline.

## Rules

- **Strictly three tones: light grey, dark grey, and light pink (`#f8b5cb`).** No magenta, saturated pink, or unrelated accent colours.
- **Restrained pink accent.** Keep neutral greys dominant across backgrounds, cards, text, and buttons; use light pink (`#f8b5cb`) only for subtle highlights (brand mark stroke, ambient hero glow, link underlines, active nav indicator, and timeline status markers).
- **No stock docs look.** Marketing pages and `/docs/` must share the exact same top header, footer, typography, surface palette, and theme state.
- **Self-hosted typography only.** Use `Google Sans Variable` for UI and prose and `Google Sans Code` for commands and code blocks, served strictly from `/_astro/*.woff2`.
- **Both light and dark themes designed.** Switching theme on any page persists across both non-Starlight routes and Starlight `/docs/` routes without a flash of the wrong theme.
- **Zero external icon or font requests.** Icons are inline SVGs.

## How it works

### Palette and typography (`src/styles/global.css`)

- Cascade layer order is fixed to `@layer base, starlight, theme, components, utilities;` so Tailwind CSS v4 utilities and `@astrojs/starlight-tailwind` cooperate without specificity fights.
- **Light mode (Tailscale light neutral + subtle `#f8b5cb`):** warm off-white canvas (`#faf9f7`), crisp white cards (`#ffffff`), light grey subtle surfaces (`#efeff3`), neutral grey borders (`#dcdce2`), dark charcoal text (`#222226`) and primary buttons (`#26262a`), light grey secondary buttons (`#e8e8ee`), and restrained light pink (`#f8b5cb`) accents.
- **Dark mode (acasa dark grey + subtle `#f8b5cb`):** deep dark grey canvas (`#111114`), elevated dark grey surfaces (`#1a1a1f` / `#202026`), neutral dark borders (`#31313a`), off-white text (`#f4f4f6`), light grey primary buttons (`#f4f4f6` with `#16161a` text), dark grey secondary buttons (`#26262d`), and restrained light pink (`#f8b5cb`) accents.
- Both `--acasa-*` semantic tokens and Starlight's `--sl-*` variables resolve from the same palette and font families.

### Immich-inspired header, GitHub button, and theme sync (`src/components/site/Header.astro`)

- Full-width `76px` sticky bar with a 3-column desktop grid (`1fr auto 1fr`) keeping navigation dead-center and comfortable enlarged typography (`1.375rem` brand wordmark, `1.075rem` nav links).
- Center links (`Blog`, `Roadmap`, `Releases`, `Docs`, `GitHub ↗`) share generous rounded ghost-button hit targets; active links carry a subtle `2px` light pink bottom accent (`#f8b5cb`), and `GitHub ↗` links directly to `https://github.com/acasaorg` with an inline GitHub mark and external-link icon.
- Right side holds Starlight's Pagefind search trigger on `/docs/`, a neutral `Get Started` button on marketing pages, and a circular `40×40px` theme switch synchronized with Starlight's `starlight-theme` `localStorage` key and `html[data-theme]` attribute.

### Landing page (`src/pages/index.astro`)

- Single focused hero section only: soft blurred `#f8b5cb` glow behind the dark-grey/light-pink acasa mark, bold centered two-tone headline (*"Self-hosted modern home cloud solution"* with neutral grey highlight), concise status copy, generous dark-grey and light-grey CTA buttons, and a neutral `Follow acasaorg on GitHub` link beneath.

### Roadmap timeline (`src/pages/roadmap.astro`)

- Copies `immich.app/roadmap`'s clean single-column centered vertical timeline (`max-w-3xl`): left date / italicized `Soon™` column, center continuous vertical track with neutral rings (`#f8b5cb` inner dot for in-progress) and dark-grey/light-pink checkmark nodes for completed milestones, and right light/dark-grey rounded content cards with icons and underlined links. Ships zero client-side JavaScript.

### Starlight overrides (`src/components/starlight/`)

- `Header.astro` wraps `site/Header.astro` and injects Starlight's built-in Pagefind `<Search />` into the `search` slot.
- `Footer.astro` keeps Starlight's prev/next pagination and edit link, followed by the shared `site/Footer.astro` in compact mode.
- `PageTitle.astro` adds a section breadcrumb (`Docs / Manual`) and lead description above the page heading (`id="_top"`).

## When it fails

- **JavaScript disabled:** The landing page, vertical roadmap timeline, blog, releases, and docs all render as complete static HTML with zero broken controls; only theme toggling and Pagefind search rely on JS.
- **Starlight upgrade changes internal markup:** Keeping overrides limited to `Header`, `Footer`, and `PageTitle` minimizes upgrade surface area.

## Why this way

Keeping the palette strictly neutral light grey and dark grey with a whisper-small `#f8b5cb` light pink accent aligns the website directly with `acasa/design/tokens.json` and Tailscale/Headscale restraint, while Immich's header, hero proportions, and vertical roadmap timeline keep navigation and information density effortless. See [2026-12-29-website-stack-and-docs.md](../design/2026-12-29-website-stack-and-docs.md).

## Tests

- Verified in a real browser across `/`, `/docs/`, `/roadmap/`, `/releases/`, and `/blog/` in both light and dark themes: confirmed local `.woff2` Google Sans loading, zero external requests, zero strong/magenta pinks, light/dark toggle synchronization, and Pagefind search dialog behavior.

## Not yet

- Automated WCAG AA contrast and axe browser tests in `make check` once the site content expands.
