# SEO page mapping (implements MAK_SEO_IMPLEMENTATION.md v1.0)

Existing URLs were kept. Titles are absolute (the brand is inside the string, no template is appended). Copy lives in `messages/{en,ar}/*.json` (`meta`, `h1`, service `metaTitle`/`metaDescription`/`h1`); metadata is built by `src/components/seo/metadata.ts`.

| Logical page | Actual route | Primary keyword | EN title | EN H1 | Status |
|---|---|---|---|---|---|
| Home | `/[locale]` | general transport company Abu Dhabi | General Transport Company Abu Dhabi \| M.A.K | General Transport Company in Abu Dhabi (hero eyebrow pill, the tagline "Built to Move. Driven by Excellence." stays as the large display line) | Done |
| Services | `/[locale]/services` | truck transport services Abu Dhabi | Truck Transportation Services Abu Dhabi \| M.A.K | Truck Transportation Services | Done |
| Heavy | `/[locale]/services/heavy-truck-transport` | heavy truck transport Abu Dhabi | Heavy Truck Transport Abu Dhabi \| M.A.K | Heavy Truck Transportation in Abu Dhabi | Done |
| Light | `/[locale]/services/light-truck-transport` | light truck transport Abu Dhabi | Light Truck Transport Abu Dhabi \| M.A.K | Light Truck Transportation in Abu Dhabi | Done |
| Fleet | `/[locale]/fleet` | transport fleet Abu Dhabi | Truck Fleet and Vehicle Options \| M.A.K | Explore Our Transport Fleet | Done |
| About | `/[locale]/about` | M.A.K General Transport | About M.A.K General Transport \| Abu Dhabi | About M.A.K General Transport | Done |
| Contact | `/[locale]/contact` | M.A.K General Transport contact | Contact M.A.K General Transport \| Abu Dhabi | Contact M.A.K General Transport | Done (canonical/hreflang were missing, fixed) |
| Quote | `/[locale]/quote` | truck transport quotation Abu Dhabi | Request a Transport Quote \| M.A.K Abu Dhabi | Request a Transportation Quote | Done (canonical/hreflang were missing, fixed) |
| Safety | `/[locale]/safety` | cargo transportation safety | Transportation Safety and Cargo Preparation \| M.A.K | same | Done |
| Industries | `/[locale]/industries` | commercial and industrial transportation | Commercial and Industrial Transport \| M.A.K | Transportation for Businesses | Done; page is only listed while published entries exist |
| Projects | `/[locale]/projects` | branded transport projects | Transportation Projects \| M.A.K General Transport | Our Transportation Projects | Copy ready; route returns 404 in production until verified projects exist (not in sitemap) |
| Gallery | `/[locale]/gallery` | branded fleet gallery | Fleet and Transport Gallery \| M.A.K | Fleet and Transport Gallery | Copy ready; 404 in production until real photos exist (not in sitemap) |
| Privacy / Terms | `/[locale]/privacy`, `/terms` | n/a | Privacy Policy / Terms of Use \| M.A.K General Transport | unchanged | Brand suffix added only |

## Arabic
Titles for Home, Services, Heavy, Light, Fleet, About, Contact, Quote and Safety are the spec strings. Descriptions, the Industries/Projects/Gallery strings and all Arabic H1s other than the spec ones were written for this implementation and **need native Arabic review before release**. Arabic home description is the spec text.

## hreflang
Locale alternates are emitted as `en-AE`, `ar-AE` and `x-default` (to `/en`), absolute URLs, reciprocal on every page and in the sitemap.

## Not implemented from the spec (and why)
- Hero "supporting heading" (Professional Light & Heavy Truck Transportation): hero layout is under active redesign by another workstream; add after Phase 3 hero is approved.
- Open Graph image: no approved brand image exists. Needs an owner-approved image (planned in IMPLEMENTATION_PLAN Phase 8).
- Separate pages for flatbed, container, crane, machinery, rental, 24-hour, UAE-wide, Mussafah/ICAD/KEZAD, Al Ain, Dubai, Sharjah, Ruwais: blocked until the owner confirms them (`BUSINESS_FACTS_REQUIRED.md`).
- FAQPage structured data: not added (Google limits FAQ rich results to a few site types). The service detail pages already show visible FAQ content.
