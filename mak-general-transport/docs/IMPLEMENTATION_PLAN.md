# IMPLEMENTATION_PLAN — awaiting approval

Rules: no new dependencies without justification, no stack change, no removal of working features, no invented content, no production deploy without approval. One phase at a time; stop for approval after each. Work happens on `feature/mak-premium-v2`; nothing is pushed or merged without approval.

## Phase 1 — Critical fixes and missing-content handling  (DONE, awaiting your review)
| Item | Files | Acceptance |
|---|---|---|
| Hide unpublished sections from public nav, footer and drawer (F1); show them again automatically when content is approved | `layout/nav-config.ts`, `Navbar.tsx`, `Footer.tsx`, `data/projects.ts` | No production link leads to an empty-state page; `/projects` and `/gallery` return the proper 404 or redirect until published; sitemap and nav agree |
| Remove original GLBs from `public/` and keep only optimized copies (F3), unreferenced image cleanup (F11) | `public/models/trucks/*.glb`, `public/images/about-truck.png`, `public/models/README.md` | Site still loads all 4 models; originals archived outside `public/` |
| Add Playwright config and smoke tests (F5) | `playwright.config.ts`, `tests/*.spec.ts` | Tests cover every route in en and ar, nav, language switch, form validation; run green locally |
| www/apex canonical documented (F9), Turnstile hostname checklist (F10) | docs only | Written steps; owner confirms |
| Update stale docs (F12) | `docs/*` | Fonts and design rules match code |

## Phase 2 — Design system, navbar, footer  (DONE, awaiting your review)
| Item | Files | Acceptance |
|---|---|---|
| Consolidate tokens: spacing, radius, shadow, z-index, durations into `globals.css` `@theme`; remove ad-hoc hex values in components | `globals.css`, `components/ui/*` | No raw colour hex in components except brand tokens; one button, card and heading style |
| Navbar and footer polish, logo treatment (use official logo once supplied; otherwise keep the current wordmark) | `Navbar.tsx`, `Footer.tsx` | Passes keyboard test, RTL correct, no overlap at 320 px |

## Phase 3 — Homepage  (DONE, awaiting your review)
Follow the 15-section order in the spec, using only verified content. Sections without verified content (completed projects, testimonials, coverage detail) stay hidden and are listed in the tracker. Add FAQ section only with owner-approved answers. Files: `app/[locale]/page.tsx`, `components/sections/*`, `messages/*/home.json`. Acceptance: no empty or "coming soon" blocks, headline never overlaps the 3D scene, every section has a business purpose.

## Phase 4 — Services, About, Fleet, Safety, Industries  (DONE, awaiting your review)
Improve the two verified service pages, About (founder profile, mission/vision only once supplied), Fleet (only models with confirmed licence), Safety (only verified procedures). Files: `app/[locale]/{services,about,fleet,safety,industries}/*`, `messages/*/pages.json`, `data/*`. Acceptance: no fabricated figures; every claim traceable to owner input.

## Phase 5 — 3D and animation (blocked by F2)
Verify each GLB in a rendered browser view (scale, orientation, wheels, lighting, shadows, camera). Decide per model: keep, replace with licensed model, or fall back to an approved photograph. Static fallback when WebGL is unavailable, reduced-motion support, offscreen pause. Files: `components/three/*`, `components/sections/Hero*.tsx`, `FleetShowcase.tsx`. Acceptance: screenshots at 3 viewports reviewed by owner; no console errors; fallback tested by disabling WebGL.

## Phase 6 — Contact and quotation
Keep the working flow. Improve labels, errors, step indicator, loading/success states, duplicate-submit protection. WhatsApp button only once a verified number exists. No new paid services. Email tests only to a destination you approve. Files: `components/forms/*`, `lib/*`, `api/*`. Acceptance: validation tests pass, Turnstile works on both hostnames, test email received.

## Phase 7 — Responsive and multilingual QA
Test the 11 widths in the spec in en and ar; fix overflow, clipping, RTL icon and alignment problems. Acceptance: Playwright screenshots and results recorded in `QA_CHECKLIST.md`.

## Phase 8 — SEO, accessibility, security, performance
Add CSP (report-only first), OG image, validate JSON-LD, www/apex redirect, alt text review, heading hierarchy, focus order, contrast. Measure Lighthouse and Web Vitals and report actual numbers. Targets (aim, not promise): LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.

## Phase 9 — Final QA and regression
Full checklist, build, lint, tsc, tests, screenshots; owner sign-off before any merge to `main`.

## Decisions needed from you before Phase 1
1. Approve this plan (or tell me what to change).
2. Should `/projects`, `/gallery`, `/industries` be hidden until content exists (recommended) or kept?
3. Which of the two men in the photo is the founder, and the other man's name and role, or leave the photo uncaptioned.
4. Truck models: do you have a licence or source for the four GLBs? If not, Phase 5 will use approved photographs instead.
