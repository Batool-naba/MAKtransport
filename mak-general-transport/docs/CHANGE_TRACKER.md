# CHANGE_TRACKER

| Date | Commit / branch | Change | Tested |
|---|---|---|---|
| 2026-11-30 | earlier commits | Initial site, hero 3D, mobile nav, lint fixes | build only |
| 2026-12-02 | `5188b48` (main) | Founder photo (`public/images/founders.jpg`) in home About section; new Leadership section on About page (en/ar); fonts changed to Montserrat + Roboto; decorative icons removed from home sections, cards, nav, footer, contact, service pages | `tsc`, `eslint`, `next build` pass. No browser or screenshot check |
| 2026-12-02 | `feature/mak-premium-v2` | Phase 0: branch created, audit and planning docs added. No site code changed | n/a |
| 2026-12-02 | `feature/mak-premium-v2` | **Phase 1:** `/projects` and `/gallery` removed from nav/footer/drawer and return 404 in production until content is approved (they reappear automatically when `projects`/`galleryItems` get published entries; still viewable in development); original 4 GLBs moved from `public/` to `source-assets/trucks-original/` (site loads `public/models/trucks/optimized/`); unused `originalUrl` field and unused `about-truck.png` removed; Playwright config + 66-test smoke suite added (`npm test`) | `tsc`, `eslint`, `next build` pass; Playwright 66/66 pass (desktop + mobile Chrome, en + ar) |
| 2026-12-02 | `feature/mak-premium-v2` | **Phase 2:** design tokens consolidated (colours, shadows, radii, z-index, durations) and the raw hex colour classes in 32 component files replaced by token utilities (all but two one-off dark backgrounds); z-index values use the token map; fixed an 8 px horizontal overflow on Arabic `/about` at 320 px (long email in company details now wraps); added `tests/viewports.spec.ts` (11 widths x 2 locales x 6 pages) and `tests/nav.spec.ts` (skip link, current-page marking, services menu by keyboard, mobile drawer focus trap + Escape + focus return, language switch, footer links) | see QA_CHECKLIST |

## Deployment / configuration done by the owner (not in code)
- Vercel project `ma-ktransport` deployed from `main`; domains `makgeneraltransport.com` and `www` attached; DNS records set at Hostinger.
- Environment variables set in Vercel: `SITE_URL`, `EMAIL_FROM`, `QUOTE_RECIPIENT_EMAIL`, `CONTACT_RECIPIENT_EMAIL`, `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`; `SITE_NOINDEX` removed (site open to search engines).
- Resend domain added (DNS records added at Hostinger; verification status not confirmed here).
- Cloudflare Turnstile widget created; hostname list needs both apex and www (F10).
- Google Search Console: in progress.

## Open items
See `WEBSITE_AUDIT.md` findings F1–F14 and the "Decisions needed" list in `IMPLEMENTATION_PLAN.md`.
