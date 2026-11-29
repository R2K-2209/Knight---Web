---
phase: 04-plasma-blueprint-faq-footer
verified: 2026-11-29T18:57:12Z
status: human_needed
score: 8/16 must-haves verified
behavior_unverified: 8
overrides_applied: 0
covered_files:
  - src/lib/phase4-trust.ts
  - tests/phase4-trust.test.mjs
  - src/app/globals.css
  - src/components/ScrollTelemetryHud.tsx
  - src/components/PlasmaDividerCanvas.tsx
  - src/components/BenefitsBlueprintGrid.tsx
  - src/components/PixelStatsBand.tsx
  - src/components/FaqAccordionSection.tsx
  - src/components/KnightShieldCoreCanvas.tsx
  - src/components/KnightCurtainFooter.tsx
  - src/app/page.tsx
behavior_unverified_items:
  - truth: "ScrollTelemetryHud tracks 08 BENEFITS, 09 STATS, 10 FAQ and automatically hides (stage: null) when #faq bottom clears <= vh * 0.48 above footer"
    test: "Scroll across #benefits, #stats, #faq, and into sticky <footer> at 1440x900 desktop"
    expected: "Telemetry pill displays 08 BENEFITS -> 09 STATS -> 10 FAQ and fades out (opacity-0 / aria-hidden) once #faq bottom <= 0.48 * vh or #knight-curtain-seam top <= 0.52 * vh"
    why_human: "ScrollTelemetryHud.tsx:85-234 and FaqAccordionSection.tsx:66-95 wire the 0.48 boundary check and listeners, but no headless browser/DOM test exercises live scroll transitions"
  - truth: "PlasmaDividerCanvas runs direct three@0.187.0 inside useEffect gated by usePostPaintBoot, useReducedMotion, IntersectionObserver pause, ResizeObserver, webglcontextlost/restored, and .dispose(), falling back to inline SVG"
    test: "Inspect WebGL lifecycle on #benefits transition during initial boot, offscreen scroll, prefers-reduced-motion: reduce, and simulated WebGL context loss"
    expected: "Inline SVG crest renders immediately during SSR/reduced-motion/context-loss; WebGL canvas fades in post-paint, pauses RAF outside rootMargin 220px, and recovers or stays on SVG on webglcontextlost"
    why_human: "PlasmaDividerCanvas.tsx:112-381 implements all guards, observers, SVG fallback, and .dispose(), but WebGL context events and offscreen RAF throttling require live browser execution"
  - truth: "PlasmaDividerCanvas fragment shader outputs raw sRGB matching #111111 (0.06667) at top -> #38f9ff / #b0f837 plasma crest -> #f4f4f4 (0.95686) at bottom with zero tonal seam mismatch"
    test: "Visually inspect seam between #dashboard (#111111), PlasmaDividerCanvas, and #benefits (#f4f4f4) in a Chromium browser at 1440x900 and 390x844, moving pointer and scrolling across the wave"
    expected: "Zero brightness seam at top or bottom edges, smooth cyan/lime plasma crest responding to scroll velocity and horizontal pointer attraction"
    why_human: "PLASMA_FRAG (PlasmaDividerCanvas.tsx:23-106) sets raw sRGB literals with NoToneMapping and omits colorspace_fragment, but rendered color parity and shader aesthetics require GPU display inspection"
  - truth: "PixelStatsBand animates PRODUCT_STATS (0, 3, 6+, 100%) with Silkscreen count-up on ScrollTrigger enter and renders static values under prefers-reduced-motion"
    test: "Scroll #stats into view with normal motion and again with prefers-reduced-motion: reduce"
    expected: "Numerals animate smoothly 0 -> 0, 0 -> 3, 0 -> 6+, 0 -> 100% once on scroll enter, and render static final values immediately under reduced motion"
    why_human: "formatAnimatedStat is unit-tested in tests/phase4-trust.test.mjs:86-149 and GSAP ScrollTrigger is wired in PixelStatsBand.tsx:25-107, but live ScrollTrigger count-up rendering requires browser QA"
  - truth: "FaqAccordionSection supports WAI-ARIA role='tablist'/'tab' keyboard ArrowLeft/ArrowRight/Home/End navigation, accessible aria-expanded accordions, and 0.48 footer-hide telemetry dispatch"
    test: "Focus PARENTS tab, press ArrowRight/ArrowLeft/Home/End, toggle accordion buttons via Enter/Space, and scroll past #faq"
    expected: "Focus and aria-selected move cleanly between PARENTS and TECHNICAL tabs showing corresponding tabpanel while hiding the other; accordions expand/collapse and rotate Plus icon"
    why_human: "resolveNextTabIndex is unit-tested and ARIA attributes + mounted hidden tabpanels exist in DOM/SSR, but live keyboard focus movement and interactive DOM state require browser QA"
  - truth: "KnightShieldCoreCanvas renders beveled ExtrudeGeometry shield with PMREMGenerator reflections, gating RAF strictly on #knight-curtain-seam, usePostPaintBoot, useReducedMotion, ResizeObserver, webglcontextlost, and .dispose()"
    test: "Verify 3D Knight Shield Core WebGL activity at scrollY = 0 vs scrolled to #knight-curtain-seam and under prefers-reduced-motion: reduce"
    expected: "RAF stays idle at scrollY = 0 behind upper curtain, starts smoothly as #knight-curtain-seam enters viewport + 280px, renders static frame under reduced motion, and cleans up on unmount/context loss"
    why_human: "isCurtainSeamVisible() and GPU disposal are implemented in KnightShieldCoreCanvas.tsx:549-776, but live RAF gating across sticky/static layouts requires Chromium Performance/DevTools inspection"
  - truth: "KnightShieldCoreCanvas supports drag-to-orbit inertia, <= 6px click Raycaster pulse + lazy gesture Web Audio chord (closed on unmount), and live switching across 3 armor skins"
    test: "Verify zero AudioContext console warnings before interaction, drag shield to orbit, click/tap shield (<= 6px) and press Enter/Space, toggle Sound ON/Muted, and switch all 3 skins"
    expected: "Dragging orbits with inertia without triggering pulse; clicking/tapping or pressing Enter triggers recoil shockwave + Web Audio chord when Sound ON (silent when Muted); Obsidian Chrome, Electric Blue Plasma, and Stealth Carbon update materials in-place"
    why_human: "Gesture math is unit-tested in tests/phase4-trust.test.mjs:192-253, but pointer drag feel, WebGL material lighting, and Web Audio playback/autoplay compliance require live browser and audio verification"
  - truth: "KnightCurtainFooter switches sticky bottom-0 z-[10] vs static relative z-[25] via ResizeObserver + shouldEnableCurtainSticky, uncovers onFocusCapture Tab focus, and displays KNIGHT wordmark & links cleanly"
    test: "Check desktop 1440x900 sticky curtain lift, Tab from #faq into footer controls, short viewport fallback, and mobile 390x844 static flow"
    expected: "Desktop uncovers sticky footer cleanly as curtain lifts; Tab focus inside footer scrolls to bottom; mobile 390x844 and reduced-motion drop to static flow with zero horizontal scrollbar or clipped controls"
    why_human: "shouldEnableCurtainSticky is unit-tested in tests/phase4-trust.test.mjs:254-261 and ResizeObserver/onFocusCapture are wired in KnightCurtainFooter.tsx:37-93, but real viewport layout geometry requires Playwright/browser QA"
human_verification:
  - test: "Desktop 1440x900 End-to-End Phase 4 Visual & Curtain Flow"
    expected: "Smooth #111111 -> #38f9ff/#b0f837 WebGL plasma wave -> opaque #f4f4f4 #benefits grid (zero green KnightSparkleField bleed, crisp #0c0e12 contrast, 5x5 LED pulse on hover) -> #111111 #stats Silkscreen count-up & #faq tabs/accordions -> curtain lifts cleanly uncovering sticky <footer> with edge-to-edge KNIGHT wordmark and interactive 3D Shield Core; HUD displays 08 BENEFITS -> 09 STATS -> 10 FAQ and hides cleanly above <footer>."
    why_human: "Visual shader color parity, sparkle isolation, scroll-triggered count-up, and sticky curtain reveal cannot be verified purely from static code/unit tests."
  - test: "Mobile 390x844 & Short-Viewport Responsive Fallback"
    expected: "Zero horizontal scrollbar across all Phase 4 bands; KnightCurtainFooter drops cleanly to static flow (relative z-[25]) on < 768px or when height > 0.92 * vh so no links, swatches, or 3D shield clip off-screen; touch drag rotates shield and tap triggers recoil pulse."
    why_human: "ResizeObserver layout fallback and touch gesture behavior depend on actual browser viewport geometry."
  - test: "Reduced Motion Sweep (prefers-reduced-motion: reduce)"
    expected: "PlasmaDividerCanvas renders crisp inline SVG wave crest; 5x5 LED dots stay static; #stats counters show final values immediately; KnightShieldCoreCanvas renders a static 3D shield frame (skin switching & mute toggle remain functional); KnightCurtainFooter renders in static document flow."
    why_human: "Browser media-query rendering and static WebGL frame behavior require visual inspection under emulated reduced motion."
  - test: "Keyboard Navigation, Focus Curtain Reveal & Lazy Web Audio Gate"
    expected: "#faq tabs switch and move focus on ArrowLeft/ArrowRight/Home/End; accordion buttons toggle via Space/Enter; Tabbing from #faq into footer controls triggers onFocusCapture scroll reveal; zero AudioContext autoplay warnings appear before user click/Enter; Sound ON / Muted toggles audio output cleanly across all 3 armor skins."
    why_human: "Browser autoplay policy compliance, Web Audio synthesis output, and real keyboard focus/scroll behavior require interactive browser QA (tracked for Phase 5 PERF-01 Playwright pass)."
---

# Phase 4: WebGL Plasma Rim, Wireframe Spec Grid, FAQ & 3D Knight Shield Footer Verification Report

**Phase Goal:** Implement Three.js electric-blue plasma transition wave, dashed wireframe spec grid (`#benefits`) with LED dot-matrix icons, pixel-font `#stats`, tabbed `#faq` accordions, and sticky curtain-reveal `<footer>` featuring the interactive 3D Armored Knight Shield Core (`TRST-01`, `TRST-02`, `TRST-03`).
**Verified:** 2026-11-29T18:57:12Z
**Status:** human_needed
**Re-verification:** No — initial verification

> **Summary Verdict:** **0 code gaps, 0 stub artifacts, 0 broken links, 0 linter/type/build failures.** All automated unit suites (`23/23` tests passing, including `5/5` in `tests/phase4-trust.test.mjs`), `npx next typegen`, `npx tsc --noEmit`, `npm run lint`, and `npm run build` (`8/8` static routes, `.next/server/app/index.html` `453,482` bytes) passed cleanly after all edits. Remaining runtime WebGL/shader/Web Audio/scroll/viewport behaviors are present and wired in code and routed to `human_verification` per `04-VALIDATION.md` Post-Execution Browser QA Matrix (and Phase 5 `PERF-01`).

## Goal Achievement

### Observable Truths

| # | Plan | Truth | Status | Evidence |
| --- | ---- | ----- | ------ | -------- |
| 1 | 04-01 | `src/lib/phase4-trust.ts` exports strict Node v24 strip-types datasets & pure functions passing `node --test tests/phase4-trust.test.mjs` | ✓ VERIFIED | `src/lib/phase4-trust.ts:1-571` (zero `enum`, `@/`, `Math.random`, `Date.now`; all 14 functions/constants exported); `node --test tests/phase4-trust.test.mjs` passed `5/5` |
| 2 | 04-01 | All 6 `BENEFIT_SPECS` (`KB-SPEC-01..06`) carry valid 25-cell 5x5 binary LED bitmaps (`validateLedMatrix`) and bounded diagonal delays (`getLedPulseDelayMs`) | ✓ VERIFIED | `src/lib/phase4-trust.ts:82-179,359-387`; verified in `tests/phase4-trust.test.mjs:21-84` (distinct 25-bit patterns, delays `0..660ms`, invalid inputs clamped to `0`) |
| 3 | 04-01 | `parseStatDisplayToken` & `formatAnimatedStat` interpolate `PRODUCT_STATS` (`0`, `3`, `6+`, `100%`) clamping `NaN`/negative/`Infinity`; `resolveNextTabIndex` wraps `PARENTS` & `TECHNICAL` tab keys | ✓ VERIFIED | `src/lib/phase4-trust.ts:181-293,389-460`; verified against live `PRODUCT_STATS` in `tests/phase4-trust.test.mjs:86-190` |
| 4 | 04-01 | `SHIELD_ARMOR_SKINS` (3 skins), `classifyPointerGesture` (`<= 6px`), `clampShieldRotation`, `computeShieldPulseEnvelope`, and `shouldEnableCurtainSticky` bounds hold | ✓ VERIFIED | `src/lib/phase4-trust.ts:295-347,462-571`; verified in `tests/phase4-trust.test.mjs:192-262` |
| 5 | 04-01 | `src/app/globals.css` appends `.knight-blueprint-grid`, GPU-only `.knight-led-dot` / `knight-led-pulse`, and `.knight-curtain-shadow` with `prefers-reduced-motion` overrides leaving lines 1–566 intact | ✓ VERIFIED | `git diff src/app/globals.css` confirms lines 1–566 untouched; `src/app/globals.css:568-622` adds utilities with zero `100vw` and zero `transition: all` |
| 6 | 04-01 | `ScrollTelemetryHud.tsx` extends to `08 BENEFITS`, `09 STATS`, `10 FAQ` and hides (`stage: null`) when `#faq` clears above `vh * 0.48` | ⚠️ PRESENT_BEHAVIOR_UNVERIFIED | Stages & `isCurtainOverFooter(vh)` (`faqEl.getBoundingClientRect().bottom <= vh * 0.48`, `seamEl.top <= vh * 0.52`) wired in `ScrollTelemetryHud.tsx:6-45,64-234`; runtime scroll hide transition needs browser QA |
| 7 | 04-02 | `PlasmaDividerCanvas.tsx` gates direct `three@0.187.0` behind `usePostPaintBoot`, `useReducedMotion`, `IntersectionObserver`, `ResizeObserver`, `webglcontextlost`/`restored`, `.dispose()`, and inline SVG fallback | ⚠️ PRESENT_BEHAVIOR_UNVERIFIED | `PlasmaDividerCanvas.tsx:112-381` wires all lifecycle guards, SVG fallback (`332-371`), and `.dispose()` (`318-320`); runtime WebGL context loss & offscreen pause need browser QA |
| 8 | 04-02 | `PlasmaDividerCanvas` fragment shader outputs raw sRGB matching `#111111` (`0.06667`) -> `#38f9ff`/`#b0f837` crest -> `#f4f4f4` (`0.95686`) with zero tonal seam | ⚠️ PRESENT_BEHAVIOR_UNVERIFIED | `PLASMA_FRAG` (`PlasmaDividerCanvas.tsx:23-106`) omits `colorspace_fragment`, sets `NoToneMapping` (`149`), and clamps `ridge` in `[0.22, 0.78]` with `edgeMask`; visual seam parity needs browser QA |
| 9 | 04-02 | `BenefitsBlueprintGrid.tsx` renders `#benefits` opaque `z-[23] bg-blueprint text-blueprint-ink` masking `z-[18]` `KnightSparkleField`, 6 dashed cards, `#0c0e12` contrast, 5x5 LED icons, and step back to `#111111` | ✓ VERIFIED | `BenefitsBlueprintGrid.tsx:65-225` renders `#benefits`, `z-[23]`, `bg-blueprint`, `KB-SPEC-01..06`, 5x5 LED grids, and `#111111` bottom transition; prerendered in `.next/server/app/index.html` |
| 10 | 04-02 | `PixelStatsBand.tsx` renders `#stats` (`z-[5]` + `z-[25]`) reading `PRODUCT_STATS` with Silkscreen `font-pixel` ScrollTrigger count-up & reduced-motion static values | ⚠️ PRESENT_BEHAVIOR_UNVERIFIED | `PixelStatsBand.tsx:25-177` reads `PRODUCT_STATS`, renders static values in SSR/reduced-motion (`61-69,159`), and wires GSAP `ScrollTrigger` tween (`72-100`); live count-up animation needs browser QA |
| 11 | 04-02 | `FaqAccordionSection.tsx` renders `#faq` (`z-[5]` + `z-[25]`) with WAI-ARIA `tablist`/`tab`/`tabpanel`, keyboard `ArrowLeft`/`ArrowRight`/`Home`/`End`, `aria-expanded` accordions, and `0.48` telemetry | ⚠️ PRESENT_BEHAVIOR_UNVERIFIED | `FaqAccordionSection.tsx:47-275` mounts both `PARENTS` and `TECHNICAL` `role="tabpanel"` nodes with `hidden`, `resolveNextTabIndex`, and `aria-expanded`; live keyboard/DOM interaction needs browser QA |
| 12 | 04-03 | `KnightShieldCoreCanvas.tsx` constructs procedural beveled `ExtrudeGeometry` shield + `PMREMGenerator` lighting with RAF gated on `#knight-curtain-seam`, `usePostPaintBoot`, `useReducedMotion`, `ResizeObserver`, `webglcontextlost`, `.dispose()` | ⚠️ PRESENT_BEHAVIOR_UNVERIFIED | `KnightShieldCoreCanvas.tsx:87-121,167-776` builds `ExtrudeGeometry` chassis/helm/visor, bakes+disposes `PMREMGenerator`, gates RAF on `isCurtainSeamVisible()` (`549-568`), and disposes all GPU assets (`757-772`); runtime seam gating needs browser QA |
| 13 | 04-03 | `KnightShieldCoreCanvas.tsx` supports drag-to-orbit inertia, `<= 6px` Raycaster click pulse + lazy gesture Web Audio chord (closed on unmount), and 3 live armor skins | ⚠️ PRESENT_BEHAVIOR_UNVERIFIED | `KnightShieldCoreCanvas.tsx:32-85,148-165,414-478,619-705,778-787` implements lazy `AudioContext`, `setPointerCapture`, `Raycaster`, in-place skin updates, and unmount `close()`; live drag/audio/skin UX needs browser QA |
| 14 | 04-03 | `KnightCurtainFooter.tsx` switches `sticky bottom-0 z-[10]` vs `relative z-[25]` via `ResizeObserver` + `shouldEnableCurtainSticky`, uncovers via `onFocusCapture`, and renders swatches, mute, links, `.cta-tear`, and `KNIGHT` wordmark | ⚠️ PRESENT_BEHAVIOR_UNVERIFIED | `KnightCurtainFooter.tsx:37-341` implements uncapped `ResizeObserver`, `onFocusCapture` scroll reveal (`66-93`), 3 swatches, mute toggle, `/download*`, `PARENT_DASHBOARD_URL` `noopener noreferrer`, `.cta-tear`, and `KNIGHT` SVG; live viewport sticky/static layout needs browser QA |
| 15 | 04-03 | `src/app/page.tsx` wraps `#hero..#faq` in non-clipping curtain ending at `#knight-curtain-seam`, mounts all Phase 4 components without placeholders, and preserves `SECTION_ANCHORS.length === 10` & `PRODUCT_STATS` | ✓ VERIFIED | `src/app/page.tsx:1-52`, `git diff src/config/knight.ts` empty, `tests/knight.test.mjs` passes, and `.next/server/app/index.html` confirms exact DOM order |
| 16 | 04-03 | Full verification gate (`node --test`, `next typegen`, `tsc --noEmit`, `npm run lint`, `npm run build`) exits `0` | ✓ VERIFIED | Executed all gates directly after final edits: `23/23` unit tests pass, `typegen` 0, `tsc` 0, `lint` 0, `next build` (`8/8` static pages) 0 |

**Score:** 8/16 truths verified (8 present & wired, behavior-unverified pending live browser QA)

### Required Artifacts (Three-Level + Data-Flow Check)

| Artifact | Exists | Substantive (Lines) | Wired | Data Flows (Level 4) | Status |
| -------- | ------ | ------------------- | ----- | -------------------- | ------ |
| `src/lib/phase4-trust.ts` | ✓ | 571 lines; 14 exports | Imported by `tests/phase4-trust.test.mjs`, `BenefitsBlueprintGrid.tsx`, `PixelStatsBand.tsx`, `FaqAccordionSection.tsx`, `KnightShieldCoreCanvas.tsx`, `KnightCurtainFooter.tsx` | Static typed specs, FAQ entries, skin configs, pure math | ✓ VERIFIED |
| `tests/phase4-trust.test.mjs` | ✓ | 262 lines; 5 `test()` blocks | Imports `../src/lib/phase4-trust.ts` & `../src/config/knight.ts` | Verifies all contracts directly (`5/5` pass) | ✓ VERIFIED |
| `src/app/globals.css` | ✓ | 622 lines (568–622 Phase 4) | Imported by `src/app/layout.tsx:3`, classes used in `BenefitsBlueprintGrid.tsx` & `src/app/page.tsx` | CSS tokens & keyframe rules | ✓ VERIFIED |
| `src/components/ScrollTelemetryHud.tsx` | ✓ | 312 lines | Mounted in `src/app/page.tsx:49`; listens to `knight:telemetry-stage` & DOM IDs | Reads `#benefits`/`#stats`/`#faq`/`#knight-curtain-seam` | ⚠️ RUNTIME_UNEXERCISED |
| `src/components/PlasmaDividerCanvas.tsx` | ✓ | 381 lines | Mounted in `src/app/page.tsx:36` | Shader uniforms (`uTime`, `uScrollVel`, `uPointerX`, `uPointerProx`) | ⚠️ RUNTIME_UNEXERCISED |
| `src/components/BenefitsBlueprintGrid.tsx` | ✓ | 227 lines | Mounted in `src/app/page.tsx:37` | Renders `BENEFIT_SPECS` + `SECTION_ANCHORS` (`benefits`) | ✓ VERIFIED |
| `src/components/PixelStatsBand.tsx` | ✓ | 177 lines | Mounted in `src/app/page.tsx:38` | Reads `PRODUCT_STATS` (`0`, `3`, `6+`, `100%`) directly | ⚠️ RUNTIME_UNEXERCISED |
| `src/components/FaqAccordionSection.tsx` | ✓ | 276 lines | Mounted in `src/app/page.tsx:39` | Renders `FAQ_TABS` & `FAQ_ITEMS` (12 items) | ⚠️ RUNTIME_UNEXERCISED |
| `src/components/KnightShieldCoreCanvas.tsx` | ✓ | 819 lines | Mounted in `src/components/KnightCurtainFooter.tsx:146` | Reads `SHIELD_ARMOR_SKINS` via `getArmorSkinById` | ⚠️ RUNTIME_UNEXERCISED |
| `src/components/KnightCurtainFooter.tsx` | ✓ | 343 lines | Mounted in `src/app/page.tsx:48` | Reads `INSTALLERS`, `PARENT_DASHBOARD_URL`, `BRAND_NAME`, `SHIELD_ARMOR_SKINS` | ⚠️ RUNTIME_UNEXERCISED |
| `src/app/page.tsx` | ✓ | 52 lines | Root `/` route | Server component wiring full Phase 1–4 composition | ✓ VERIFIED |

### Key Link Verification

| From | To | Via | Status | Details |
| ---- | -- | --- | ------ | ------- |
| `tests/phase4-trust.test.mjs` | `src/lib/phase4-trust.ts` & `src/config/knight.ts` | Direct native Node v24 strip-types ESM imports (`lines 3-19`) | ✓ WIRED | `5/5` tests pass (`node --test tests/phase4-trust.test.mjs`) |
| `src/components/ScrollTelemetryHud.tsx` | `#benefits`, `#stats`, `#faq`, `#knight-curtain-seam` & `knight:telemetry-stage` | `ORDERED_STAGES`, `STAGE_LABELS`, `IntersectionObserver`, `isCurtainOverFooter(vh)` (`lines 21-45,85-233`) | ✓ WIRED | Dispatches & listens cleanly across all 10 stages |
| `src/app/globals.css` | `BenefitsBlueprintGrid.tsx` & `src/app/page.tsx` | `.knight-blueprint-grid`, `.knight-led-dot`, `.knight-curtain-shadow` (`globals.css:569-622`) | ✓ WIRED | Applied at `BenefitsBlueprintGrid.tsx:68,155` & `page.tsx:21` |
| `src/components/BenefitsBlueprintGrid.tsx` | `src/lib/phase4-trust.ts` & `src/config/knight.ts` | `BENEFIT_SPECS`, `getLedPulseDelayMs`, `SECTION_ANCHORS` (`lines 6-7`) | ✓ WIRED | All 6 `KB-SPEC-01..06` cards & 25-cell LEDs rendered |
| `src/components/PixelStatsBand.tsx` | `src/config/knight.ts` & `src/lib/phase4-trust.ts` | `PRODUCT_STATS`, `SECTION_ANCHORS`, `formatAnimatedStat` (`lines 6-7`) | ✓ WIRED | Single-sourced `["0", "3", "6+", "100%"]`; `knight.ts` untouched |
| `src/components/FaqAccordionSection.tsx` | `src/lib/phase4-trust.ts` & `src/config/knight.ts` | `FAQ_TABS`, `FAQ_ITEMS`, `resolveNextTabIndex`, `SECTION_ANCHORS` (`lines 7-13`) | ✓ WIRED | Both `faq-panel-parents` & `faq-panel-technical` mounted in DOM/SSR |
| `src/components/KnightShieldCoreCanvas.tsx` | `#knight-curtain-seam` & `src/lib/phase4-trust.ts` | `document.getElementById(curtainSeamId)` in `IntersectionObserver` + `scroll` (`lines 132,549-617`) | ✓ WIRED | Seam sentinel exists at `src/app/page.tsx:41-45` |
| `src/components/KnightCurtainFooter.tsx` | `src/lib/phase4-trust.ts` & `src/config/knight.ts` | `SHIELD_ARMOR_SKINS`, `shouldEnableCurtainSticky`, `INSTALLERS`, `PARENT_DASHBOARD_URL` (`lines 6-12`) | ✓ WIRED | External link enforces `target="_blank" rel="noopener noreferrer"` (`278-280`) |
| `src/app/page.tsx` | Phase 4 sections & `KnightCurtainFooter` | Sequential mount inside `knight-curtain-shadow` (`lines 19-50`) | ✓ WIRED | No `overflow-hidden`; zero `downstreamAnchors` placeholder markup |

### Behavioral Spot-Checks & Build Verification

| Check | Command | Result | Status |
| ----- | ------- | ------ | ------ |
| Phase 4 unit suite | `node --test tests/phase4-trust.test.mjs` | `5` tests, `5` passed, `0` failed (`145.30ms`) | ✓ PASS |
| Full unit test suite | `node --test tests/*.test.mjs` | `23` tests, `23` passed, `0` failed (`212.04ms`; `command-palette`, `knight`, `phase3-showcase`, `phase4-trust`, `scroll-math`) | ✓ PASS |
| Next.js route typegen | `npx next typegen` | Exited `0` (`✓ Types generated successfully`) | ✓ PASS |
| TypeScript check | `npx tsc --noEmit` | Exited `0` | ✓ PASS |
| ESLint check | `npm run lint` | Exited `0` (zero errors/warnings) | ✓ PASS |
| Production build | `npm run build` | Exited `0` (`Compiled successfully in 998ms`, `TypeScript in 2.8s`, `8/8` static routes in `5.2s`) | ✓ PASS |
| Prerendered HTML verification | Node inspection on `.next/server/app/index.html` | `453,482` bytes; `0` missing tokens across all 23 Phase 4 tokens; DOM order `benefits (376290) < stats (403457) < faq (407558) < knight-curtain-seam (429043) < footer (429134)` | ✓ PASS |
| `src/config/knight.ts` invariant | `git diff src/config/knight.ts` | Empty diff (`PRODUCT_STATS` `["0", "3", "6+", "100%"]`, `SECTION_ANCHORS.length === 10` untouched) | ✓ PASS |

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
| ----------- | ----------- | ----------- | ------ | -------- |
| `TRST-01` | `04-01`, `04-02` | Three.js electric-blue (`#38f9ff`) WebGL plasma divider wave transitioning into dashed wireframe blueprint grid (`#benefits`) with 5×5 LED dot-matrix icons | ✓ CODE_VERIFIED (Browser QA pending) | `PlasmaDividerCanvas.tsx`, `BenefitsBlueprintGrid.tsx`, `src/lib/phase4-trust.ts`, `src/app/globals.css`, `tests/phase4-trust.test.mjs` |
| `TRST-02` | `04-01`, `04-02` | Giant pixel-font `#stats` counters (`0`, `3`, `6+`, `100%`) + tabbed `PARENTS` / `TECHNICAL` `#faq` accordions + 10-stage HUD | ✓ CODE_VERIFIED (Browser QA pending) | `PixelStatsBand.tsx`, `FaqAccordionSection.tsx`, `ScrollTelemetryHud.tsx`, `src/lib/phase4-trust.ts`, `src/config/knight.ts` |
| `TRST-03` | `04-01`, `04-03` | Sticky curtain-reveal `<footer>` revealing giant edge-to-edge `KNIGHT` wordmark + orbitable, clickable Three.js 3D Armored Knight Shield Core with click pulse, Web Audio sound, and 3 swappable armor skins | ✓ CODE_VERIFIED (Browser QA pending) | `KnightShieldCoreCanvas.tsx`, `KnightCurtainFooter.tsx`, `src/app/page.tsx`, `src/lib/phase4-trust.ts` |

Orphaned Phase 4 requirements: **None** (`TRST-01`, `TRST-02`, `TRST-03` all claimed and implemented).

### Anti-Patterns Found

| File | Line | Pattern | Severity | Impact |
| ---- | ---- | ------- | -------- | ------ |
| `src/lib/phase4-trust.ts` | `440, 459` | `return null;` (`resolveNextTabIndex`) | ℹ️ Info | Intended WAI-ARIA return for non-navigation keys (`tests/phase4-trust.test.mjs:187-189`) |
| `src/components/ScrollTelemetryHud.tsx` | `100, 128` | `return null;` (`isCurtainOverFooter`) | ℹ️ Info | Intended stage clear when curtain reveals `<footer>` |
| All 11 inspected Phase 4 files | — | `TBD`/`FIXME`/`XXX`/`TODO`/`HACK`/`PLACEHOLDER`, `overflow-hidden`, `100vw`, `Math.random`, `dangerouslySetInnerHTML`, `console.log` | — | **0 matches** found |

### Human Verification Required

1. **Desktop Viewport (`1440x900`) End-to-End Flow:** Verify seamless `#111111` -> `#38f9ff`/`#b0f837` WebGL plasma crest -> opaque `#f4f4f4` `#benefits` grid (zero `KnightSparkleField` bleed, `#0c0e12` contrast, hover 5×5 LED wave) -> `#111111` `#stats` Silkscreen count-up & `#faq` tabs/accordions -> curtain lift uncovering sticky `<footer>` with edge-to-edge `KNIGHT` wordmark & 3D Shield Core, and `ScrollTelemetryHud` (`08 BENEFITS` -> `09 STATS` -> `10 FAQ` -> auto-hide).
2. **Mobile Viewport (`390x844`) & Short-Viewport Sticky Guard:** Confirm zero horizontal scrollbar, static flow fallback (`relative z-[25]`) on `< 768px` or `footerHeight > 0.92 * vh`, and responsive touch orbit + tap pulse.
3. **Reduced Motion (`prefers-reduced-motion: reduce`):** Confirm `PlasmaDividerCanvas` displays inline SVG crest, 5×5 LED dots remain static, `#stats` shows final values immediately, `KnightShieldCoreCanvas` renders static frame (skins/mute remain active), and `<footer>` renders statically.
4. **Keyboard Navigation & Lazy Web Audio Gate:** Confirm `#faq` `ArrowLeft`/`ArrowRight`/`Home`/`End` tab navigation + `Space`/`Enter` accordion toggles, Tab focus reveal into `<footer>` (`onFocusCapture`), zero `AudioContext` warnings before user click/Enter, and working `Sound ON` / `Muted` toggle across `Obsidian Chrome`, `Electric Blue Plasma`, and `Stealth Carbon`.

### Gaps Summary

No code, wiring, type, lint, or build gaps were found across Phase 4 (`TRST-01`, `TRST-02`, `TRST-03`). All 11 target artifacts exist, are substantive, and are properly wired into `src/app/page.tsx` and `.next/server/app/index.html`. Overall status is marked `human_needed` strictly because 8 runtime/visual/audio/browser behaviors lack automated headless browser assertions in Phase 4 and await live browser verification per `04-VALIDATION.md` (and Phase 5 `PERF-01`).

---

_Verified: 2026-11-29T18:57:12Z_
_Verifier: Antigravity (gsd-verifier)_
