# Hosting and installer

Status: Shipped · Risk: Yellow · Code: wrangler.jsonc, public/_headers, public/_redirects

How `https://orga.casa` is served on Cloudflare Workers (Static Assets), what HTTP security headers protect visitors, and how `curl -fsSL https://orga.casa/install.sh | sh` resolves to `acasaorg/acasa`.

## Rules

- **Pure static assets.** No custom server-side application code or tracking beacons run on Cloudflare.
- **Disable Cloudflare injected scripts.** Cloudflare Web Analytics (RUM) and Rocket Loader must remain off in the `orga.casa` zone so no third-party scripts are ever injected.
- **Strict Content Security Policy.** `public/_headers` restricts scripts, styles, fonts, images, and connections to `'self'`, blocking external origins even if misconfigured.
- **Temporary redirect during alpha.** `/install.sh` must use HTTP `302` (never `301`) while pointing to `acasaorg/acasa` `main`, so clients do not permanently cache the redirect before the first official release.

## How it works

### Cloudflare Workers (Static Assets) (`wrangler.jsonc`)

- Serves the compiled `dist/` folder directly from Cloudflare's edge with `not_found_handling: "404-page"` (rendering `dist/404.html`) and `html_handling: "auto-trailing-slash"`.
- Deployments run from the owner's machine (`bunx wrangler deploy`) or Cloudflare Workers Builds — no GitHub Actions workflows are used.

### Security and caching headers (`public/_headers`)

- `/*`: Sets `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, restrictive `Permissions-Policy`, and `Content-Security-Policy` locked to `'self'` (allowing `'wasm-unsafe-eval'` for Pagefind's local WebAssembly search engine and `'unsafe-inline'` for Starlight's anti-FOUC theme script).
- `/_astro/*`: `Cache-Control: public, max-age=31536000, immutable` for fingerprinted CSS, JS islands, and Google Sans `.woff2` fonts.
- `/pagefind/*`: `Cache-Control: public, max-age=86400`.

### Installer endpoint (`public/_redirects`)

During alpha (before the first official release of `acasaorg/acasa`), Cloudflare serves a temporary `302` redirect:

```text
/install.sh https://raw.githubusercontent.com/acasaorg/acasa/main/install/install.sh 302
```

This lets alpha testers run `curl -fsSL https://orga.casa/install.sh | sh` immediately and lets urgent fixes pushed to `acasaorg/acasa` `main` take effect without rebuilding the website.

## When it fails

- **User runs `curl` without `-L`:** A `302` redirect requires `-L` to follow. The documented command always includes `curl -fsSL`.
- **GitHub raw CDN unavailable during alpha:** `/install.sh` fails cleanly with a non-zero exit from `curl -f` instead of piping an error page to `sh`. Once switched to a build-time static `dist/install.sh` after the first official release, `orga.casa/install.sh` will no longer depend on GitHub at install time.

## Why this way

Cloudflare Workers (Static Assets) provides PR previews, real HTTP redirects (`_redirects`), custom HTTP security headers (`_headers`), and unlimited free static bandwidth — all missing or limited on GitHub Pages. Serving `/install.sh` via a `302` to `main/install/install.sh` optimizes for fast alpha iteration now while keeping the transition to a release-pinned static file clean. See [2026-12-29-hosting-and-install-script.md](../design/2026-12-29-hosting-and-install-script.md).

## Tests

- `make check` verifies `dist/_headers` and `dist/_redirects` are copied into `dist/` during `bun run build`.
- Third-party audit verifies zero external font/script URLs exist in `dist/`.

## Not yet

- After the first official alpha/public release of `acasaorg/acasa`, replace the `302` redirect in `public/_redirects` with a build-time fetch of the latest published release asset into `dist/install.sh` served with `Content-Type: text/plain; charset=utf-8`.
