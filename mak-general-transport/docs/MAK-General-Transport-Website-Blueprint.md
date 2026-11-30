# M.A.K GENERAL TRANSPORT — A–Z Website Implementation Blueprint

**Version:** 1.0 | **Deliverable:** Public corporate website | **Location:** Abu Dhabi, UAE | **Audience:** Developer / Claude Code / VS Code coding agent

## 1. Mission and scope
Build a bespoke, visually exceptional, bilingual transportation website with cinematic storytelling, realistic truck imagery, selective interactive 3D, luminous glass surfaces and strong lead conversion. It must feel like a premium automotive brand combined with a credible B2B logistics company, not a generic template. Prioritize readability, performance, accessibility and verified content over spectacle.

**Explicit exclusions:** No admin dashboard, CMS portal, authentication, customer accounts, CRM, live GPS, online payment, booking management, fleet management or database requirement. Public fleet showcase is not fleet management. Quote requests are inquiries, not confirmed bookings or automatic prices.

### Company source of truth
From supplied letterhead: M A K GENERAL TRANSPORT; legal designation printed `L. L.CS.P.C` (confirm official spelling against trade license); light & heavy truck transport; Abu Dhabi, U.A.E.; telephone +971 56 887 7470 and +971 50 616 7380; email alamwazir5656@gmail.com and makgeneraltransport1@gmail.com. Original logo depicts a red truck with green company typography. Preserve the logo proportions and colors. Obtain an approved high-resolution transparent SVG/PNG before launch; do not invent an official Arabic legal name or silently change the legal designation. Verify WhatsApp-enabled number and exact office address. No invented fleet counts, years, awards, clients, reviews, licenses, routes, service guarantees or certifications. The proposed services beyond light/heavy transportation are conditional on client approval.

## 2. Design concept: Luminous Industrial Luxury
Use a predominantly light editorial interface (approximately 70% light surfaces), contrasted by a dark cinematic hero and selected dark storytelling sections. Combine glassmorphism (translucent panels, subtle blur, crisp borders), lightmorphism (soft directional lighting, layered white surfaces, restrained highlights), realistic depth and carefully controlled transparency. Lightmorphism is an aesthetic direction, not a required framework. Avoid excessive glow, illegible glass text, oversized rounded cards everywhere, repetitive gradients, neon cyberpunk, generic SaaS dashboards and gratuitous animation.

### 2.1 Color system
These are proposed digital approximations of the letterhead, not measured official brand standards. Validate against original logo.

| Token | Hex | Usage |
|---|---|---|
| brand-green | #087C41 | primary CTA, active navigation, accents |
| green-deep | #064A2B | dark green surfaces, hover |
| green-bright | #27BA73 | restrained dark-scene highlights |
| green-tint | #E9F6EF | light section background |
| brand-red | #C71924 | logo, small accent, error where appropriate |
| red-deep | #A5121B | accessible red text on light |
| ink | #101820 | headings and dark cinematic background |
| dark-surface | #15251F | dark section panels |
| body | #34443C | body copy |
| muted | #52645B | secondary text |
| canvas | #F6F8F6 | light background |
| white | #FFFFFF | cards / content |
| border | #DCE5DF | dividers |
| focus | #087C41 | visible focus ring |

Use green for primary actions, red sparingly for brand identity and error states. Do not use color alone to convey meaning. Verify actual composited contrast (4.5:1 normal text, 3:1 large text and meaningful UI boundaries where applicable).

### 2.2 Typography, grid and spacing
- English: Manrope for UI/body, Space Grotesk for display headings; Arabic: Cairo or IBM Plex Sans Arabic. Self-host licensed WOFF2, subset where appropriate, use font-display swap.
- Display desktop 72–96px, tablet 48–64px, mobile 36–46px; H2 42–56/32–38; H3 24–30/22–26; body 16–18; labels 13–14. Use clamp(), balanced line lengths (45–70 characters) and Arabic-specific line height.
- 12-column desktop grid, 8 tablet, 4 mobile; max content width 1440px; horizontal padding 64/40/24/16px by viewport. Use logical properties for RTL.
- Spacing scale 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px; section padding 96–128 desktop, 56–72 mobile. Radius 12 controls, 20 cards, 28 hero panels. Borders 1px; icons Lucide consistent 20–24px.
- Buttons at least 44px tall; focus visible; no hover-only information. Maintain consistent alignment, spacing and hierarchy at all breakpoints.

### 2.3 Implementable visual tokens
```css
:root {
  --brand: #087c41; --brand-dark: #064a2b; --accent: #c71924;
  --ink: #101820; --body: #34443c; --canvas: #f6f8f6;
  --glass-light: rgba(255,255,255,.86);
  --glass-dark: rgba(16,24,32,.78);
  --shadow-soft: 0 12px 40px rgba(16,45,30,.08);
  --shadow-raised: 0 20px 60px rgba(16,45,30,.13);
  --ease-premium: cubic-bezier(.22,1,.36,1);
}
.glass-light { background: #fff; border: 1px solid #dce5df; box-shadow: var(--shadow-soft); }
.glass-dark { background: #15251f; border: 1px solid rgba(255,255,255,.24); color: white; }
@supports (backdrop-filter: blur(16px)) {
  .glass-light { background: var(--glass-light); backdrop-filter: blur(16px); }
  .glass-dark { background: var(--glass-dark); backdrop-filter: blur(16px); }
}
.light-surface { background: radial-gradient(ellipse at 15% 0%, #e9f6ef 0%, transparent 55%), #f6f8f6; }
:focus-visible { outline: 3px solid #087c41; outline-offset: 4px; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
```
Use opaque scrims behind hero copy and form fields. Limit backdrop blur to bounded panels (not every card or whole viewport). Never animate blur continuously. Use subtle inset white highlights and shadows, not low-contrast neumorphism. Dark hero: charcoal-to-deep-green background, soft green rim light, neutral white key light, red accent only in truck branding. Light sections: warm white daylight, subtle green radial glow and realistic shadows.

## 3. Information architecture
Public routes under `/en` and `/ar`: home `/`, `/about`, `/services`, `/services/[slug]`, `/fleet`, `/industries`, `/projects`, `/gallery`, `/safety`, `/quote`, `/contact`, `/privacy`, `/terms`. Optional careers only if requested. Redirect root to default English locale; language switching preserves corresponding route. Build custom 404 and error pages. Do not expose empty or unapproved content sections in production; omit their navigation links until approved.

## 4. Global components
**Header:** transparent over dark hero with white nav; on scroll transition to light glass sticky header with dark text. Logo on approved white backing if needed; links Home, About, Services (accessible dropdown), Fleet, Projects, Contact; EN/AR selector, green Request a Quote CTA. Desktop height 76–88px. Mobile 64–72px with accessible drawer, close button, focus trap, Escape, scroll lock and focus restoration. Use aria-current for active links.

**Footer:** deep green/charcoal, company identity, verified address/contact, quick links, services, privacy and terms, copyright dynamic year. No fake social icons. Click-to-call and email links. Optional mobile bottom contact bar (Call / WhatsApp / Quote) only if it does not obscure content; safe-area insets and dismissal if needed.

**Reusable UI:** primary/secondary/text buttons, glass card, service card, editorial split section, section heading with eyebrow, breadcrumb, media frame, fleet card, stats strip, accordion, dialog/lightbox, form field, alert, skeleton, empty state, error state, cookie preferences if required. No inert buttons. Every interactive element has hover, focus, active, disabled and loading states where meaningful. Use SVG icons rather than emoji for site UI.

## 5. Homepage: detailed storyboard
| Section | Layout and visual treatment | Behavior / content |
|---|---|---|
| 01 Hero | Full-width 85–95svh dark cinematic scene; left headline, right truck; mobile stacked with truck below headline | H1 “Built to Move. Driven by Excellence.”; Abu Dhabi label; short verified copy; Quote and Explore Services CTAs; immediate text, no blocking loader |
| 02 Trust strip | Floating white glass panel at hero boundary; four columns desktop, two mobile | Light transport, heavy transport, Abu Dhabi base, direct inquiries; replace with numerical stats only when verified |
| 03 About | White editorial split, text left, real fleet image right; subtle green light | Company introduction, mission, link to About; staggered reveal |
| 04 Services | Light green-tinted background; 2–3 column asymmetric card grid | Real photos, category labels, descriptions, detail links; hover image scale max 1.04; confirmed services only |
| 05 Fleet | Dark studio showcase with large vehicle image/3D and glass spec panel | Category selector, accessible 360 controls when model exists, verified vehicle specifications, CTA |
| 06 Industries | White editorial grid of industries | Approved sectors only; no unsupported claims |
| 07 Coverage | Light map panel with green route lines | Verified regions, static accessible area list; illustrative network clearly labeled, not live tracking |
| 08 Safety | Split photo + checklist, green highlights | Approved safety procedures/certificates only; link to safety page |
| 09 Projects | Full-bleed image-led editorial cards | Real approved projects; hide if unavailable |
| 10 Gallery | Responsive masonry-style grid with accessible lightbox | Real trucks and media; keyboard navigation, captions, video controls |
| 11 Why M.A.K | Light luminous section, compact icon cards | Approved differentiators, no unverified guarantees |
| 12 Testimonials | Calm white section | Publish only authentic authorized reviews; omit if none |
| 13 Quote CTA | Dark road image with opaque gradient overlay and glass form or CTA panel | Start inquiry, call, optional WhatsApp; no automatic pricing |
| 14 Footer | Dark green surface | Verified contact and legal links |

### Hero composition and motion
Desktop use 5/7 text/visual split with subject occupying right 55–65%; keep headline within left safe area. Camera front three-quarter truck angle, correct perspective, floor contact shadows, neutral white paint if not actual branded vehicle; avoid fake fleet photography. Scene timeline: 0–300ms text visible; 300–900ms gentle truck reveal; scroll through first 1–1.5 viewports changes camera slightly and fades into next section. No forced scroll hijack, no splash blocking navigation, no autoplay sound. Mobile use optimized poster or short video with text above; use 3D only on capable devices. Hero copy must be readable before WebGL initializes.

## 6. Individual page specifications
| Page | Required sections and interaction |
|---|---|
| About | Compact cinematic banner, verified history, mission/vision approved by client, real company images, CTA. Timeline only if dates verified. |
| Services index | Intro, category cards, optional client-side filters when enough services exist, comparison of approved capabilities, CTA. |
| Service detail | Breadcrumb, unique H1, real imagery, overview, suitable cargo, vehicle types, operational limits, process, relevant FAQ, related services, preselected quote link. |
| Fleet | Vehicle category tabs, responsive image grid or one 3D viewer, approved capacity/dimensions only; no vehicle availability claims. |
| Industries | Industry cards and use cases; label proposed use cases as such until approved; relevant services links. |
| Projects | Filterable approved case studies, project detail overlay or route, verified scope and result, image captions. Hide until content exists. |
| Gallery | Photo/video tabs, lazy-loaded thumbnails, accessible lightbox, keyboard arrows and Escape, no auto-playing sound. |
| Safety | Approved procedures, maintenance and training descriptions, downloadable verified documents only with permission. |
| Quote | Two-step form (transport details, contact details), clear progress, review and send, direct phone fallback. |
| Contact | Contact cards, tap-to-call, email, optional confirmed WhatsApp, exact office map only after verification; otherwise Abu Dhabi city text. |
| Privacy/Terms | Plain readable layout, actual processing/retention and inquiry terms; owner/legal review before publication. |
| 404/Error | Brand illustration or static truck image, clear recovery links, no dead end. |

### Services content model
Confirmed categories from letterhead: light truck transportation, heavy truck transportation. Candidate categories requiring approval: flatbed, low-bed/heavy equipment, container, construction logistics, fleet rental and corporate cargo. Each service: id, slug, locale title, description, hero asset, details, approved cargo types, limitations, FAQ, published boolean. No fictional prices, guarantees or capacity figures.

## 7. Quote/contact specification
Fields: service (required), pickup (required), destination (required), cargo description (required), weight/unit (optional positive numeric), dimensions (optional), requested date (optional, UAE local calendar date), name (required), company (optional), phone (required), email (optional valid), notes (optional), privacy acknowledgement as appropriate. No sensitive ID or payment information. Default country code +971 but accept international numbers. Validate on client and server, show inline translated errors, preserve values when network fails, prevent double-submit, display success only after provider accepts message; do not claim recipient read it. Optional contact form: name, contact, subject, message. Do not collect unnecessary data.

Flow: user enters details → server validates and verifies anti-spam → email provider sends to approved company mailbox → success reference/confirmation → staff manually contacts customer. No account or database. On failure show retry and click-to-call fallback. An optional explicit WhatsApp button opens a user-initiated prefilled message to a verified number; never imply automatically sent. Avoid sending personal details in analytics or URL query strings except intentional WhatsApp handoff after user review.

API POST `/api/quote`, `/api/contact`; JSON schema via Zod, bounded body size, allowlisted service values, normalized phone, escaped email content, no user-controlled recipient/from, optional validated reply-to, origin checks, server-side CAPTCHA verification, distributed rate limit via hosting or managed service, timeout and safe errors. Return 200 accepted, 400 validation, 429 rate limit, 503 temporary failure. Configure verified sending domain, SPF/DKIM and appropriate DMARC; test inbox delivery. No private keys in browser. No persistent application database; provider logs/email retention must be disclosed and approved. If robust deduplication is needed, use provider-supported idempotency where available or a short-lived managed key store, not an admin portal.

## 8. 3D asset and cinematic production
- Use licensed/owner-provided GLB/glTF truck with correct axle count, wheel alignment, scale, chassis, cab and trailer geometry; verify against reference photos. Do not substitute crude cubes for production assets. If no appropriate model exists, ship high-quality licensed static photo/video fallback instead of claiming real 3D.
- Blender: meters, apply transforms, origin at ground center, separate wheel meshes if animation needed, correct normals, bake materials, PBR roughness/metallic, real proportions, export GLB; check textures and license.
- React Three Fiber + Drei: client-only lazy loading, Suspense fallback, bounded camera/orbit controls, shadow plane, HDRI licensed environment, restrained directional lighting, adaptive DPR 1–1.5, demand rendering when idle, pause offscreen, dispose resources.
- Use one active WebGL canvas at a time on homepage; reuse poster in other sections. Target compressed model <=3MB where quality permits, 1K–2K textures, mesh compression and KTX2 where supported. Verify WebGL unavailable/context loss fallback. Do not render hidden scenes continuously.
- For video use short muted loop, playsInline, poster, no audio autoplay; respect reduced motion and data saver. Never preload full video plus full 3D simultaneously. Motion storyboard must remain meaningful without animation.
- GSAP ScrollTrigger: only hero storytelling and selected editorial reveals; use transforms/opacity, cleanup on unmount, matchMedia for breakpoints/reduced motion. Motion library for dialogs and simple UI only if needed; prefer CSS for buttons. Lenis optional and disabled for keyboard/reduced motion if it degrades native behavior; no scroll hijacking.
- Interaction timing: buttons 150–220ms, cards 220–320ms, reveals 400–650ms, scene transitions 600–1000ms. Avoid endless decorative animations. Provide pause for persistent motion where applicable.

## 9. Responsive and accessibility rules
Breakpoints 320–479, 480–767, 768–1023, 1024–1439, 1440–1919, 1920+. Test actual 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560. No horizontal overflow; use min-width:0, responsive media, CSS grid auto-fit and clamp. Mobile single-column cards; tablet 2; desktop 3–4 as appropriate. Preserve content order and visibility. No fixed-height text boxes. Support 200% zoom, keyboard navigation, skip link, landmarks, semantic headings, descriptive alt text, captions/transcripts where needed, form labels, aria-live status, focus management, reduced motion and touch targets. Target WCAG 2.2 AA; do not claim compliance without audit. Arabic RTL with dir=rtl, logical spacing, mirrored directional icons, phone/email kept LTR, human-reviewed translations. Avoid automatic translation of legal/company names without approval.

## 10. Technical architecture and stack
Next.js App Router + React + TypeScript strict + Tailwind CSS/CSS variables; next-intl for locale; Zod validation; server route handlers; email provider such as Resend; Cloudflare Turnstile; GSAP and React Three Fiber/Drei selectively; Playwright, Vitest, ESLint and accessibility checks. Deploy Vercel or compatible Next.js host with HTTPS, Cloudflare DNS optional. Use compatible stable package versions, lockfile, supported Node LTS, and check current official documentation during implementation. No Supabase or auth required. Use static generation/server components for public content; isolate client components for interaction and 3D. Store editable content in typed locale JSON/TS files, not a dashboard. No secrets in public code.

```text
mak-general-transport/
  public/{brand,images,videos,models,textures,documents}/
  src/
    app/
      [locale]/
        layout.tsx
        page.tsx
        about/page.tsx
        services/page.tsx
        services/[slug]/page.tsx
        fleet/page.tsx
        industries/page.tsx
        projects/page.tsx
        gallery/page.tsx
        safety/page.tsx
        quote/page.tsx
        contact/page.tsx
        privacy/page.tsx
        terms/page.tsx
      api/quote/route.ts
      api/contact/route.ts
      sitemap.ts
      robots.ts
    components/{layout,ui,sections,forms,three,animation,seo}/
    data/{company,services,fleet,projects,industries}.ts
    i18n/{routing,request}.ts
    lib/{validation,email,rate-limit,security,assets}.ts
    styles/{globals,tokens}.css
    types/
  messages/{en,ar}.json
  tests/{unit,e2e}/
  .env.example
  package.json
  README.md
  ASSET-LICENSES.md
```
Environment variables: SITE_URL, QUOTE_RECIPIENT_EMAIL, CONTACT_RECIPIENT_EMAIL, EMAIL_FROM, RESEND_API_KEY, TURNSTILE_SECRET_KEY, NEXT_PUBLIC_TURNSTILE_SITE_KEY; optional approved analytics ID and WhatsApp number. Validate required server config at runtime/build as appropriate. Never commit .env.local. Use locale middleware/proxy according to chosen Next.js version. Set clear production/staging configuration.

## 11. SEO, performance and security
- Unique localized titles, descriptions, canonical URLs, hreflang en/ar/x-default, sitemap published routes only, robots, Open Graph, Twitter cards, valid Organization/LocalBusiness schema with verified fields only; no fabricated aggregate ratings. Service pages target relevant UAE terms naturally. Verify Search Console and submit sitemap. Do not promise search ranking.
- Core Web Vitals targets at 75th percentile when field data exists: LCP <=2.5s, INP <=200ms, CLS <=0.1. Lighthouse mobile performance >=90 on representative pages as lab target, not guaranteed. Initial route JS budget target <=250KB compressed excluding deferred 3D; hero poster <=250KB where visual quality permits. Use AVIF/WebP responsive sizes, preload only actual LCP asset, reserve dimensions, lazy-load below fold, cache immutable media, self-host fonts. Test on throttled midrange mobile, not just local desktop.
- HTTPS, CSP tailored to necessary third parties, HSTS once deployment verified, referrer policy, frame restrictions, permissions policy, no unsafe HTML, dependency audit, input validation and rate limiting. Avoid logging personal data. Separate staging from production; staging noindex. Analytics optional, minimal, consent according to applicable rules; never capture quote field values. Obtain UAE privacy/legal review rather than assuming compliance.

## 12. QA and acceptance criteria
| Area | Pass condition |
|---|---|
| Branding | Logo undistorted, green/red/white consistent, no unapproved company facts |
| Visual quality | Consistent grid, hierarchy, real imagery, controlled glass/lighting, no overlaps or low-contrast text |
| Navigation | Every published route/link works, correct locale, mobile drawer keyboard-safe |
| Forms | Valid inquiry sends to verified inbox; invalid/spam blocked; retry and success states accurate; no duplicate from rapid clicks |
| Responsive | All listed viewports and RTL pass, no horizontal overflow, 200% zoom usable |
| 3D | Correct geometry, no clipping, graceful no-WebGL fallback, reduced motion and offscreen pause |
| Accessibility | Automated axe scan plus manual keyboard, screen reader, contrast and touch checks |
| Performance | Record mobile/desktop Lighthouse and CWV lab measurements; explain any misses and optimize |
| Security | Secrets server-only, no PII analytics, provider config verified, headers tested |
| SEO | Metadata, canonical, alternate locales, sitemap, noindex staging, verified schema |
| Browser | Chrome, Edge, Firefox, Safari; iOS Safari and Android Chrome tested where available |
| Build | Typecheck, lint, unit tests, E2E and production build pass; report actual commands/results |

Manual QA: check every button, icon, nav link, footer, form state, image crop, Arabic text, animation cleanup, slow network, offline/retry, provider failures, missing media, browser back/forward, zoom and mobile orientation. No claims of tests passing unless run. No dummy data presented as real.

## 13. Implementation sequence (coding agent execution order)
1. Inspect repository and assets; preserve existing code; establish package versions and config. Create brand tokens and approved content manifest. List unknowns and use clearly marked development-only placeholders.
2. Build route shell, localization, header/footer, typography, grid and reusable UI states. Implement light/dark glass surfaces and accessibility baseline.
3. Build homepage as static editorial layout first; verify mobile and RTL before animation.
4. Implement all public pages with shared components; publish only approved data. Create 404/error states.
5. Implement quote/contact validation, server handlers, email templates, CAPTCHA, rate limit and fallback contact links. Test with sandbox mailbox, not real customer data.
6. Add licensed real imagery and optional optimized 3D, then selective motion. Validate geometry and fallback; remove unsupported visual claims.
7. Add SEO, privacy controls, headers and performance optimization; test production build.
8. Run full QA matrix, fix issues, document remaining blockers, deploy staging, obtain client sign-off, configure production domain/email and launch. Provide README and handover instructions for editing typed content and replacing assets. No dashboard.

## 14. Client asset and approval checklist
- Original logo SVG/PNG, approved brand colors and Arabic legal name; trade license verification (do not publish private details without permission).
- Exact office address, working hours, verified phone/WhatsApp, preferred email recipient, domain ownership.
- Approved service list, fleet categories/specifications, operational areas, history, mission and safety claims.
- Original vehicle photographs/video, optional licensed 3D assets, projects and testimonial permissions.
- English/Arabic copy approval, privacy/terms approval, email sending domain access, production hosting access and analytics consent decision.
- Obtain rights for every font, stock image, HDRI, model and video; maintain ASSET-LICENSES.md. Hide unapproved sections in production.

## 15. Developer handover / master instruction
Implement this as a complete production-oriented website, not a mockup. Use real route navigation and working inquiry flows. Do not add admin, login, database, tracking or payments. Make the interface premium through typography, spacing, composition, transparent glass layers, subtle light and accurate media rather than excessive effects. Start with an accessible static foundation; progressively enhance with cinematic 3D. Preserve original company identity. Never fabricate company details or use unlicensed assets. If required assets/configuration are missing, deliver functional fallbacks and explicitly list what remains. Do not expose placeholders in production. Run actual checks and report failures honestly. Deliver source code, lockfile, .env.example, asset register, deployment guide and QA report. The website is complete only when approved content, working inquiry delivery, responsive design, security and accessibility acceptance checks are satisfied.

### Definition of done
A visually cohesive, bilingual public corporate site with no admin dashboard, no broken interactions, correctly configured inquiry delivery, responsive glass/lightmorphism design, optimized media, graceful 3D fallbacks, accurate company information and documented build/test/deployment steps. This blueprint is a proposed design and engineering specification, not a completed implementation or certification of company facts.
