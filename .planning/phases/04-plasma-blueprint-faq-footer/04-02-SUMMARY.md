---
phase: 04-plasma-blueprint-faq-footer
plan: 02
subsystem: plasma-blueprint-stats-faq
tags: [threejs, glsl, srgb-shader, svg-fallback, blueprint-cad, led-matrix, gsap-scrolltrigger, silkscreen, wai-aria-tabs]
dependency_graph:
  requires:
    - src/lib/phase4-trust.ts
    - src/config/knight.ts
    - src/lib/use-post-paint-boot.ts
    - src/lib/use-reduced-motion.ts
    - src/lib/scroll-math.ts
    - src/app/globals.css
    - src/components/ScrollTelemetryHud.tsx
  provides:
    - src/components/PlasmaDividerCanvas.tsx
    - src/components/BenefitsBlueprintGrid.tsx
    - src/components/PixelStatsBand.tsx
    - src/components/FaqAccordionSection.tsx
  affects:
    - src/app/page.tsx
tech_stack:
  added: []
  patterns:
    - Direct imperative three@0.187.0 ShaderMaterial writing raw sRGB tokens (#111111 0.06667 -> #f4f4f4 0.95686) with inline SVG fallback
    - Opaque z-[23] bg-blueprint section isolating fixed z-[18] KnightSparkleField with high-contrast #0c0e12 typography and 5x5 LED matrices
    - Non-stacking z-[5] bg-slate-surface + z-[25] foreground preserving KnightSparkleField continuity across #stats and #faq
    - GSAP ScrollTrigger ref-driven textContent count-up and WAI-ARIA APG tablist/tabpanel/accordion controls
key_files:
  created:
    - src/components/PlasmaDividerCanvas.tsx
    - src/components/BenefitsBlueprintGrid.tsx
    - src/components/PixelStatsBand.tsx
    - src/components/FaqAccordionSection.tsx
  modified: []
decisions:
  - Applied an edgeMask fade (vUv.y 0.0..0.14 and 0.86..1.0) inside PLASMA_FRAG while clamping ridge inside [0.22, 0.78] so top and bottom edges resolve cleanly to exact sRGB vec3(0.06667) (#111111) and vec3(0.95686) (#f4f4f4) with zero tonal seam.
  - Placed each 5x5 LED dot-matrix icon inside a solid bg-blueprint-ink housing on BenefitsBlueprintGrid so lit #38f9ff (.knight-led-dot) cells achieve crisp hardware contrast against the #f4f4f4 CAD surface.
  - Kept both PARENTS and TECHNICAL role="tabpanel" elements mounted in FaqAccordionSection using hidden={activeTab !== tab.id} and initialized the first item of each tab as open so every aria-controls reference resolves cleanly in SSR and interactive DOM.
metrics:
  completed_date: "2026-11-30"
  tasks_completed: 3
  files_created: 4
  files_modified: 0
status: complete
actuals:
  tokens: 9294
  tasks: 3
  commits: 0
  plan_head_before: a6898cf31568546a01deebf8618331762358afb3
  plan_head_after: a6898cf31568546a01deebf8618331762358afb3
---

# Phase 4 Plan 02: Plasma Divider, Blueprint Grid, Pixel Stats & Tabbed FAQ Summary

Direct `three@0.187.0` sRGB Electric-Blue Plasma bridge (`PlasmaDividerCanvas`), opaque `#f4f4f4` CAD wireframe `#benefits` grid with 5x5 LED matrices (`BenefitsBlueprintGrid`), Silkscreen pixel counters sourced from `PRODUCT_STATS` (`PixelStatsBand`), and WAI-ARIA `PARENTS` | `TECHNICAL` tabbed accordions (`FaqAccordionSection`).

## What Was Built

1. **Task 1: `PlasmaDividerCanvas` (Three.js sRGB electric-blue plasma bridge + inline SVG fallback)**
   - Created [src/components/PlasmaDividerCanvas.tsx](file:///c:/Users/Ranjit%20Kadam/Documents/Knight-Web/src/components/PlasmaDividerCanvas.tsx) using direct imperative `three@0.187.0` inside `useEffect` gated behind `usePostPaintBoot(220)` and `useReducedMotion()`.
   - Rendered an inline crisp SVG crest fallback (`viewBox="0 0 1440 160"`, `#111111` upper / `#f4f4f4` lower / `#38f9ff` & `#b0f837` strokes) underneath `<canvas>` so SSR, pre-boot FCP, reduced-motion, and WebGL loss always display cleanly.
   - Authored `PLASMA_FRAG` writing raw sRGB (`vec3(0.06667)` `#111111` at top -> `#38f9ff`/`#b0f837`/cerulean domain-warped FBM & multi-harmonic crest -> `vec3(0.95686)` `#f4f4f4` at bottom) without `#include <colorspace_fragment>`, reacting smoothly to `uScrollVel` and `uPointerX`/`uPointerProx`.
   - Wired `IntersectionObserver` (`rootMargin: "220px 0px"`) RAF pause/resume, `ResizeObserver`, `webglcontextlost` (`preventDefault()` + opacity fallback), `webglcontextrestored`, and `.dispose()` cleanup across geometry, `ShaderMaterial`, and `WebGLRenderer`.

2. **Task 2: `BenefitsBlueprintGrid` (`#benefits` opaque `#f4f4f4` CAD grid + 5x5 LED matrices)**
   - Created [src/components/BenefitsBlueprintGrid.tsx](file:///c:/Users/Ranjit%20Kadam/Documents/Knight-Web/src/components/BenefitsBlueprintGrid.tsx) as `<section id="benefits" ref={sectionRef} className="knight-blueprint-grid relative z-[23] scroll-mt-20 bg-blueprint text-blueprint-ink">` isolating fixed `z-[18]` `KnightSparkleField` while remaining beneath `ScrollTelemetryHud` (`z-40`) and `Header` (`z-50`).
   - Added GSAP `ScrollTrigger` (`start: "top 65%"`, `end: "bottom 72%"`) dispatching `"knight:telemetry-stage"` `{ stage: "benefits" }` / `{ stage: null }` with `ctx.revert()` cleanup.
   - Rendered high-contrast `#0c0e12` (`text-blueprint-ink`), `text-slate-700`, and `bg-blueprint-ink text-electric-alt` badges across all 6 `BENEFIT_SPECS` (`KB-SPEC-01`..`KB-SPEC-06`) dashed wireframe cards with corner L-crosshairs, deterministic 25-cell 5x5 LED matrices using `.knight-led-dot` and `getLedPulseDelayMs(cellIdx, cardIdx)` (`animation: "none"` under `reducedMotion`), and a stepped architectural transition returning cleanly to `bg-slate-surface` (`#111111`).

3. **Task 3: `PixelStatsBand` (`#stats`) & `FaqAccordionSection` (`#faq`)**
   - Created [src/components/PixelStatsBand.tsx](file:///c:/Users/Ranjit%20Kadam/Documents/Knight-Web/src/components/PixelStatsBand.tsx) using non-stacking `z-[5] bg-slate-surface` + `z-[25]` content, reading `PRODUCT_STATS` (`0`, `3`, `6+`, `100%`) and `SECTION_ANCHORS` directly with oversized `font-pixel` (`--font-silkscreen`) numerals, `"stats"` telemetry dispatch, and one-shot `ScrollTrigger` ref-driven `textContent` animation via `formatAnimatedStat` (instant static values under SSR and `reducedMotion`).
   - Created [src/components/FaqAccordionSection.tsx](file:///c:/Users/Ranjit%20Kadam/Documents/Knight-Web/src/components/FaqAccordionSection.tsx) using non-stacking `z-[5] bg-slate-surface` + `z-[25]` content, GSAP `ScrollTrigger` (`start: "top 65%"`, `end: "bottom 48%"`) enforcing the `0.48` bottom HUD hide threshold matching `ScrollTelemetryHud`, WAI-ARIA `tablist`/`tab` (`PARENTS` | `TECHNICAL`) keyboard `resolveNextTabIndex` navigation (`ArrowLeft`/`ArrowRight`/`Home`/`End`), both `role="tabpanel"` containers mounted with `hidden={activeTab !== tab.id}`, and `aria-expanded` accordions with pure JSX text nodes.

## Verification Outputs Observed

- **Task 1 Verification (`PlasmaDividerCanvas.tsx`):**
  - `node --test tests/phase4-trust.test.mjs tests/knight.test.mjs` passed (`10/10`, `0` fail).
  - Required token check (`three`, `usePostPaintBoot`, `useReducedMotion`, `ResizeObserver`, `IntersectionObserver`, `webglcontextlost`, `webglcontextrestored`, `0.06667`, `0.95686`, `#38f9ff`, `#b0f837`, `.dispose()`, `ShaderMaterial`, `z-[23]`) and forbidden pattern check (`colorspace_fragment`, `@react-three/fiber`, `Math.random`, `dangerouslySetInnerHTML`) passed.
  - `npx next typegen`, `npx tsc --noEmit`, and `npm run lint` exited `0`.
- **Task 2 Verification (`BenefitsBlueprintGrid.tsx`):**
  - `node --test tests/phase4-trust.test.mjs tests/knight.test.mjs` passed (`10/10`, `0` fail).
  - Required token check (`id="benefits"`, `z-[23]`, `bg-blueprint`, `text-blueprint-ink`, `knight-blueprint-grid`, `BENEFIT_SPECS`, `getLedPulseDelayMs`, `knight-led-dot`, `bg-slate-surface`, `knight:telemetry-stage`) and forbidden pattern check (`dangerouslySetInnerHTML`, `overflow-hidden`, `Math.random`) passed.
  - `npx next typegen`, `npx tsc --noEmit`, and `npm run lint` exited `0`.
- **Task 3 Verification (`PixelStatsBand.tsx`, `FaqAccordionSection.tsx`):**
  - `node --test tests/phase4-trust.test.mjs tests/knight.test.mjs` passed (`10/10`, `0` fail).
  - Required token checks (`id="stats"`, `z-[5] bg-slate-surface`, `z-[25]`, `PRODUCT_STATS`, `font-pixel`, `formatAnimatedStat`, `knight:telemetry-stage`; `id="faq"`, `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-expanded`, `aria-controls`, `FAQ_TABS`, `FAQ_ITEMS`, `resolveNextTabIndex`, `0.48`, `knight:telemetry-stage`) and forbidden pattern check (`dangerouslySetInnerHTML`, `overflow-hidden`, `Math.random`) passed.
  - `npx next typegen`, `npx tsc --noEmit`, and `npm run lint` exited `0`.
- **Full Static & Test Gates:**
  - `node --test tests/*.test.mjs`: `23/23` tests passing (`pass 23`, `fail 0`).
  - `npx next typegen`, `npx tsc --noEmit`, `npm run lint`: all exited `0`.

## Deviations from Plan

- Per `.planning/config.json` (`"auto_commit": false`) and Windows workspace git-lock constraints, all files were created and verified cleanly on disk without running `git add`, `git commit`, or `git push` (`commits: 0` recorded accurately above).

## Known Stubs

None — stub scan across all 4 created files (`PlasmaDividerCanvas.tsx`, `BenefitsBlueprintGrid.tsx`, `PixelStatsBand.tsx`, `FaqAccordionSection.tsx`) detected zero `TODO`, `FIXME`, or placeholder patterns.

## Self-Check: PASSED

- Verified on disk:
  - `src/components/PlasmaDividerCanvas.tsx` (382 lines)
  - `src/components/BenefitsBlueprintGrid.tsx` (228 lines)
  - `src/components/PixelStatsBand.tsx` (178 lines)
  - `src/components/FaqAccordionSection.tsx` (277 lines)
- Verified `src/config/knight.ts` and `src/app/page.tsx` remained untouched in Wave 2 (page wiring reserved for Wave 3 `04-03-PLAN.md`).
