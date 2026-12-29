# Hosting and install script

Status: built · 29 December 2026 · Yellow

The present is in [hosting-and-installer.md](../architecture/hosting-and-installer.md) and [content-and-releases.md](../architecture/content-and-releases.md).

## Problem

Two infrastructure choices needed to be settled together for `https://orga.casa`:

1. Where to host the static site (**Cloudflare Workers with Static Assets** vs **GitHub Pages**), given that `acasaorg` runs checks on the owner's computer rather than GitHub Actions.
2. How to serve `curl -fsSL https://orga.casa/install.sh | sh` when the installer script itself lives in `acasaorg/acasa` (`install/install.sh`), both right now during alpha (before the first tagged release) and after official releases begin.

## Hosting options

| | Cloudflare Workers (Static Assets) | GitHub Pages |
| --- | --- | --- |
| PR preview URLs | Built-in | None natively |
| Custom security headers (`_headers`, strict CSP) | Supported | Not supported |
| Real HTTP redirects (`_redirects`) | Supported (`301`/`302`) | HTML meta-refresh only |
| GitHub Actions dependency | None required | Usually relies on Actions deploy workflow |
| Bandwidth | Unlimited free static requests | 100 GB/month soft limit |

**Decision:** Use **Cloudflare Workers (Static Assets)** configured via `wrangler.jsonc`, `public/_headers`, and `public/_redirects`, with Cloudflare Web Analytics and Rocket Loader kept disabled.

## Installer endpoint options

1. **Build-time fetch of the latest GitHub Release asset into `dist/install.sh`:** Pure static HTTP 200 on `orga.casa`, readable `text/plain`, resilient to GitHub outages, and always pinned to a released version — but requires a published release and a site rebuild on updates.
2. **Temporary `302` redirect in `public/_redirects` to `acasaorg/acasa` `main/install/install.sh`:** Zero sync lag, works before the first official release exists, and delivers urgent alpha fixes immediately without rebuilding the website.
3. **Runtime Cloudflare Worker proxy:** Adds runtime code and compute maintenance to an otherwise pure static site.

**Decision:** Use a two-phase plan:
- **Now (alpha, pre-first-release):** Use **Option 2** — a temporary `302` redirect in `public/_redirects` from `/install.sh` to `https://raw.githubusercontent.com/acasaorg/acasa/main/install/install.sh`. Using `302` (not `301`) prevents clients from permanently caching the redirect.
- **After the first official release:** Switch to **Option 1** — fetch `install.sh` from the latest published `acasaorg/acasa` GitHub Release asset at build time into `dist/install.sh` served with `Content-Type: text/plain; charset=utf-8`.
