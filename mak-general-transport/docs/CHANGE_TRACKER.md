# CHANGE_TRACKER

| Date | Commit / branch | Change | Tested |
|---|---|---|---|
| 2026-11-30 | earlier commits | Initial site, hero 3D, mobile nav, lint fixes | build only |
| 2026-12-02 | `5188b48` (main) | Founder photo (`public/images/founders.jpg`) in home About section; new Leadership section on About page (en/ar); fonts changed to Montserrat + Roboto; decorative icons removed from home sections, cards, nav, footer, contact, service pages | `tsc`, `eslint`, `next build` pass. No browser or screenshot check |
| 2026-12-02 | `feature/mak-premium-v2` | Phase 0: branch created, audit and planning docs added. No site code changed | n/a |
| 2026-12-02 | `feature/mak-premium-v2` | **Phase 1:** `/projects` and `/gallery` removed from nav/footer/drawer and return 404 in production until content is approved (they reappear automatically when `projects`/`galleryItems` get published entries; still viewable in development); original 4 GLBs moved from `public/` to `source-assets/trucks-original/` (site loads `public/models/trucks/optimized/`); unused `originalUrl` field and unused `about-truck.png` removed; Playwright config + 66-test smoke suite added (`npm test`) | `tsc`, `eslint`, `next build` pass; Playwright 66/66 pass (desktop + mobile Chrome, en + ar) |
| 2026-12-02 | `feature/mak-premium-v2` | **Phase 2:** design tokens consolidated (colours, shadows, radii, z-index, durations) and the raw hex colour classes in 32 component files replaced by token utilities (all but two one-off dark backgrounds); z-index values use the token map; fixed an 8 px horizontal overflow on Arabic `/about` at 320 px (long email in company details now wraps); added `tests/viewports.spec.ts` (11 widths x 2 locales x 6 pages) and `tests/nav.spec.ts` (skip link, current-page marking, services menu by keyboard, mobile drawer focus trap + Escape + focus return, language switch, footer links) | see QA_CHECKLIST |
| 2026-12-02 | `feature/mak-premium-v2` | **Phase 3 (homepage):** removed the repeated "Why M.A.K" section (it restated the trust strip: light/heavy, Abu Dhabi base, direct contact) and the bullet list in About (same repetition); Coverage block hidden until real service areas are confirmed (`coveragePublished` flag in `sections/data.ts`, today every line read "to be confirmed"); hero secondary button now "Explore Our Fleet" (-> `/fleet`) as the spec asks; hero buttons are full width and equal on mobile; trust strip card is solid white instead of muddy translucent grey; "Details" links aligned with card text; services grid no longer leaves an empty third column when there are two services. Mobile home page is ~1,750 px shorter (9,861 -> 8,107 px at 390 px). Kept the company's own tagline "Built to Move. Driven by Excellence." from the letterhead as the headline instead of the suggested "Moving Industries. Delivering Excellence." | see QA_CHECKLIST |
| 2026-12-02 | `feature/mak-premium-v2` | **Phase 4 (inner pages):** About: fixed duplicated "Who we are" heading; Services: removed internal wording ("Confirmed service categories") and the empty third column; service detail pages link to the fleet page; Industries: removed public "Proposed use case" badges (kept as dev-only markers) and reworded the page so it makes no claim of industry experience ("Industries and cargo types"; "tell us about your cargo and we will confirm whether and how we can move it"); Fleet: removed "published once confirmed by the company" wording; removed unused `ProposedBadge`. Service detail structure already matched the spec (overview, cargo details, vehicle types, limits, process, FAQ, related, CTA) and was kept. Tests added for the above | Playwright smoke + nav 81/81 pass (en/ar, desktop + mobile); screenshots of About, Services, Industries, Safety, Fleet, one service page reviewed |
| 2026-12-02 | `feature/mak-premium-v2` | SEO: home page metadata now built with `buildMetadata`, so canonical, hreflang and og:url are absolute URLs (were relative `/en`); removed the literal an arbitrary-value z-index class written with a wildcard from `docs/DESIGN_SYSTEM.md` because Tailwind scanned it as a class and crashed CSS parsing (dev server returned 500) | `tsc` pass; rendered `<head>` checked on a dev server for /en and /ar. Not pushed |

## Homepage sections hidden on purpose (need real content from the owner)
| Spec section | Status | What is needed |
|---|---|---|
| Completed projects | hidden (no approved projects) | real project details and photos |
| Authentic testimonials | not built | real customer quotes with permission |
| FAQ | not built | owner-approved questions and answers |
| Verified service coverage | built, hidden by `coveragePublished = false` | confirmed service areas |
| Safety and operational compliance | home shows only "How we work" (process, no compliance claims) | verified procedures, insurance, certifications |
| Verified credibility indicators (years, fleet size, projects) | trust strip shows only facts already known (light/heavy, Abu Dhabi base, direct contact) | verified figures |
| 2026-12-02 | `feature/mak-premium-v2` | **SEO implementation** (spec `MAK_SEO_IMPLEMENTATION.md`): EN/AR metadata and H1s, home H1, absolute canonical, `en-AE`/`ar-AE` hreflang, quote/contact metadata fix, `npm run seo:audit`, `docs/seo/*`. See `docs/seo/CHANGELOG.md` | `tsc`, `eslint`, `next build` pass; SEO audit 0 FAIL; Playwright nav+smoke 79 pass (2 harness errors re-run OK); viewports/models specs not completed. Not pushed |

## Deployment / configuration done by the owner (not in code)
- Vercel project `ma-ktransport` deployed from `main`; domains `makgeneraltransport.com` and `www` attached; DNS records set at Hostinger.
- Environment variables set in Vercel: `SITE_URL`, `EMAIL_FROM`, `QUOTE_RECIPIENT_EMAIL`, `CONTACT_RECIPIENT_EMAIL`, `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`; `SITE_NOINDEX` removed (site open to search engines).
- Resend domain added (DNS records added at Hostinger; verification status not confirmed here).
- Cloudflare Turnstile widget created; hostname list needs both apex and www (F10).
- Google Search Console: domain verified by DNS TXT; sitemap `https://www.makgeneraltransport.com/sitemap.xml` accepted (24 pages); indexing requested for `/en`. `SITE_URL` set to the www URL in Vercel and redeployed.

## Open items
See `WEBSITE_AUDIT.md` findings F1–F14 and the "Decisions needed" list in `IMPLEMENTATION_PLAN.md`.
