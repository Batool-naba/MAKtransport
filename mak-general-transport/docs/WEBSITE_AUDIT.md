# WEBSITE_AUDIT — Phase 0 (read-only)

Branch: `feature/mak-premium-v2` (from `main` @ `5188b48`). No site code was changed in Phase 0.

## 1. What was and was not inspected

| Area | Method | Result |
|---|---|---|
| Type check (`tsc --noEmit`) | ran | PASS, 0 errors |
| Lint (`eslint src`) | ran | PASS, 0 errors |
| Production build (`next build`) | ran | PASS, all routes generated |
| Dependency vulnerabilities (`npm audit --omit=dev`) | ran | PASS, 0 vulnerabilities |
| EN/AR translation key parity (all 5 message files) | script | PASS, identical key sets (en 1/125/118/59/187 = ar). Arabic wording quality NOT reviewed |
| Source review: routes, layout, nav, SEO, 3D, forms, headers | read | see findings |
| Rendered pages in a real browser, screenshots, console errors | NOT DONE | NOT TESTED |
| Responsive check at the 11 required widths | NOT DONE | NOT TESTED |
| Lighthouse / Core Web Vitals | NOT DONE | NOT TESTED (no score is claimed) |
| RTL visual check | NOT DONE | NOT TESTED |
| Form submission end to end (email delivery) | NOT DONE | NOT TESTED (Resend domain and Turnstile setup in progress) |

## 2. Architecture

- Next.js 16.4 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4, next-intl 4 (locales `en`, `ar`), react-three-fiber / drei / postprocessing, GSAP, Lenis, react-hook-form + zod, Resend, Cloudflare Turnstile.
- Hosting: Vercel (project `ma-ktransport`), DNS at Hostinger, domain `makgeneraltransport.com`.
- Routes (each in `en` and `ar`): `/`, `/about`, `/services`, `/services/[slug]` (light-truck-transport, heavy-truck-transport), `/fleet`, `/industries`, `/projects`, `/gallery`, `/safety`, `/contact`, `/quote`, `/privacy`, `/terms`; API: `/api/contact`, `/api/quote`; `robots.txt`, `sitemap.xml`.
- Content gating: `src/data/gate.ts` + data files. Unapproved content renders only in development (`PendingBadge`).
- Design tokens: `src/app/globals.css` (`--mak-*`, glass classes, `.btn-*`).
- Fonts: Montserrat (headings), Roboto (body), IBM Plex Sans Arabic (Arabic). Changed in commit `5188b48`.

## 3. Findings

Severity: H = fix before relying on the site, M = should fix, L = polish.

| # | Sev | Finding | Evidence |
|---|---|---|---|
| F1 | H (FIXED in Phase 1) | Primary nav links to `/projects`, and drawer/footer link to `/gallery` and `/industries`. With no approved content these pages show a "being prepared" empty state, and `/projects` and `/gallery` are excluded from the sitemap. Spec asks for no Coming Soon pages in public navigation. | `nav-config.ts`, `projects/page.tsx`, `sitemap.ts` |
| F2 | H | Licence and provenance of all four truck GLBs is **unconfirmed**. Owner states they are free to use but has no licence document or source link. Accepted by owner as a known risk; if the licence is CC-BY, a credit line is required. | `ASSET-LICENSES.md` |
| F3 | M (FIXED in Phase 1) | Original unoptimised GLBs (4.3 + 7.9 + 8.1 + 8.1 MB) sit in `public/models/trucks/`, so they are publicly downloadable and bloat the repo. The site loads the `optimized/` copies. | `public/models/` |
| F4 | M | Hero 3D truck is a client GLB recoloured at runtime (red paint, green stripes). Owner feedback: looks cartoonish. There are no rendered screenshots to judge orientation, proportions, lighting or camera framing. | `three/Truck.tsx`, `HeroScene.tsx` |
| F5 | M (FIXED in Phase 1) | No automated tests. `tests/` is empty. `@playwright/test` is installed but there is no `playwright.config`. | repo |
| F6 | M | No Content-Security-Policy. Existing headers: nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy. HSTS to be verified on the custom domain. | `next.config.ts` |
| F7 | M | No Open Graph image, `twitter:card` is `summary`. Service and Organization JSON-LD exist (`seo/schema.ts`) but have not been validated. | `seo/metadata.ts` |
| F8 | M | Public contact emails are personal Gmail addresses. A business-domain mailbox would be more credible. Business decision. | `data/company.ts` |
| F9 | M (PARTLY FIXED by owner: `SITE_URL` is now the www address, so canonicals use www; a redirect from the apex to www in Vercel is still worth confirming) | Apex vs `www` canonical: both domains serve the site. `SITE_URL` is set to the apex, so canonical URLs use the apex. A single redirect rule in Vercel is needed to avoid duplicate content. | Vercel config |
| F10 | M | Turnstile widget showed "Unable to connect to website": widget had 1 hostname instead of 2. Owner-side fix pending. Quote and contact forms are untested in production. | Cloudflare dashboard |
| F11 | L (FIXED in Phase 1) | `public/images/about-truck.png` (442 KB) is no longer referenced. | grep |
| F12 | L | `docs/` blueprint files still describe the old fonts (Manrope, Space Grotesk). | docs |
| F15 | M | Hero 3D truck is cropped at the right edge on desktop (cab partly outside the frame at 1280 px) and the home page saturates software rendering. Seen in screenshots; belongs to Phase 5. | screenshots en-home-1280 |
| F13 | L | Home hero and several sections still use gradient and blob effects heavier than the "controlled" direction asks for. Needs visual review. | `globals.css`, `Hero.tsx` |
| F14 | L | Founder section added without which person in the photo is the founder, and without the second person's name or role. | `about/page.tsx` |

Not findings (checked): no secrets in the repo (`.env.example` only); `poweredByHeader` is off; server-side zod validation and rate limiting exist in `lib/validation.ts` and `lib/rate-limit.ts` (logic not yet tested); `npm audit` is clean.

## 4. Missing business information

Official logo (SVG/PNG, transparent); exact trade-licence spelling of "L.L.C.S.P.C"; office address; working hours; WhatsApp-enabled number; mission, vision, values, history; founder biography and confirmation of which person in the photo is the founder, plus the second person's name and role; verified fleet specifications; real project photos and case studies; insurance and compliance documents; permission to use the office photo; licence for the truck models (or approved vehicle photos).
