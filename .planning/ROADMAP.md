# Roadmap — Knight Browser Website

## Phase 1: Foundation, Design Tokens & OS Download Funnel

- **Goal:** Scaffold Next.js + Tailwind v4 + animation/3D stack, implement the obsidian + electric-blue design system, build the `mix-blend-difference` header with `Ctrl+K` palette, `.cta-tear` animated ASCII-dissolve buttons, OS-aware Hero tracer shell, and `/download` + `/download/thank-you` routes.
- **Requirements:** `FOUND-01`, `FOUND-02`, `FOUND-03`, `FOUND-04`, `FOUND-05`, `FOUND-06`
- **Status:** Complete (Verified)
- **Plans:** 3 plans
  - [x] `01-01-PLAN.md` — Tracer Slice: Scaffold Next.js + Tailwind v4, optimize `Logo.png`, design tokens & Lenis `SmoothScroll`, centralized `src/config/knight.ts`, and runnable `/` shell (`Wave 1`)
  - [x] `01-02-PLAN.md` — Interactive Chrome: `KnightLogoMark`, `.cta-tear` SVG trace & Canvas 2D ASCII dissolve, `mix-blend-difference` `Header` + mobile drawer, and `Ctrl+K` `CommandPalette` (`Wave 2`)
  - [x] `01-03-PLAN.md` — OS Download Funnel: `HeroTracerShell`, `/download`, `/download/ios`, `/download/android`, and `/download/thank-you` 4-step onboarding checklist (`Wave 3`)

## Phase 2: 3D Hero Cloud, Scroll Lock-In & 3D Exploded Browser Engine

- **Goal:** Implement Lenis + GSAP ScrollTrigger engine, interactive Three.js 3D spherical cloud + pixel-wipe headline (`#hero`), continuous scroll card lock-in (`#shield`), and clickable 4-layer 3D `matrix3d` exploded browser showcase (`#engine`).
- **Requirements:** `HERO-01`, `HERO-02`, `SHW-01`
- **Status:** Verified & Ready to Execute (`/gsd-execute-phase 2`)
- **Plans:** 3 plans
  - [ ] `02-01-PLAN.md` — Tracer Slice: Pure `scroll-math` + unit tests, shared `useReducedMotion` & `usePostPaintBoot` hooks, Lenis + GSAP `ScrollTrigger` ticker sync, `ScrollTelemetryHud`, and Phase 2 GPU CSS helpers (`Wave 1`)
  - [ ] `02-02-PLAN.md` — 3D Hero & Scroll Lock-In: Interactive Three.js 20-card `CanvasTexture` spherical cloud (`KnightUniverseCanvas`), 24-block pixel-wipe `BROWSE WITHOUT FEAR` (`HeroTracerShell`), and `130svh` sticky `#shield` live blur lock-in (`ScrollLockShield`) (`Wave 2`)
  - [ ] `02-03-PLAN.md` — Exploded 3D Browser Engine: `145svh` `matrix3d` 4-layer `#engine` stack (`ExplodedEngineShowcase`) with Canvas 2D 3-channel oscilloscope (`EngineWaveformCanvas`), interactive layer controls, collision-safe Threat Stamp Bombing, and full `/` integration (`Wave 3`)

## Phase 3: Clickable Block Card, 180° Flip Wall, Security Modes & Timeline Morph

- **Goal:** Implement clickable `Website Blocked` card (`#control`) + `180°` 3D card-flip ecosystem rows (`#ecosystem`), expandable interactive `MODERATE / STRICT / WALLED GARDEN` mode cards (`#modes`), horizontal scroll-scrubbed activity timeline (`#timeline`), and carrier morph into the interactive 3D Parent Dashboard (`#dashboard`).
- **Requirements:** `SHW-02`, `SHW-03`, `SHW-04`
- **Status:** Verified & Ready to Execute (`/gsd-execute-phase 3`)
- **Plans:** 3 plans
  - [ ] `03-01-PLAN.md` — Tracer Slice & Foundation: Reconcile/create strip-types `src/lib/phase3-showcase.ts` + `tests/phase3-showcase.test.mjs`, replace lines 398+ of `src/app/globals.css` with verified Phase 3 CSS utilities, and extend `src/components/ScrollTelemetryHud.tsx` to `"03 CONTROL"`..`"07 DASHBOARD"` (`Wave 1`)
  - [ ] `03-02-PLAN.md` — Control, Ecosystem & Security Modes: `ControlBlockShowcase` (`#control`), `EcosystemFlipWall` (`#ecosystem`), and `SecurityModesShowcase` (`#modes`) (`Wave 2`)
  - [ ] `03-03-PLAN.md` — Timeline Scrub, Parent Dashboard & Page Wiring: `ActivityTimelineScrub` (`#timeline`), `ParentDashboardPreview` (`#dashboard` + `"parent-control"` slot), and `src/app/page.tsx` integration (`Wave 3`)

## Phase 4: WebGL Plasma Rim, Wireframe Spec Grid, FAQ & 3D Knight Shield Footer

- **Goal:** Implement Three.js electric-blue plasma transition wave, dashed wireframe spec grid (`#benefits`) with LED dot-matrix icons, pixel-font `#stats`, tabbed `#faq` accordions, and sticky curtain-reveal `<footer>` featuring the interactive 3D Armored Knight Shield Core.
- **Requirements:** `TRST-01`, `TRST-02`, `TRST-03`
- **Status:** Verified & Ready to Execute (`/gsd-execute-phase 4`)
- **Plans:** 3 plans
  - [ ] `04-01-PLAN.md` — Tracer Slice & Foundation: Node v24 strip-types `src/lib/phase4-trust.ts` + `tests/phase4-trust.test.mjs`, CAD blueprint / LED / curtain CSS utilities in `src/app/globals.css`, and 10-stage `ScrollTelemetryHud.tsx` (`08 BENEFITS`..`10 FAQ` + footer hide guard) (`Wave 1`)
  - [ ] `04-02-PLAN.md` — Plasma Rim Wave, Wireframe Spec Grid, Pixel Stats & FAQ: `PlasmaDividerCanvas` (raw sRGB `#38f9ff`/`#b0f837` Three.js wave), opaque `#f4f4f4` `#benefits` dashed blueprint grid with 5×5 LED icons (`BenefitsBlueprintGrid`), Silkscreen `#stats` counters reading `PRODUCT_STATS` (`PixelStatsBand`), and WAI-ARIA tabbed `PARENTS` / `TECHNICAL` `#faq` accordions (`FaqAccordionSection`) (`Wave 2`)
  - [ ] `04-03-PLAN.md` — Sticky Curtain Footer & 3D Knight Shield Core: Procedural `ExtrudeGeometry` Three.js Shield Core (`KnightShieldCoreCanvas`) with drag-to-orbit, click pulse + lazy Web Audio synth & mute toggle, 3 swappable armor skins, `ResizeObserver`-guarded sticky curtain `<footer>` + edge-to-edge `KNIGHT` wordmark (`KnightCurtainFooter`), and full `src/app/page.tsx` curtain integration (`Wave 3`)

## Phase 5: Performance Optimization & Browser QA Pass

- **Goal:** Optimize post-paint WebGL hydration, verify `prefers-reduced-motion`, validate desktop & mobile responsiveness in live browser, and ensure clean production build.
- **Requirements:** `PERF-01`
- **Status:** Pending

## Phase 6: Deep SEO & AI Search (GEO) Optimization

- **Goal:** Implement comprehensive technical SEO and Generative Engine Optimization (GEO / AEO) so both search engines and AI assistants (ChatGPT, Perplexity, Claude, Gemini) accurately index, understand, and recommend Knight Browser for child-safe browsing queries.
- **Requirements:** `SEO-01`, `SEO-02`, `SEO-03`, `GEO-01`, `GEO-02`
- **Status:** Complete (Verified)
- **Plans:** 2 plans
  - [x] `06-01-PLAN.md` — SEO Foundation, `robots.ts` (AI + search crawlers), `sitemap.ts`, `opengraph-image.tsx`, `public/llms.txt`, `public/llms-full.txt`, JSON-LD builders, and `tests/seo.test.mjs` (`Wave 1`)
  - [x] `06-02-PLAN.md` — Root & route `Metadata` (`metadataBase`, canonicals, OpenGraph, Twitter, `noindex` on `/download/thank-you`) and JSON-LD script injection across `/` and `/download*` (`Wave 2`)
