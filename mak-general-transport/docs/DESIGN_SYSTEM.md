# DESIGN_SYSTEM: Desert Road theme (current, 2026-12-04)

Owner requested a new theme suited to UAE/Dubai trucking. Logo (green wordmark, red bar) is unchanged. Everything below lives in `src/app/globals.css` and `src/components/ui/Button.tsx`; to revert, restore the old token values.

| Role | Token | Value |
|---|---|---|
| Action / highlight | `hiviz-300/400/500/700` | #ffd470 / #ffb81f / #f5a300 / #a86a00 (road-sign hi-viz amber) |
| Dark surfaces | `asphalt-800/900/950` | #1c2127 / #14181d / #0e1114 |
| Light surfaces | `snow`, `tint`, `line` | #faf6ef, #f3ece0, #e4d9c6 (desert sand) |
| Text | `ink`, `body`, `muted` | #101820, #3a3935, #5f5a50 |
| Focus ring | `--mak-focus` | #c27a00 |
| Brand marks | `green-*`, `red-*` | kept for logo, links, errors only |

Buttons ("road plate"), one shared `Button` for every button on the site (forms and contact page now use it instead of the old `.btn-*` CSS):
- `cta`: hi-viz amber, dark text (about 9:1 contrast), raised ledge, hazard-stripe sweep on hover. Use for the main action (quote).
- `primary`: asphalt plate with amber bottom bar; flips to white on dark sections automatically.
- `glass` (dark sections), `glass-light` (light sections), `outline`, `text` (amber underline).
- Squared corners (0.875rem) instead of pills; no icons; stripes mirror in RTL.

Old text above this heading describes the previous green/red theme and is superseded where it conflicts.

# DESIGN_SYSTEM — current state and proposal

Source of truth today: `src/app/globals.css`. Brand colours are approximations of the letterhead and must be validated against the official logo file once supplied (not yet available).

## Colour tokens (existing)
| Token | Value | Use |
|---|---|---|
| `--mak-green-500` | #087c41 | primary actions, accents |
| `--mak-green-700` | #064a2b | deep green, hover |
| `--mak-green-400` | #27ba73 | highlights on dark only |
| `--mak-red-500` / `-700` | #c71924 / #a5121b | brand accent, errors, CTA |
| `--mak-ink` / `--mak-green-950` | #101820 | headings, dark sections |
| `--mak-body`, `--mak-muted` | #34443c, #52645b | text |
| `--mak-snow`, `--mak-tint`, `--mak-border` | #f6f8f6, #e9f6ef, #dce5df | surfaces, lines |

Rule: red is used sparingly (logo accent, primary quote CTA, errors). Green is the main action colour.

## Typography
Headings Montserrat 600–800, body Roboto 400/500/700, Arabic IBM Plex Sans Arabic. Heading letter-spacing −0.01em (0 in Arabic). Use `font-display` for headings only.

## Components
Buttons: `Button` (primary, cta, glass, outline, text). Cards: `GlassCard` (light/dark). Layout: `Container`, `SectionHeading`, `Reveal`. Surfaces: `.mode-light`, `.mode-dark`, `.mode-sunset`, `.glass-*`.

## Rules (adopted)
1. No decorative icons. Icons only where they carry function (menu, close, dropdown chevron, language, 3D viewer controls). Accents use a green bar or dot.
2. Real photography over illustration. No cartoon or primitive-geometry imagery.
3. Glass effects only where text stays readable (≥ 4.5:1 contrast, 3:1 large text).
4. Motion is subtle, never blocks interaction, honours `prefers-reduced-motion`.
5. No raw hex in components; use tokens.
6. No invented statistics, certifications or testimonials.

## Tokens added in Phase 2 (`globals.css`, `@theme inline` and `:root`)
- Colour utilities: `ink`, `body`, `muted`, `line`, `tint`, `snow`, `green-400/500/600/700/950`, `red-400/500/700`, `warn-bg/line/ink`. Components now use these (`text-ink`, `bg-green-500`, `border-line`) instead of raw hex. Only two one-off dark backgrounds (footer `#0b2a1d`, one `#05090c`) remain as raw values.
- Shadows `--shadow-card/raised/overlay`, radii `--radius-card/media`, z-index map `--z-content/floating/nav/drawer/dialog/skip` (used as arbitrary z-index values, e.g. z-index var of the nav token), durations `--dur-fast/base/slow`.

## Still proposed
(spacing scale and further blob/gradient reduction; do with the Phase 3 homepage work)

## Original proposal (Phase 2)
Spacing scale, radius scale (sm/md/lg/pill), shadow scale (card, raised, overlay), z-index map (nav 40, floating bar 40, dialog 50), duration tokens (150/250/400 ms), container widths (narrow 768, default 1280). Reduce blob and gradient usage to the hero and CTA band only.

## Breakpoints
Tailwind defaults (sm 640, md 768, lg 1024, xl 1280, 2xl 1536) plus content-driven overrides; verify at 320, 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920, 2560.
