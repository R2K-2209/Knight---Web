---
phase: 04-plasma-blueprint-faq-footer
plan: 03
subsystem: curtain-footer-3d-shield-integration
tags: [threejs, extrude-geometry, pmrem, web-audio, raycaster, sticky-curtain, resize-observer, next-build]
dependency_graph:
  requires:
    - src/lib/phase4-trust.ts
    - src/config/knight.ts
    - src/lib/use-post-paint-boot.ts
    - src/lib/use-reduced-motion.ts
    - src/components/KnightLogoMark.tsx
    - src/components/CtaTearButton.tsx
    - src/components/PlasmaDividerCanvas.tsx
    - src/components/BenefitsBlueprintGrid.tsx
    - src/components/PixelStatsBand.tsx
    - src/components/FaqAccordionSection.tsx
    - src/components/ScrollTelemetryHud.tsx
    - src/app/globals.css
  provides:
    - src/components/KnightShieldCoreCanvas.tsx
    - src/components/KnightCurtainFooter.tsx
    - src/app/page.tsx
  affects:
    - .planning/phases/04-plasma-blueprint-faq-footer/04-VALIDATION.md
tech_stack:
  added: []
  patterns:
    - Direct imperative three@0.187.0 ExtrudeGeometry procedural shield + PMREMGenerator dark studio lighting + MeshPhysicalMaterial in-place skin switching
    - Seam-gated IntersectionObserver (#knight-curtain-seam) + container viewport guard keeping sticky WebGL RAF paused at scrollY = 0
    - Lazy gesture-only Web Audio API synthesis (AudioContext.resume() inside click/key handlers, 0.44s bounded envelope, close() on unmount)
    - ResizeObserver uncapped height sticky-vs-static curtain guard (shouldEnableCurtainSticky) with onFocusCapture Lenis/scroll reveal
key_files:
  created:
    - src/components/KnightShieldCoreCanvas.tsx
    - src/components/KnightCurtainFooter.tsx
  modified:
    - src/app/page.tsx
decisions:
  - Gated KnightShieldCoreCanvas RAF on both #knight-curtain-seam top position (<= vh + 280) and container viewport bounds so WebGL stays paused at scrollY = 0 behind the sticky curtain while also animating cleanly when mobile/short-viewport static fallback scrolls past the seam.
  - Replaced static SVG ghosting behind alpha:true WebGL canvas by fading out the KnightEmblemSvg fallback wrapper once WebGL renders and restoring opacity on context loss or cleanup.
  - Measured uncapped footer height via Math.max(footer.getBoundingClientRect().height, footer.scrollHeight) without max-h-[92svh] clamping inside ResizeObserver and resize listeners so KnightCurtainFooter automatically drops to static flow whenever content exceeds 0.92 * vh, mobile < 768px, or prefers-reduced-motion.
metrics:
  completed_date: "2026-11-30"
  tasks_completed: 3
  files_created: 2
  files_modified: 1
status: complete
actuals:
  tokens: 10407
  tasks: 3
  commits: 0
  plan_head_before: a6898cf31568546a01deebf8618331762358afb3
  plan_head_after: a6898cf31568546a01deebf8618331762358afb3
---

# Phase 4 Plan 03: Sticky Curtain Footer, 3D Knight Shield Core & Page Integration Summary

Procedural `three@0.187.0` `ExtrudeGeometry` 3D Armored Knight Shield Core (`KnightShieldCoreCanvas`) with `PMREMGenerator` studio lighting, pointer drag inertia, `<= 6px` `Raycaster` pulse + lazy gesture Web Audio chord, 3 live-swappable armor skins, `ResizeObserver`-guarded sticky curtain `<footer>` with edge-to-edge `KNIGHT` wordmark (`KnightCurtainFooter`), and complete Phase 1–4 landing integration in `src/app/page.tsx`.

## What Was Built

1. **Task 1: `KnightShieldCoreCanvas` (`src/components/KnightShieldCoreCanvas.tsx`)**
   - Constructed the procedural 3D Armored Knight Shield Core matching `KnightEmblemSvg` using `THREE.Shape` + beveled `THREE.ExtrudeGeometry` (outer kiteshield chassis, inner hexagonal helm plate, recessed emissive visor crest), 4 `BoxGeometry` breathing vents, orbiting hexagonal `TorusGeometry(2.05, 0.024, 8, 6)` security ring, and additive shockwave `RingGeometry` pulse.
   - Baked studio softbox + `#38f9ff` / `#b0f837` rim reflections once via `THREE.PMREMGenerator` from a temporary `envScene`, disposed temporary reflection scene assets immediately, and mutated `MeshPhysicalMaterial`, visor/vent/ring materials, and lights in-place across `Obsidian Chrome`, `Electric Blue Plasma`, and `Stealth Carbon` without rebuilding `WebGLRenderer`.
   - Implemented `setPointerCapture` pointer drag-to-orbit with `clampShieldRotation` pitch bounds and velocity inertia damping, `classifyPointerGesture(totalDragPx, elapsedMs) === "click"` (`<= 6px`) `THREE.Raycaster` hit-torque + `computeShieldPulseEnvelope` kinetic recoil/shockwave + keyboard `Enter`/`Space` pulse trigger.
   - Added lazy user-gesture `AudioContext` initialization + `ctx.resume()` inside click/key handlers (`playShieldPulseAudio` bounded to `0.42s`/`0.44s` with `ctx.close()` on unmount).
   - Gated RAF strictly behind `usePostPaintBoot(260)`, `useReducedMotion()`, `ResizeObserver`, `webglcontextlost`/`webglcontextrestored`, and `#knight-curtain-seam` (`IntersectionObserver` + scroll seam check ensuring RAF stays paused at `scrollY = 0`), with full `.dispose()` cleanup on unmount.

2. **Task 2: `KnightCurtainFooter` (`src/components/KnightCurtainFooter.tsx`)**
   - Built `<footer ref={footerRef}>` with `ResizeObserver` and passive `window` `"resize"` listeners measuring uncapped height `Math.max(footer.getBoundingClientRect().height, footer.scrollHeight)` (no `max-h-[92svh]` clamp) into `shouldEnableCurtainSticky(uncappedHeight, vh, vw, reducedMotion)` strictly inside callbacks (React 19 ESLint clean), toggling between `sticky bottom-0 z-[10] min-h-[76svh]` and `relative z-[25]`.
   - Added `onFocusCapture` scroll reveal via `__knightLenis.scrollTo` / `window.scrollTo` so keyboard Tab focus onto footer controls immediately lifts the upper curtain.
   - Rendered interactive 3 armor skin swatches (`SHIELD_ARMOR_SKINS`) with `aria-pressed`, `Sound ON` / `Muted` toggle (`Volume2` / `VolumeX`), `INSTALLERS` platform links (`/download`, `/download/ios`, `/download/android`), section anchors (`#engine`, `#modes`, `#benefits`, `#faq`), external `PARENT_DASHBOARD_URL` link (`target="_blank" rel="noopener noreferrer"`), `.cta-tear` `<CtaTearButton label="Download Knight" href="/download" size="md" />`, and the full-width edge-to-edge `KNIGHT` SVG wordmark (`viewBox="0 0 1200 185"`).

3. **Task 3: Full Phase 1–4 Landing Integration (`src/app/page.tsx`)**
   - Removed the temporary `downstreamAnchors` placeholder list and minimal `<footer>` from [src/app/page.tsx](file:///c:/Users/Ranjit%20Kadam/Documents/Knight-Web/src/app/page.tsx) while keeping `src/config/knight.ts` untouched (`PRODUCT_STATS` `["0", "3", "6+", "100%"]`, `SECTION_ANCHORS.length === 10`).
   - Wrapped `<HeroTracerShell />`, `<KnightSparkleField />`, `<ScrollLockShield />` through `<ParentDashboardPreview />`, `<PlasmaDividerCanvas />`, `<BenefitsBlueprintGrid />`, `<PixelStatsBand />`, `<FaqAccordionSection />`, and `<div id="knight-curtain-seam" aria-hidden="true" className="h-px w-full bg-transparent" />` inside `<div className="knight-curtain-shadow relative z-[25] bg-slate-surface">` (no overflow clipping classes) inside `.knight-curtain-root`, followed by sibling `<KnightCurtainFooter />` and `<ScrollTelemetryHud />`.

## Verification Outputs Observed

- **Task 1 (`KnightShieldCoreCanvas.tsx`):**
  - `node --test tests/phase4-trust.test.mjs tests/knight.test.mjs`: `10/10` passed (`fail: 0`).
  - Required token & forbidden pattern check (`three`, `ExtrudeGeometry`, `PMREMGenerator`, `MeshPhysicalMaterial`, `Raycaster`, `AudioContext`, `usePostPaintBoot`, `useReducedMotion`, `ResizeObserver`, `IntersectionObserver`, `knight-curtain-seam`, `webglcontextlost`, `webglcontextrestored`, `.dispose()`, `getArmorSkinById`, `classifyPointerGesture`, `clampShieldRotation`, `computeShieldPulseEnvelope`; zero `@react-three/fiber`, `dangerouslySetInnerHTML`, `Math.random`, `WEBGL_lose_context`): passed.
  - `npx next typegen`, `npx tsc --noEmit`, `npm run lint`: exited `0`.
- **Task 2 (`KnightCurtainFooter.tsx`):**
  - `node --test tests/phase4-trust.test.mjs tests/knight.test.mjs`: `10/10` passed (`fail: 0`).
  - Required token & forbidden pattern check (`<footer`, `sticky bottom-0 z-[10]`, `shouldEnableCurtainSticky`, `ResizeObserver`, `onFocusCapture`, `KnightShieldCoreCanvas`, `SHIELD_ARMOR_SKINS`, `Sound ON`, `Muted`, `CtaTearButton`, `PARENT_DASHBOARD_URL`, `rel="noopener noreferrer"`, `/download/ios`, `/download/android`, `KNIGHT`; zero `overflow-hidden`, `dangerouslySetInnerHTML`, `100vw`): passed.
  - `npx next typegen`, `npx tsc --noEmit`, `npm run lint`: exited `0`.
- **Task 3 (`src/app/page.tsx` & Full Suite):**
  - `node --test tests/*.test.mjs` (`command-palette`, `knight`, `phase3-showcase`, `phase4-trust`, `scroll-math`): `23/23` tests passing (`fail: 0`).
  - Page structure & mount order check (`knight-curtain-root`, `knight-curtain-shadow`, `<ParentDashboardPreview` -> `<PlasmaDividerCanvas` -> `<BenefitsBlueprintGrid` -> `<PixelStatsBand` -> `<FaqAccordionSection` -> `knight-curtain-seam` -> `<KnightCurtainFooter` -> `<ScrollTelemetryHud`; zero `overflow-hidden`, `downstreamAnchors`, `Coming Next`): passed.
  - `npx next typegen`, `npx tsc --noEmit`, `npm run lint`: exited `0`.
- **Production Build (`npm run build` in sandbox `BypassSandbox: false`):**
  - Exited `0` directly in sandbox: `Compiled successfully in 7.0s`, `Finished TypeScript in 2.9s`, `Generating static pages using 9 workers (8/8) in 2.6s`, prerendering `/`, `/_not-found`, `/download`, `/download/android`, `/download/ios`, and `/download/thank-you` as static content.
- **Prerendered HTML Verification (`.next/server/app/index.html`, `453,482` bytes):**
  - Verified presence of all `23` Phase 4 tokens: `id="benefits"`, `KB-SPEC-01`..`KB-SPEC-06`, `id="stats"`, `id="faq"`, `PARENTS`, `TECHNICAL`, `id="knight-curtain-seam"`, `Obsidian Chrome`, `Electric Blue Plasma`, `Stealth Carbon`, `https://knight-dashboard.vercel.app`, `KNIGHT`, `0`, `3`, `6+`, `100%`, `/download/ios`, and `/download/android`.

## Deviations from Plan

- Per `.planning/config.json` (`"auto_commit": false`) and Windows sandbox git lock constraints, all created/updated files were verified cleanly on disk without running `git add`, `git commit`, or `git push` (`commits: 0` recorded accurately above).
- `npm run build` succeeded directly in the default sandbox (`BypassSandbox: false`) without requiring a `BypassSandbox: true` retry.

## Known Stubs

None — stub scan across `src/components/KnightShieldCoreCanvas.tsx`, `src/components/KnightCurtainFooter.tsx`, and `src/app/page.tsx` returned `[]` (zero `TODO`, `FIXME`, `coming soon`, `Coming Next`, `not available`, or `placeholder` strings).

## Self-Check: PASSED

- Verified on disk:
  - [src/components/KnightShieldCoreCanvas.tsx](file:///c:/Users/Ranjit%20Kadam/Documents/Knight-Web/src/components/KnightShieldCoreCanvas.tsx) (`820` lines)
  - [src/components/KnightCurtainFooter.tsx](file:///c:/Users/Ranjit%20Kadam/Documents/Knight-Web/src/components/KnightCurtainFooter.tsx) (`344` lines)
  - [src/app/page.tsx](file:///c:/Users/Ranjit%20Kadam/Documents/Knight-Web/src/app/page.tsx) (`53` lines)
  - [`.planning/phases/04-plasma-blueprint-faq-footer/04-03-SUMMARY.md`](file:///c:/Users/Ranjit%20Kadam/Documents/Knight-Web/.planning/phases/04-plasma-blueprint-faq-footer/04-03-SUMMARY.md)
- Verified `src/config/knight.ts` remained untouched (`PRODUCT_STATS` `["0", "3", "6+", "100%"]`, `SECTION_ANCHORS.length === 10`).
