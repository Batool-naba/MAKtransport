# SEO changelog (branch `feature/mak-premium-v2`)

| Change | Files |
|---|---|
| Titles are now absolute (brand included in the string), removing the duplicated `\| M.A.K ... \| M.A.K General Transport` suffix | `src/components/seo/metadata.ts` |
| New EN/AR titles, descriptions and H1s per spec for About, Services, Fleet, Industries, Projects, Gallery, Safety, Privacy, Terms, Quote, Contact, Home | `messages/{en,ar}/{pages,forms,home}.json` |
| Service detail pages: `metaTitle`, `metaDescription`, `h1` for light and heavy truck transport (EN + AR); fallback to the old strings for unpublished services | `messages/*/pages.json`, `src/app/[locale]/services/[slug]/page.tsx` |
| Home `<h1>` = "General Transport Company in Abu Dhabi" (eyebrow pill); tagline kept as the large display line (no longer an `<h1>`) | `src/components/sections/Hero.tsx`, `messages/*/home.json` |
| hreflang codes `en-AE` / `ar-AE` / `x-default` in pages and sitemap | `src/components/seo/site.ts` |
| Quote and Contact pages now emit canonical, hreflang, OG and robots via `buildMetadata` (were missing) | `src/app/[locale]/quote/page.tsx`, `contact/page.tsx` |
| Home metadata uses `buildMetadata` (absolute canonical) | `src/app/[locale]/page.tsx` |
| `npm run seo:audit` (no dependencies) | `scripts/seo-audit.mjs`, `package.json` |
| Docs: baseline, keywords CSV (71 rows, metrics empty), page mapping, facts required, owner setup, test report | `docs/seo/*` |
| Fix: wildcard class text in docs made Tailwind emit invalid CSS (dev server returned 500) | `docs/DESIGN_SYSTEM.md`, `docs/CHANGE_TRACKER.md` |
