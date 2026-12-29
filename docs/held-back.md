# Held back

Dependencies that are intentionally not on the latest major version, why, and what ends the hold.

| Package | Held at | Latest | Reason | Ends when | Reviewed |
| --- | --- | --- | --- | --- | --- |
| `typescript` | `^6` (`6.0.3`) | `7.1.x` | `@astrojs/check@0.9.12` explicitly rejects TypeScript 7.0+ and instructs projects to use TypeScript 6 until stable TS 7 support replaces the experimental `@astrojs/ts-content-mapper` adapter | Stable Astro type-checking supports TypeScript 7 without experimental flags | 2026-12-29 |
