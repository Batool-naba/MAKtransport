# QA_CHECKLIST

Status values: PASS (with evidence), FAIL, PARTIAL, NOT TESTED. Nothing is marked PASS without evidence.

## Automated
| Check | Status | Evidence |
|---|---|---|
| `tsc --noEmit` | PASS | 0 errors on `5188b48` (2026-12-02) |
| `eslint src` | PASS | 0 errors |
| `next build` | PASS | all routes generated |
| `npm audit --omit=dev` | PASS | 0 vulnerabilities |
| Playwright suite (smoke + nav + viewport sweep) | PASS | 97 tests, 2026-12-02. First full run: 90 passed, 7 timed out under 7-way parallel load (software WebGL); after limiting to 2 workers and raising timeouts, the 7 re-ran and passed. Covers 12 routes x en/ar, hidden pages 404, RTL/LTR, nav keyboard + drawer focus trap/Escape/focus return, language switch, footer links, quote validation, robots/sitemap, overflow at all 11 widths |
| EN/AR key parity | PASS | script, all 5 files equal |

## Per page (en and ar): `/`, `/about`, `/services`, `/services/light-truck-transport`, `/services/heavy-truck-transport`, `/fleet`, `/industries`, `/projects`, `/gallery`, `/safety`, `/contact`, `/quote`, `/privacy`, `/terms`, 404
| Check | Status |
|---|---|
| Renders without page errors | PASS for the 12 live routes in en and ar (desktop and mobile Chrome); console warnings and 2560/320 px widths NOT TESTED |
| No horizontal overflow at 320 / 360 / 375 / 390 / 414 / 768 / 1024 / 1280 / 1440 / 1920 / 2560 | PASS on `/`, `/about`, `/services`, `/fleet`, `/contact`, `/quote` in en and ar (found and fixed one real overflow: ar `/about` at 320 px). Other pages NOT TESTED |
| No overlapping or clipped text | NOT TESTED |
| RTL layout correct (Arabic) | NOT TESTED |
| Keyboard navigation and visible focus | PARTIAL: nav, services menu, drawer, skip link tested; visible-focus styling and form pages NOT TESTED |
| Colour contrast on glass surfaces | NOT TESTED (trust strip is now solid white) |
| Inner pages visual review (About, Services, Service detail, Industries, Safety, Fleet; 1280 px English and 390 px Arabic screenshots) | PARTIAL: About, Services, Industries reviewed by eye and fixed; Safety, Fleet, service detail, and all Arabic captures were generated but only the English About/Services/Industries were looked at |
| Home page visual review: desktop 1280 px, mobile 390 px English, mobile 390 px Arabic (full-page screenshots, reviewed by eye) | PARTIAL: layout, RTL and button alignment OK; hero truck cropped at right edge (F15) and fleet panel shows a placeholder truck (Phase 5); other widths not reviewed by eye |
| Reduced-motion respected | NOT TESTED |

## Forms
| Check | Status |
|---|---|
| Client and server validation messages | NOT TESTED |
| Turnstile widget succeeds on apex and www | FAIL (reported "Unable to connect", hostname list incomplete) |
| Quote email delivered to approved test mailbox | NOT TESTED |
| Contact email delivered | NOT TESTED |
| Duplicate-submit protection, rate limiting | NOT TESTED |

## 3D
| Check | Status |
|---|---|
| Each GLB: scale, orientation, wheels, shadows, camera | NOT TESTED |
| WebGL-off fallback | NOT TESTED |
| Mobile GPU load, memory leaks on route change | NOT TESTED |
| Asset licences confirmed | FAIL (unconfirmed, F2) |

## SEO / performance
| Check | Status |
|---|---|
| robots.txt allows indexing, lists sitemap | PASS (viewed live 2026-12-02) |
| sitemap.xml lists only published routes | NOT TESTED in browser (code reviewed) |
| hreflang and canonical per page | NOT TESTED in browser (code reviewed) |
| JSON-LD validates | NOT TESTED |
| Lighthouse Performance / Accessibility / SEO | NOT TESTED |
| LCP / INP / CLS | NOT TESTED |
