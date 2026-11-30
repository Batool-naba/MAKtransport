# M.A.K GENERAL TRANSPORT — Master Plan (A to Z)

**Abu Dhabi, UAE** · Cinematic 3D Corporate Website (No Admin Dashboard)
**Tagline:** *Built to Move. Driven by Excellence.*
**Concept:** Awwwards-style, glassmorphism + light-morphism, premium 3D transportation experience, with direct quotation inquiry (Email + WhatsApp).

---

## 0. Project Summary

| Item | Detail |
|---|---|
| Purpose | Branding, services showcase, customer inquiry generation |
| Languages | English + Arabic (RTL support) |
| Pages | 13 (list in section 2) |
| Backend | Sirf 2 lightweight API routes (`/api/quote`, `/api/contact`), koi database nahi |
| Hosting | Vercel + Cloudflare |
| Not included | Admin/customer dashboard, login, payments, GPS tracking, CRM, booking system |

**Rule:** Koi bhi number, certification, client name, testimonial ya truck model **client se verify hone ke baad hi** website par aayega. Pehle placeholder, phir real data.

---

## 1. Brand Identity & Color System

Company ke original **Green + Red + White** ko base banaya hai. Green = primary (trust, movement), Red = accent/CTA (energy, urgency), White = clean/premium surface. Dark sections ke liye deep green-black use hoga taake 3D truck aur glass effects pop karein.

> **Note:** Neeche ke hex codes proposed hain. Client ke logo se exact green aur red eyedropper se match karke final karna hai.

### 1.1 Core palette

| Token | Hex | Use |
|---|---|---|
| `--mak-green-500` | `#0B8A4B` | Primary brand green |
| `--mak-green-400` | `#17B26A` | Hover, glow, highlights |
| `--mak-green-700` | `#066233` | Pressed state, dark accents |
| `--mak-green-950` | `#04140D` | Dark section background (deep green-black) |
| `--mak-red-500` | `#D7263D` | Primary CTA / accent red |
| `--mak-red-400` | `#F0475C` | CTA hover, glow |
| `--mak-red-700` | `#A3121F` | CTA pressed |
| `--mak-white` | `#FFFFFF` | Light surfaces |
| `--mak-snow` | `#F5F8F6` | Light section background (greenish white) |
| `--mak-ink` | `#0A1410` | Main text on light |
| `--mak-mist` | `#9DB0A6` | Secondary text |
| `--mak-line` | `rgba(255,255,255,0.14)` | Glass borders (dark) |

### 1.2 Gradients

```css
--grad-brand:   linear-gradient(135deg, #0B8A4B 0%, #17B26A 100%);
--grad-cta:     linear-gradient(135deg, #D7263D 0%, #F0475C 100%);
--grad-night:   radial-gradient(120% 120% at 20% 0%, #0E3B26 0%, #04140D 60%, #020806 100%);
--grad-sunset:  linear-gradient(180deg, #04140D 0%, #3a1a14 55%, #D7263D 120%); /* Scene 05 */
--grad-glow-g:  radial-gradient(circle, rgba(23,178,106,.45), transparent 70%);
--grad-glow-r:  radial-gradient(circle, rgba(240,71,92,.40), transparent 70%);
```

### 1.3 Color usage ratio (60-30-10)

- **60%** White/Snow (light sections) ya Deep Green-Black (dark sections)
- **30%** Brand Green
- **10%** Red (sirf CTA, badges, important highlights)

Red ko zyada use mat karna, warna premium feel khatam ho jata hai.

---

## 2. Final Pages

| # | Page | Route | Key features |
|---|---|---|---|
| 1 | Home | `/` | Cinematic 3D truck, scroll story, company overview |
| 2 | About Us | `/about` | History, mission, vision, values |
| 3 | Services | `/services` | Interactive glass service cards |
| 4 | Service Details | `/services/[slug]` | Har service ka dedicated page |
| 5 | Our Fleet | `/fleet` | Interactive 3D trucks + specs |
| 6 | Industries | `/industries` | Industries served |
| 7 | Our Projects | `/projects` | Completed projects |
| 8 | Safety & Quality | `/safety` | Standards, certifications |
| 9 | Gallery | `/gallery` | Photos + videos, lightbox |
| 10 | Request a Quote | `/quote` | Multi-step glass form |
| 11 | Contact Us | `/contact` | WhatsApp, call, email, Google Maps |
| 12 | Privacy Policy | `/privacy` | Data privacy |
| 13 | Terms & Conditions | `/terms` | Website terms |

Sab routes `[locale]` ke andar: `/en/...` aur `/ar/...`.

---

## 3. UI Design System — Glassmorphism + Light-morphism

### 3.1 Design philosophy

Do "modes" ek hi site mein, scroll ke saath smoothly transition hote hain:

1. **Dark Glass (Night Mode sections):** Deep green-black background, glowing 3D truck, frosted glass cards jin par light border aur soft glow ho. Hero, Fleet, Network, Cinematic Ending isi mode mein.
2. **Light Glass / Light-morphism (Day Mode sections):** White/snow background, soft green-tinted glass, subtle shadows, bohat clean. About, Services, Industries, Why Choose, Testimonials, Quote isi mode mein.

Transition: scroll par background color gradually blend hota hai (ScrollTrigger se), jisse "dark ↔ light" cinematic lage, jhatka na lage.

### 3.2 Glass surface recipes (copy-paste ready)

**Dark glass card**
```css
.glass-dark {
  background: linear-gradient(135deg, rgba(255,255,255,.10), rgba(255,255,255,.03));
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  border: 1px solid rgba(255,255,255,.14);
  border-radius: 24px;
  box-shadow:
    0 8px 32px rgba(0,0,0,.45),
    inset 0 1px 0 rgba(255,255,255,.18);
}
```

**Light glass card (light-morphism)**
```css
.glass-light {
  background: linear-gradient(135deg, rgba(255,255,255,.85), rgba(255,255,255,.55));
  backdrop-filter: blur(20px) saturate(140%);
  -webkit-backdrop-filter: blur(20px) saturate(140%);
  border: 1px solid rgba(255,255,255,.9);
  border-radius: 24px;
  box-shadow:
    0 10px 40px rgba(11,138,75,.10),
    0 2px 6px rgba(10,20,16,.06),
    inset 0 1px 0 #fff;
}
```

**Green-tinted glass (brand glass)**
```css
.glass-green {
  background: linear-gradient(135deg, rgba(23,178,106,.22), rgba(11,138,75,.08));
  backdrop-filter: blur(16px);
  border: 1px solid rgba(23,178,106,.35);
  box-shadow: 0 0 40px rgba(23,178,106,.18);
}
```

**Red CTA glass button**
```css
.btn-cta {
  background: var(--grad-cta);
  color: #fff;
  border-radius: 999px;
  padding: 16px 32px;
  box-shadow: 0 10px 30px rgba(215,38,61,.45), inset 0 1px 0 rgba(255,255,255,.35);
}
.btn-cta:hover { box-shadow: 0 14px 44px rgba(240,71,92,.6); transform: translateY(-2px); }
```

### 3.3 Glass rules (taake ugly na lage)

- Blur 14–24px; isse zyada heavy performance kharab karta hai.
- Glass ke peeche **hamesha kuch interesting** ho (3D truck, gradient blob, map), warna blur ka effect dikhta hi nahi.
- Border 1px semi-transparent white **zaroori** hai; yehi glass ko "edge" deta hai.
- Inner top highlight (`inset 0 1px 0`) lagana.
- Text contrast **WCAG AA (4.5:1)** maintain karna. Light glass par dark text, dark glass par white text.
- Ek screen par 3–5 se zyada overlapping glass layers nahi.
- Mobile par blur kam (10–12px) karna aur layers kam rakhna.
- `@supports not (backdrop-filter)` fallback: solid semi-opaque color.

### 3.4 Typography

| Role | Font (proposed) | Notes |
|---|---|---|
| Display / Headings (EN) | **Space Grotesk** ya **Sora** | Bold, modern, wide |
| Body (EN) | **Inter** | Clean readability |
| Arabic (all) | **IBM Plex Sans Arabic** ya **Cairo / Tajawal** | RTL friendly, premium |
| Numbers/Stats | Space Grotesk, tabular nums | Animated counters |

Scale: `clamp()` based fluid typography. Hero H1: `clamp(2.8rem, 7vw, 7rem)`.
Animated typography: line-by-line mask reveal (GSAP SplitText ya manual split), letter-spacing animation on scroll.

### 3.5 Spacing, radius, elevation

- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Radius: cards `24px`, buttons `999px` (pill), inputs `16px`, large containers `32px`.
- Container max-width `1280px`, hero full-bleed.
- Grid: 12-col desktop, 4-col mobile.
- Elevation: 3 levels (flat glass, raised glass, floating glass) — sirf shadow + blur difference se.

### 3.6 Component library

| Component | Description |
|---|---|
| **Glass Navbar** | Floating pill-shape, transparent on top, blur badh jata hai scroll par; logo, links, language switcher (EN/ع), red "Request a Quote" button |
| **Mobile Menu** | Full-screen dark glass overlay, large staggered links |
| **Magnetic Button** | Cursor ke paas aane par button halka sa kheenchta hai (GSAP quickTo) |
| **Service Card** | Glass card, hover par tilt (3D perspective), green glow border, icon animate |
| **Stat Counter** | Glass tile, number count-up on view |
| **Fleet Card** | Truck thumbnail + specs chips, "Explore in 3D" button |
| **Industry Tile** | Image background + glass label, hover par image zoom |
| **Timeline** | About page ke liye vertical scroll timeline with truck icon moving |
| **Testimonial Slider** | Glass quote cards, drag/swipe |
| **Quote Form** | Multi-step glass form, progress bar, inline validation |
| **Map Panel** | Dark glass container, UAE SVG map, glowing route lines |
| **Lightbox** | Gallery ke liye blur backdrop |
| **Toast / Success** | Form submit hone par glass toast + confetti-free subtle check animation |
| **Footer** | Dark glass, 4 columns, giant outlined "M.A.K" typography |
| **Custom Cursor** | Small dot + ring, links par expand (desktop only) |
| **Page Loader** | Truck headlights on hone wala intro (max 2s) |

### 3.7 Interaction & micro-animations

- Magnetic buttons, premium hover (shine sweep on glass, glow follow cursor).
- Card tilt (max 8°) with glare highlight.
- Image reveal: clip-path wipe on scroll.
- Smooth page transitions: green panel wipe ya fade+blur.
- Parallax layers: background gradient blobs slow, foreground fast.
- Text mask reveal on every H2.
- Stats count-up.
- `prefers-reduced-motion` par sab heavy animation off.

### 3.8 Iconography & imagery

- Icons: **Lucide** ya **Phosphor** (duotone), stroke 1.5px, brand green.
- Photography: dark, high-contrast, real company photos (client se). Stock sirf temporary.
- Video: short looped muted clips (WebM/MP4, < 4MB each, poster image).

### 3.9 RTL (Arabic) design rules

- `dir="rtl"` on `<html>` for `ar`.
- Tailwind logical properties use karna (`ms-`, `me-`, `ps-`, `pe-`, `start`, `end`).
- Directional icons/arrows mirror karna.
- Truck ka 3D travel direction Arabic mein right→left (optional, cinematic touch).
- Arabic font weight/line-height alag tune karna (line-height thoda zyada).
- Phone numbers aur Latin brand name LTR hi rahenge.

---

## 4. Homepage — Section by Section Wireframe

| # | Section | Mode | Layout & visuals |
|---|---|---|---|
| 01 | **Premium Navigation** | Transparent → glass | Logo left, links center, EN/ع switcher, red Quote button right |
| 02 | **Cinematic 3D Hero** | Dark | Fullscreen canvas: truck in dark env, headlights ON, slow camera dolly. H1 "Built to Move. Driven by Excellence." Two CTAs: *Request a Quote* (red), *Explore Our Fleet* (glass). Scroll hint |
| 03 | **Company Achievements** | Dark → Light | 4 glass stat tiles overlapping hero bottom: counters (verified values only) |
| 04 | **About M.A.K** | Light | Left: story text with mask reveal. Right: parallax image stack + glass floating badge ("Abu Dhabi, UAE") |
| 05 | **Transportation Services** | Light | Grid of interactive glass cards (icon, title, short line, arrow). Hover tilt + green glow. Link to detail pages |
| 06 | **3D Fleet Experience** | Dark | Pinned section; user drags to rotate 360°, zoom, switch truck type via glass tabs; spec panel (glass) beside it |
| 07 | **Industries We Serve** | Light | Horizontal scroll of image tiles with glass labels |
| 08 | **Transportation Network** | Dark | Animated UAE map; glowing route lines between verified service areas; glass legend |
| 09 | **Safety & Reliability** | Light | Left list of standards, right large glass card with certifications (verified only) |
| 10 | **Projects & Gallery** | Dark | Cinematic image/video showcase, masonry + lightbox |
| 11 | **Why Choose M.A.K** | Light | 6 glass feature tiles with icons |
| 12 | **Client Testimonials** | Light | Glass quote slider (verified only; otherwise hide section) |
| 13 | **Request a Quote** | Cinematic sunset | Sunset highway background, glass form card, red submit |
| 14 | **Premium Footer** | Dark | Contact, links, social, giant brand type, copyright |

---

## 5. Cinematic 3D Scroll Story

Ek single pinned `<Canvas>` home page par; scroll progress (GSAP ScrollTrigger + Lenis) camera aur truck ko drive karta hai.

| Scene | Scroll range | What happens | Tech notes |
|---|---|---|---|
| **01 Truck Reveal** | 0–15% | Dark environment, headlights fade ON (emissive + spotlight cone), camera low-angle push-in, H1 mask reveal | `SpotLight`, volumetric fake via cone mesh + bloom |
| **02 Transportation Journey** | 15–40% | Truck highway par move karta hai (road texture scrolling + wheels rotating), company intro text glass cards appear | Road = looping texture offset, wheel rotation = scroll based |
| **03 Fleet Exploration** | 40–60% | Camera orbit settle; `OrbitControls` enable; user rotate/zoom; hotspots (glass tooltips) | Drei `OrbitControls`, `Html` hotspots, limits on polar angle |
| **04 Transportation Network** | 60–80% | Camera pull-up to top-down; UAE map with glowing routes; trucks icons travel along routes | SVG/GeoJSON map ya 3D plane + animated line shader |
| **05 Cinematic Ending** | 80–100% | Sunset highway, truck drives toward horizon, tagline + *Request a Quote* | Gradient sky shader, lens flare, bloom, vignette |

### 3D quality checklist

- Model: Blender mein modeled/optimized, **GLB with Draco + KTX2 textures**, target **< 5–8 MB** per truck.
- PBR materials: paint (clearcoat), glass, rubber, chrome, emissive headlights/taillights.
- Lighting: HDRI environment (low-res 1k–2k), key + rim lights, soft contact shadows (`ContactShadows` / baked AO).
- Reflections: environment map + `MeshReflectorMaterial` on road (mobile par off).
- Postprocessing: Bloom (headlights), subtle vignette, optional DOF. Mobile par minimal.
- Wheels rotation + headlight flicker-in animation.
- **Loader:** progress bar, `useProgress` from Drei, poster fallback image.
- **Fallbacks:**
  - Low-end/mobile → lower DPR (`dpr={[1,1.5]}`), no postprocessing, simplified lights.
  - No WebGL → static hero image/video.
  - `prefers-reduced-motion` → static pose, no auto camera moves.

> **Zaroori:** Real truck model client ke fleet ke mutabiq hona chahiye. Agar real trucks ka 3D scan/CAD nahi hai, to Blender mein generic premium truck banega aur client ke colors/branding/livery lagayenge. Fleet page par "illustrative model" disclaimer ya real photos ke saath combine karna.

---

## 6. Page-by-Page Details

### 6.1 Home
Section 4 mein pura layout diya hai.

### 6.2 About Us
- Hero: light glass header with parallax truck photo.
- Company story (timeline: founding → growth, **dates client se**).
- Mission / Vision / Values: 3 glass cards.
- Leadership message (optional, agar client chahe).
- Numbers strip.
- CTA: Contact / Quote.

### 6.3 Services
- Intro + filter chips.
- Grid of glass service cards. Possible services (client confirm karega):
  - Heavy-duty cargo transportation
  - Flatbed / lowbed transport
  - Container transportation
  - Equipment & machinery moving
  - Construction material transport
  - Inter-emirate / local logistics
  - Dedicated transport contracts
- Har card → `/services/[slug]`.

### 6.4 Service Details (template)
- Hero (service title + image).
- Overview, what's included, suitable cargo, truck types used.
- Process steps (4–5 steps, animated).
- FAQs (accordion).
- Related services.
- Sticky glass CTA bar: *Request a Quote for this service* (service pre-selected in form).

### 6.5 Our Fleet
- Interactive 3D viewer (rotate/zoom/hotspots).
- Truck type tabs.
- Spec table per vehicle (capacity, dimensions, use cases) — **client verified**.
- Gallery of real fleet photos.
- CTA.

### 6.6 Industries
- Tiles: Construction, Oil & Gas, Manufacturing, Retail/FMCG, Ports & Logistics, Infrastructure, etc. (**client confirm**).
- Click → expandable glass panel with how M.A.K serves them.

### 6.7 Our Projects
- Project cards (title, client type, route, cargo, outcome).
- Filter by industry/service.
- Case study modal or detail view with images.

### 6.8 Safety & Quality
- Safety policy overview.
- Certifications grid (logos/PDFs from `public/documents`, **sirf verified**).
- Driver training, vehicle maintenance, insurance, HSE practices.
- Downloadable documents.

### 6.9 Gallery
- Masonry grid, photo + video filters.
- Lightbox with keyboard navigation.
- Lazy loading, blur-up placeholders.

### 6.10 Request a Quote
Multi-step glass form (details in section 7).

### 6.11 Contact Us
- Glass cards: Call, WhatsApp, Email, Address, Working hours.
- Google Maps embed (dark-styled, lazy loaded on click for privacy/performance).
- Simple contact form → `/api/contact`.

### 6.12 Privacy Policy / 6.13 Terms & Conditions
- Clean readable layout, table of contents, last-updated date.
- Content legal review ke baad (template draft pehle).
- Privacy policy mein clearly likhna: form data sirf quotation ke liye, email/WhatsApp se jaata hai, Turnstile/Resend/analytics ka mention.

---

## 7. Quotation System (No Dashboard)

### 7.1 Flow

1. Customer `/quote` kholta hai (ya service page se pre-filled).
2. **Step 1 — Service:** transportation service select.
3. **Step 2 — Shipment:** pickup location, destination, cargo type, weight, (optional) dimensions, preferred date.
4. **Step 3 — Contact:** name, company, phone (with country code), email, notes.
5. Turnstile verification (invisible/managed).
6. Submit → client-side Zod validation → `POST /api/quote`.
7. Server: re-validate (Zod) → Turnstile verify → rate limit → **Resend** se company email → success response.
8. Success screen: "Thank you" + optional button **"Send via WhatsApp"** jo pre-filled `wa.me` link kholta hai (same details).
9. Company directly customer ko contact karti hai.

### 7.2 Form fields

| Field | Type | Validation |
|---|---|---|
| Service | select | required |
| Pickup location | text | required, 2–120 chars |
| Destination | text | required, 2–120 chars |
| Cargo type | text/select | required |
| Weight | number + unit (kg/ton) | required, > 0 |
| Dimensions | text | optional |
| Preferred date | date | optional, not past |
| Name | text | required |
| Company | text | optional |
| Phone | tel | required, E.164 style |
| Email | email | required |
| Message | textarea | optional, max 1000 |
| Consent checkbox | checkbox | required (Privacy link) |
| Honeypot | hidden | must be empty |

### 7.3 API design

```
POST /api/quote
 ├─ parse JSON
 ├─ Zod validate
 ├─ honeypot check
 ├─ Turnstile siteverify
 ├─ rate limit (IP, e.g. 5 req / 10 min)
 ├─ Resend.emails.send → COMPANY_EMAIL (+ optional customer auto-reply)
 └─ return { ok: true }
```

- Errors generic rakhna (internals leak nahi).
- Email content HTML-escaped (injection se bachne ke liye).
- Secrets sirf server env mein.

### 7.4 WhatsApp pre-filled message

```
https://wa.me/<COMPANY_WHATSAPP_NUMBER>?text=<encodeURIComponent(message)>
```
Message template: service, pickup, destination, cargo, weight, name, phone. Floating WhatsApp button har page par (glass, green).

---

## 8. Tech Stack

| Technology | Purpose |
|---|---|
| Next.js (App Router) | Framework, SSG/ISR, API routes |
| React + TypeScript | UI, type safety |
| Tailwind CSS | Design tokens, responsive, RTL logical utilities |
| Three.js + React Three Fiber + Drei | 3D rendering, controls, environment |
| @react-three/postprocessing | Bloom, vignette |
| GSAP + ScrollTrigger | Cinematic scroll animations |
| Lenis | Smooth scroll |
| Motion (Framer Motion) | UI animations, page transitions |
| Blender | Truck modeling, export GLB |
| gltf-transform / gltfpack | Draco + texture compression |
| next-intl | EN/AR i18n |
| Zod + React Hook Form | Validation |
| Resend | Email delivery |
| Cloudflare Turnstile | Spam protection |
| Vercel + Cloudflare | Hosting, DNS, WAF |
| Playwright | E2E tests |
| ESLint + Prettier | Code quality |

**Data:** `src/data/*.ts` (services, fleet, company) + `messages/en.json`, `messages/ar.json`. Database ki zaroorat nahi.

---

## 9. Folder Structure

```
mak-general-transport/
├── public/
│   ├── models/            # truck.glb (Draco compressed), variants
│   ├── images/
│   ├── videos/
│   ├── textures/          # road, HDRI (small), KTX2
│   ├── logos/
│   └── documents/         # verified certificates (PDF)
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── about/
│   │   │   ├── services/ (+ [slug]/)
│   │   │   ├── fleet/
│   │   │   ├── industries/
│   │   │   ├── projects/
│   │   │   ├── safety/
│   │   │   ├── gallery/
│   │   │   ├── quote/
│   │   │   ├── contact/
│   │   │   ├── privacy/
│   │   │   └── terms/
│   │   └── api/
│   │       ├── quote/route.ts
│   │       └── contact/route.ts
│   ├── components/
│   │   ├── layout/        # Navbar, Footer, LangSwitcher, WhatsAppFab
│   │   ├── sections/      # Hero, Stats, About, Services, Fleet3D, Network, ...
│   │   ├── animations/    # MagneticButton, TextReveal, Parallax, PageTransition
│   │   ├── three/         # Truck, Road, Scene, CameraRig, Lights, Effects
│   │   ├── forms/         # QuoteForm, ContactForm, steps
│   │   └── ui/            # GlassCard, Button, Input, Accordion, Modal
│   ├── data/              # services.ts, fleet.ts, company.ts, industries.ts
│   ├── hooks/             # useScrollProgress, useMediaQuery, useReducedMotion
│   ├── lib/               # email.ts, turnstile.ts, rateLimit.ts, whatsapp.ts, schemas.ts
│   ├── i18n/              # routing, request config
│   └── styles/            # globals.css, tokens.css, glass.css
├── messages/              # en.json, ar.json
├── tests/                 # Playwright specs
├── .env.example
└── package.json
```

### `.env.example`
```
RESEND_API_KEY=
COMPANY_EMAIL=
COMPANY_WHATSAPP_NUMBER=
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
NEXT_PUBLIC_SITE_URL=
```

---

## 10. Performance Plan

3D + glass heavy hota hai, is liye performance planned honi chahiye.

| Area | Target / Action |
|---|---|
| Lighthouse (mobile) | Performance ≥ 80, Accessibility ≥ 95, SEO ≥ 95 |
| LCP | < 2.5s (hero poster image pehle, 3D baad mein load) |
| CLS | < 0.1 |
| 3D loading | `next/dynamic` + `ssr:false`, Canvas viewport mein aane par load |
| Models | Draco + KTX2, < 8 MB, preload poster |
| DPR | Max 1.5–2, adaptive (`PerformanceMonitor`) |
| Frameloop | `demand` jab canvas visible nahi |
| Images | `next/image`, AVIF/WebP, blur placeholder |
| Videos | Lazy, poster, compressed |
| Fonts | `next/font`, subset (Latin + Arabic), `display: swap` |
| JS | Code-splitting per route, GSAP plugins sirf jahan chahiye |
| Glass | Blur radius limit, mobile par kam layers |
| Caching | Static assets immutable cache via Vercel/Cloudflare |

**Mobile strategy:** Mobile par full cinematic ki jagah lighter version (kam postprocessing, kam geometry) ya pre-rendered video fallback.

---

## 11. SEO & Accessibility

### SEO
- Per-page metadata (title, description, OG image) EN + AR.
- `hreflang` alternates, canonical URLs.
- `sitemap.xml`, `robots.txt`.
- Structured data: `Organization`, `LocalBusiness` (Abu Dhabi), `Service`, `FAQPage`.
- Semantic HTML, proper H1 per page.
- Keywords (EN/AR): transport company Abu Dhabi, heavy transport UAE, trucking services UAE, etc.
- Google Business Profile link aur Maps embed.

### Accessibility
- Keyboard navigable, visible focus rings (green/red glow).
- ARIA labels on 3D controls; text alternative for 3D scene.
- Contrast AA on glass surfaces.
- `prefers-reduced-motion`, `prefers-color-scheme` aware.
- Form errors announce via `aria-live`.
- Alt text on all images (EN + AR).

---

## 12. Security

- HTTPS only, HSTS, Cloudflare WAF + bot protection.
- Security headers (CSP, X-Frame-Options, Referrer-Policy, Permissions-Policy) in `next.config`.
- Server-side validation (Zod) — client validation par bharosa nahi.
- Turnstile + honeypot + IP rate limit (Upstash/Vercel KV ya Cloudflare rules).
- Secrets sirf env variables mein, kabhi client bundle mein nahi.
- Email content sanitized/escaped.
- Google Maps/third-party embeds lazy + consent-aware.
- Dependencies audit (`npm audit`, Dependabot).
- Privacy: form data store nahi hota (sirf email); retention policy privacy page par.

---

## 13. Testing Plan (Playwright + manual)

| Test | Detail |
|---|---|
| Navigation | Sab 13 pages load, EN/AR switch |
| Quote form | Valid submit, invalid fields, honeypot, Turnstile fail, rate limit |
| WhatsApp link | Correct pre-filled text |
| RTL | Layout mirror, no overflow |
| Responsive | 360, 390, 768, 1024, 1440, 1920 widths |
| Browsers | Chrome, Safari (iOS + macOS), Firefox, Edge |
| 3D | Loads, fallback when WebGL disabled, low-end device |
| Performance | Lighthouse CI on Home, Fleet, Quote |
| Accessibility | axe-core automated + keyboard pass |
| Visual | Screenshot regression for key sections |

---

## 14. Development Roadmap (Phases)

| Phase | Work | Output |
|---|---|---|
| **P0 — Discovery** | Client se assets collect, logo exact colors, services, fleet list, certifications, contacts | Approved content & asset list |
| **P1 — Design** | Moodboard, UI kit (Figma), glass tokens, key page designs (Home, Fleet, Quote), EN+AR | Approved design |
| **P2 — 3D Assets** | Blender truck modeling, materials, livery, optimize GLB, test in R3F | `truck.glb` + variants |
| **P3 — Foundation** | Next.js setup, Tailwind tokens, i18n, layout, navbar/footer, glass components | Base project |
| **P4 — Home Experience** | Hero 3D, scroll scenes, sections 03–14 | Complete homepage |
| **P5 — Inner Pages** | About, Services (+details), Fleet, Industries, Projects, Safety, Gallery, Contact, Legal | All pages |
| **P6 — Quote System** | Form, API, Resend, Turnstile, WhatsApp | Working inquiry flow |
| **P7 — Polish** | Page transitions, micro-interactions, RTL fixes, performance tuning, SEO | Production-quality |
| **P8 — QA & Launch** | Playwright, cross-browser, client review, deploy Vercel + Cloudflare DNS | Live site |
| **P9 — Handover** | Content update guide (JSON/TS files), env guide, maintenance notes | Docs |

---

## 15. Content & Assets Checklist (Client se chahiye)

- [ ] Logo (SVG/AI, vector) + exact brand colors
- [ ] Company profile: history, mission, vision, values
- [ ] Verified stats (years, trucks, projects, clients)
- [ ] Service list with descriptions
- [ ] Fleet list: truck types, capacity, dimensions, photos (+ CAD/3D if any)
- [ ] Industries served
- [ ] Completed projects (with permission)
- [ ] Certifications/licenses/insurance (PDF) — verified
- [ ] Real photos + videos of fleet and operations
- [ ] Verified UAE operational areas (for map)
- [ ] Testimonials (written permission)
- [ ] Contact: phone, WhatsApp, email, address, Google Maps pin, working hours
- [ ] Social media links
- [ ] Arabic translation review by native speaker
- [ ] Domain access, company email for Resend
- [ ] Legal text review (Privacy, Terms)

---

## 16. Scope Checklist

**Included:** Premium corporate website · Realistic 3D animations · Cinematic scrolling · Fleet showcase · English & Arabic · Quotation form · WhatsApp integration · Email integration · Responsive design · SEO · Security · Performance optimization

**Not included:** Admin dashboard · Customer dashboard · Login/registration · Fleet management · Employee management · Online payments · Live GPS tracking · Booking management · CRM · Database portal

---

## 17. Risks & Mitigations

| Risk | Mitigation |
|---|---|
| 3D heavy hone se slow mobile | Adaptive quality, mobile lite mode, video fallback |
| Real truck model unavailable | Generic premium model + client livery; real photos in Fleet |
| Glass blur performance | Limit layers/radius, `will-change` carefully, fallback solid |
| Arabic RTL bugs | Logical CSS properties from day 1, native review |
| Unverified claims | Nothing published without client verification |
| Spam on form | Turnstile + honeypot + rate limit |
| Content updates without dashboard | Simple `data/*.ts` + `messages/*.json`; developer/handover guide |

---

## 18. Final Design Mood (One-line)

> **Deep green-black cinematic nights, crisp white-glass days, red as the spark. Frosted glass floating over a glowing 3D truck — luxury logistics, not a template.**

---

## 19. Immediate Next Steps

1. Is plan ko approve karo (ya changes batao).
2. Logo aur company assets bhejo (exact green/red codes ke liye).
3. Main project scaffold karunga: Next.js + Tailwind tokens + glass components + Home hero.
4. Pehle homepage ka design/prototype dekhenge, phir baaki pages.
