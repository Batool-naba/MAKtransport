# M.A.K General Transport — project rules

Production: https://www.makgeneraltransport.com (Next.js 16, Vercel). This is an upgrade of an existing site, not a rebuild.

## Mandatory rules
- Do not rebuild from scratch, change the tech stack, remove working features, or break routes, APIs, forms or integrations.
- Do not change the company logo or brand identity. Brand colours change only with approval.
- Never invent company facts: statistics, certifications, testimonials, fleet specs, projects, history, founder achievements.
- No primitive-geometry trucks or machinery. Use properly licensed models or approved photographs.
- No admin dashboard, no unrelated features, no new dependencies without justification.
- No decorative icons; real photography over illustration.
- Never expose secrets or environment variables. Never commit `.env*`.
- Do not push, merge or deploy without the owner's explicit approval. Work on `feature/mak-premium-v2`.
- Do not claim something works unless it was tested. Report real results, including failures. Never delete failing tests.

## Workflow
Work in the phases in `docs/IMPLEMENTATION_PLAN.md`, one phase at a time. After each phase: run `npx tsc --noEmit`, `npx eslint src`, `npx next build` and the Playwright tests; inspect rendered pages (desktop, tablet, mobile, en and ar) rather than judging from source; update `docs/CHANGE_TRACKER.md` and `docs/QA_CHECKLIST.md`; report files changed, features preserved, test results, remaining issues and missing business information; then stop and wait for approval.

## Standards
English LTR and Arabic RTL must both work. Responsive from 320 px to 2560 px with no overflow. Respect `prefers-reduced-motion`. Targets (aim, measure, report honestly): LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, Lighthouse a11y/SEO ≥ 95. Design tokens live in `src/app/globals.css`; see `docs/DESIGN_SYSTEM.md`.

## Content gating
Unapproved content is hidden in production through `src/data/gate.ts`. Keep it that way; list missing information in the audit instead of filling it in.
