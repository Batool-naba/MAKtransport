# SEO test report — 2 Dec 2026 (branch `feature/mak-premium-v2`, local only, not deployed)

Environment: Windows dev machine, production build served locally (`next build` + `next start`), Chrome. This machine runs WebGL in software and is slow, so Playwright was run with `--workers=1`; the default parallel run timed out on heavy pages.

| Check | Result | Evidence |
|---|---|---|
| `npx tsc --noEmit` | PASS | no output |
| `npx eslint src scripts` | PASS | 0 errors, 0 warnings |
| `next build` | PASS | compiled, 35 static pages; the earlier invalid-CSS warning is gone |
| `npm run seo:audit` against local prod build (`SITE_URL=http://localhost:3001`) | PASS with 3 WARN | 207 checks: 204 PASS, 3 WARN, 0 FAIL. Covers 24 sitemap URLs (EN+AR): status 200 without redirect, unique titles and descriptions, absolute self-canonical, `en-AE`/`ar-AE`/`x-default` reciprocal hreflang, one `<h1>`, html lang/dir, JSON-LD parses, `alt` on every `<img>`, robots.txt, sitemap integrity, internal links, real 404, `/` redirect |
| Audit WARNs | open | Arabic titles for About and Contact are short (14 and 16 chars, taken from the spec); Industries Arabic description was 69 chars in the audited build (already lengthened in source, build not re-run) |
| Audit found real bugs, now fixed | PASS | Quote and Contact pages had no canonical/hreflang/OG (4 pages x 3 failures) |
| Playwright `nav.spec.ts` + `smoke.spec.ts`, desktop + mobile, 1 worker | PASS | 79 passed, 3 skipped (mobile-only/desktop-only skips), 2 failed. Both failures were `browserContext.close: ENOENT ... traces` (two Playwright runs of mine shared `test-results/`). Both tests re-run alone: PASS |
| Playwright `viewports.spec.ts` (11 widths x 2 locales) | NOT TESTED in a clean run | the parallel run timed out on this machine before finishing; the viewport tests that did finish passed (en 768-2560); the 320-390 ones timed out under load, not failures of content |
| `tests/_models.spec.ts` (3D model rendering) | NOT TESTED | belongs to another workstream, timed out under load |
| Rendered hero check, EN desktop and AR mobile screenshots | PASS | H1 pill visible, tagline unchanged, CTAs visible, no overflow |
| Live-site checks | PARTIAL | only the pre-change observations in `BASELINE.md`; the new code is not deployed |
| Rich Results Test / Schema validator | NOT TESTED | needs the deployed URL |
| Lighthouse / Core Web Vitals | NOT TESTED | no field data; lab run postponed until deploy |
| Form regression (submitting real forms) | NOT TESTED | production forms must not be submitted; validation test passes |
| GLB fallback | NOT TESTED in this task | unchanged code |
| Arabic copy quality | NOT REVIEWED | needs a native speaker |

Reproduce: `npm run build && npm run start` then `npm run seo:audit -- http://localhost:3000` (or the live URL after deploy).
