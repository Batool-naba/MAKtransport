# SEO baseline (before this implementation) — 2 Dec 2026

Honest scope: the audit script did not exist yet, so this baseline is a set of direct observations, not a scripted full-site run. The scripted result after the changes is in `TEST_REPORT.md`.

## Live site (https://www.makgeneraltransport.com), observed with curl
| Item | Observation |
|---|---|
| `/robots.txt` | 200, `Allow: /`, `Disallow: /api/`, sitemap declared |
| `/sitemap.xml` | 200, 24 URLs with hreflang alternates, **but URLs were `https://makgeneraltransport.com/...` (no www) and the apex redirects (308) to www** — fixed by the owner setting `SITE_URL` in Vercel; re-checked later the same day: 24/24 www URLs |
| Apex -> www | 308 permanent; HTTPS only |
| `/` | 307 temporary redirect to `/en` (locale negotiation) |
| Home `<title>` | `M.A.K General Transport \| Light & Heavy Truck Transport in Abu Dhabi` |
| Home canonical / hreflang | **relative** (`/en`, `/ar`); no `x-default` on the home page |
| Search Console | domain verified; sitemap fetched OK after submitting the www URL; `/en` "URL is not on Google" (new site) |

## Source code (read, not measured)
- `buildMetadata` already produced canonical, hreflang, OG and noindex-outside-production; titles were passed through a `%s | M.A.K General Transport` template.
- Quote and Contact pages returned `{ title, description }` only: **no canonical, hreflang or Open Graph**.
- Home page metadata was built by hand (relative canonical, no `metadataBase`) — fixed earlier on this branch (`b69071a`).
- Home `<h1>` was the tagline only; no page named the service + city in an `<h1>`.
- Organization/LocalBusiness, Service and BreadcrumbList JSON-LD already existed (verified fields only).
- `/projects` and `/gallery` already 404 in production until content is published (Phase 1).

## Build / quality at the start
`tsc` clean, ESLint 0 errors, `next build` pass (re-run after changes, see `TEST_REPORT.md`). Playwright baseline was 66/66 per `CHANGE_TRACKER.md` (Phase 1); not re-run before editing.

## Not measured
Rankings, impressions, Core Web Vitals field data, Lighthouse. No data exists yet (site not indexed).
