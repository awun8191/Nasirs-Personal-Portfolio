# Design Spec: Hybrid Editorial Swiss Redesign (v3)

Date: 2026-12-19
Reference: `https://studiohuncho.com/`
Approach: Option A (Surgical in-place upgrade, zero new runtime dependencies)

## 1. Intent & Constraints

Upgrade `raregazzetto.me` (`Nasirs-Personal-Portfolio`) by adapting the strongest structural, polarity, and editorial patterns from `studiohuncho.com` while preserving Dauda Nasir's authentic engineering identity, blue accent family, self-hosted fonts (`General Sans` + `JetBrains Mono`), and verified project facts.

Locked decisions:
- **Direction:** Hybrid editorial Swiss (keep blue `#2563EB` / `#3B82F6` / `#1D4ED8` + `General Sans` + `JetBrains Mono`, adopt dark-first polarity switching with a stark `#FFFFFF` Projects gallery interlude).
- **Hero:** Full-bleed dark project showcase slider rotating 4 verified high-resolution landscape projects (`Vigil`, `AWUN`, `NUESA Engineering Portal`, `Elegant Radiance Luxe`) with bottom-left title/summary/CTA and bottom-right `Next project` preview card. Dauda Nasir's identity moves to the wordmark, About intro, and footer wordmark.
- **Extras included:** Subtle film-grain texture on dark bands (`.dark-grain`) and repeating `+` crosshair grid on the footer (`.crosshair-grid`), both via lightweight inline SVG CSS data URIs.
- **Extras intentionally excluded:** Custom cursor hijacking, agency process accordions, AI-summary footer buttons, Cal.com embed, external font/image CDNs, new npm packages.
- **Footer wordmark:** Giant bottom-cropped **`DAUDA NASIR.`** with blue period.
- **Case studies:** Upgrade `CaseShell.tsx` once so all 8 existing case study routes inherit a sticky left narrative/chapter rail (`~30%`) paired with a scrollable right content column (`~70%`), keeping the reading body `#FFFFFF` so existing diagram palettes preserve AA contrast.

Copy & factual fixes included:
- `Projects.tsx`: update heading copy from "Seven systems, built and deployed" to "Eight systems, built and deployed" (matching all 8 entries in `DISPLAY_ORDER`).
- `index.html`: fix QueenBrique's hidden SEO summary from "sustainable brick manufacturing" to bridal and ceremonial fashion (matching `src/data/site.ts`).
- `index.html`: add `<link rel="preload" as="image" href="/projects/vigil.webp" fetchpriority="high" />` so the first hero slide paints fast.

## 2. Visual System & Tokens

RGB channel triplets in `src/index.css` mapped in `tailwind.config.js`:
- Light gallery surface: `--color-canvas-rgb: 255 255 255`, `--color-ink-rgb: 17 17 17`, `--color-ink-soft-rgb: 63 63 70`, `--color-muted-rgb: 107 114 128`, `--color-plate-rgb: 242 246 255`
- Dark obsidian surfaces: `--color-obsidian-rgb: 10 10 10` (`#0A0A0A`), `--color-obsidian-elevated-rgb: 20 20 20` (`#141414`), `--color-hairline-dark: rgba(255, 255, 255, 0.14)`, `--color-card-border-dark: rgba(255, 255, 255, 0.18)`
- Single accent family (blue): `--color-accent-rgb: 37 99 235`, `--color-accent-bright-rgb: 59 130 246`, `--color-accent-deep-rgb: 29 78 216`
- Sharp Swiss geometry: `0px` / `2px` / `4px` radii (no rounded agency blobs, except the small circular arrow indicators and active status dot).
- Texture utilities:
  - `.dark-grain`: subtle `::before` pseudo-element using an inline SVG `feTurbulence` noise tile (`opacity: 0.04`, `pointer-events: none`).
  - `.crosshair-grid`: repeating `72px × 72px` inline SVG `+` crosshair pattern (`rgba(255, 255, 255, 0.08)`).

## 3. Component Architecture

1. **`src/data/site.ts`**
   - Extend `ProjectEntry` with optional `tags?: string[]`, `categories?: ("AI / BACKEND" | "WEB" | "MOBILE")[]`, `fact?: string`, `heroFeatured?: { order: number; label: string; tagline: string }`.
   - Extend `Tool` with optional `relatedProjectIds?: string[]`.
   - Export `PROJECT_FILTERS` (`["ALL", "AI / BACKEND", "WEB", "MOBILE"]`).
   - Add verified `CREDENTIALS` array for `About.tsx`.
   - Every fact/metric stays grounded in `src/data/site.ts` and `src/data/caseStudies.ts`.

2. **`src/components/Nav.tsx`**
   - Polarity-aware fixed header: `IntersectionObserver` tracks `[data-surface="dark" | "light"]` sections intersecting the top `72px` band.
   - Dark surface: `#0A0A0A/92` solid-backed bar with crisp white wordmark, white/75 links, hairline dark border, blue active indicator dot.
   - Light surface: solid `#FFFFFF` bar with `#111111` wordmark, `#3F3F46` links, light hairline border, blue active indicator dot.
   - Mobile keeps an opaque surface strip matching current polarity so the logo never collides with underlying photography.
   - Case study pages default to light surface until scrolling onto the dark `Closing` footer.
   - Keyboard-accessible mobile drawer (Escape close, Tab focus trap, return focus to trigger).

3. **`src/components/Hero.tsx` (`data-surface="dark"`)**
   - Full-bleed `100dvh` (`100svh` fallback) project slider featuring 4 slides: `Vigil`, `AWUN`, `NUESA Engineering Portal`, `Elegant Radiance Luxe`.
   - Active slide image renders immediately (`fetchpriority="high"`, eager on slide 0, eager/preloaded smoothly without flashing) with layered dark gradient scrim and `.dark-grain`.
   - Bottom-left: `[01 / 04]` + `[HERO LABEL]` monospace meta, large `General Sans 700` title, concise tagline, and direct action link (`Read case study →` / `Visit live site ↗`).
   - Bottom-right: `→ View next project` card with thumbnail preview, next title, hairline border, and a thin progress bar for the 7s auto-advance timer.
   - Pauses on hover/focus, supports `ArrowLeft`/`ArrowRight`, and disables auto-advance and slide transforms when `prefers-reduced-motion` is enabled.

4. **`src/components/About.tsx` (`data-surface="dark"`)**
   - Transitions seamlessly beneath the Hero on `#0A0A0A` with `.dark-grain` and hairline top divider.
   - Kicker `[DAUDA NASIR / FULL STACK & AI]`, large `General Sans` statement (`ABOUT_STATEMENT[0]`), secondary line (`ABOUT_STATEMENT[1]`), and 3-column hairline credential strip (`ABUAD · B.Eng Electrical & Electronics`, `Backend · Web · Mobile · AI`, `8 Shipped Systems`).

5. **`src/components/Projects.tsx` (`data-surface="light"`)**
   - Stark `#FFFFFF` gallery interlude separating dark sections.
   - Header: `[THE WORK]` kicker, `Eight systems, built and deployed` heading, and clean discipline filter buttons (`ALL`, `AI / BACKEND`, `WEB`, `MOBILE`) with `aria-pressed` states and blue active indicator.
   - Staggered 2-column gallery grid (`grid-cols-1 md:grid-cols-2`, subtle `md:mt-16` offset on the second column when >= 2 items are visible).
   - Card anatomy: sharp-cornered `aspect-[16/10]` media plate (or `bg-plate` contained frame for logo/diagram assets), title, uppercase bracketed `[MONO]` tags, blue mono verified fact label, concise prose, primary CTA (`Read case study →` or `Visit live site ↗`), and secondary external links (`Live`, `Play Store`, `GitHub`).
   - Full-bleed `bg-accent-deep` `MORE WORK` banner closes the section before switching back to dark.

6. **`src/components/Workbench.tsx` (`data-surface="dark"`)**
   - Interactive 2-column split on `#0A0A0A` with `.dark-grain`.
   - Desktop left sticky panel (`lg:sticky lg:top-28`): `[WORKBENCH]` kicker, `Tools of the trade`, and active tool showcase card (logo, status, `[TAGS]`, real engineering note, and clickable links to shipped projects that use the tool).
   - Desktop right list: 11 hairline-separated interactive rows with index `01–11`, blue `◆` active indicator, tool name, and status. Supports click, hover, and arrow/Enter/Space keyboard selection.
   - Mobile (`< lg`): collapses into clean hairline accordion rows so users read notes inline without scrolling back to the top.

7. **`src/components/Closing.tsx` (`data-surface="dark"`)**
   - `#0A0A0A` footer with `.dark-grain` and `.crosshair-grid`.
   - Sign-off `"Every system begins with a single line."`, mono contact links (`EMAIL` with click-to-copy feedback alongside a direct `mailto:` link, `GITHUB`, `LINKEDIN`), and `STATUS / OPEN TO COLLABORATION`.
   - Hairline legal/meta row (`© 2026 DAUDA NASIR`, `ABUAD · NIGERIA`, `BUILT WITH REACT + VITE`).
   - Edge-to-edge bottom-cropped giant `General Sans 700` wordmark: **`DAUDA NASIR.`** with blue period.

8. **`src/components/case/CaseShell.tsx` + `src/components/case/primitives.tsx`**
   - Add `id={`section-${section.index}`}` on `Section` and `CaseLinksSection` in `primitives.tsx` (and `id="section-07"` in `SoilingCaseStudy.tsx` custom section).
   - Keep `hero` full-width above the reading grid so both white-hero and ink-hero (`Soiling`, `RAG`) case pages render at full scale with zero clipping.
   - Below the hero, render a 2-column sticky-rail layout (`lg:grid-cols-[minmax(0,0.29fr)_minmax(0,0.71fr)]`):
     - Left sticky rail (`lg:sticky lg:top-24`): project title/kicker, `meta`, concise summary, clickable chapter jump buttons (`01 Overview` .. `0N Links`) highlighted via `IntersectionObserver`, and `Next Project` shortcut on desktop.
     - Right column: existing `sections` unchanged (preserving all diagrams, tables, and per-page accents).
   - Close with `Next Project` divider and the new dark `.crosshair-grid` `Closing` footer.

## 4. Accessibility, Performance & Verification

- **Accessibility:** WCAG AA contrast verified across dark (`#0A0A0A`), light (`#FFFFFF`), and blue accent (`#2563EB` / `#3B82F6` / `#1D4ED8`) surfaces; keyboard focus rings (`2px` accent), `aria-pressed` filters, `aria-expanded` accordions, `aria-current="location"` active chapter links, mobile nav focus trap.
- **Reduced motion:** Global CSS short-circuit + Framer Motion `useReducedMotion()`; Hero auto-advance stops and slide transitions become opacity-only.
- **Performance:** Preload `general-sans-700.woff2` and `vigil.webp`; lazy-load non-critical project images (`decoding="async"`).
- **Verification:** `npm run build` (`tsc && vite build`), then desktop (`1440×900`) and mobile (`390×844`) inspection of live dev/preview build across Homepage (all 5 bands + filter + Workbench switcher) and 2 case study pages (`/projects/vigil`, `/projects/rag-data-pipeline` or `/projects/awun`).
