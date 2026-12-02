# QA_CHECKLIST

Status values: PASS (with evidence), FAIL, PARTIAL, NOT TESTED. Nothing is marked PASS without evidence.

## Automated
| Check | Status | Evidence |
|---|---|---|
| `tsc --noEmit` | PASS | 0 errors on `5188b48` (2026-12-02) |
| `eslint src` | PASS | 0 errors |
| `next build` | PASS | all routes generated |
| `npm audit --omit=dev` | PASS | 0 vulnerabilities |
| Playwright smoke tests | PASS | 66/66 on `feature/mak-premium-v2` (2026-12-02): 12 routes x 2 locales render with no page errors, `/projects` and `/gallery` 404, RTL/LTR, no hidden links in nav, no horizontal overflow on home, quote validation, robots and sitemap |
| EN/AR key parity | PASS | script, all 5 files equal |

## Per page (en and ar): `/`, `/about`, `/services`, `/services/light-truck-transport`, `/services/heavy-truck-transport`, `/fleet`, `/industries`, `/projects`, `/gallery`, `/safety`, `/contact`, `/quote`, `/privacy`, `/terms`, 404
| Check | Status |
|---|---|
| Renders without page errors | PASS for the 12 live routes in en and ar (desktop and mobile Chrome); console warnings and 2560/320 px widths NOT TESTED |
| No horizontal overflow at 320 / 360 / 375 / 390 / 414 / 768 / 1024 / 1280 / 1440 / 1920 / 2560 | NOT TESTED |
| No overlapping or clipped text | NOT TESTED |
| RTL layout correct (Arabic) | NOT TESTED |
| Keyboard navigation and visible focus | NOT TESTED |
| Colour contrast on glass surfaces | NOT TESTED |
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
