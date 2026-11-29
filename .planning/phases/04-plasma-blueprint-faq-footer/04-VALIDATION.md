---
phase: 04-plasma-blueprint-faq-footer
slug: plasma-blueprint-faq-footer
status: pending-verification
nyquist_compliant: true
wave_0_complete: false
created: 2026-11-29
updated: 2026-11-29
---

# Phase 4 — Nyquist Validation Architecture

> Validation contract for Phase 4 (`TRST-01`, `TRST-02`, `TRST-03`), derived from `04-RESEARCH.md` and enforced across Phase 4 plans.

## Test Infrastructure

| Property | Value |
|----------|-------|
| Framework | Node.js built-in test runner (`node:test` + `node:assert/strict`) on Node `v24.13.0` |
| Type Execution | Native strip-types `.ts` imports from `.mjs` suites (zero `@/` aliases, zero `enum`, zero external runtime imports in `src/lib/phase4-trust.ts`) |
| Static Gates | `npx next typegen`, `npx tsc --noEmit`, `npm run lint` (`eslint-config-next` React 19 rules) |
| Production Build | `npm run build` (`BypassSandbox: true` required on Windows for `next/font/google` font downloads) |
| Quick Command | `node --test tests/phase4-trust.test.mjs tests/knight.test.mjs` |
| Full Automated Command | `node --test tests/*.test.mjs; npx next typegen; npx tsc --noEmit; npm run lint` |

## Sampling Cadence

- **Per task:** Run task `<verify><automated>` block (strictly checking `<fails_when>` exit criteria) plus `npx next typegen; npx tsc --noEmit; npm run lint` when TypeScript/CSS files change.
- **Per wave merge:** Run Full Automated Command (`node --test tests/*.test.mjs` across all `.mjs` suites + `typegen` + `tsc --noEmit` + `eslint`).
- **Phase completion gate:** Full Automated Command passes 100% AND `npm run build` (`BypassSandbox: true`) exits `0` prior to updating `SUMMARY` / `VERIFICATION` and handing off to Phase 5 live Playwright QA.

## Per-Requirement Verification Map

| Req ID | Target Components / Modules | Automated Verification | Key Assertions |
|--------|-----------------------------|------------------------|----------------|
| `TRST-01` | `src/lib/phase4-trust.ts`, `tests/phase4-trust.test.mjs`, `src/components/PlasmaDividerCanvas.tsx`, `src/components/BenefitsBlueprintGrid.tsx`, `src/app/globals.css` | `node --test tests/phase4-trust.test.mjs` + `npx tsc --noEmit` + `npm run lint` | `BENEFIT_SPECS` length `=== 6` (`KB-SPEC-01`..`KB-SPEC-06`), every `ledMatrix` passes `validateLedMatrix` (`length === 25`, binary `0 \| 1`), bounded `getLedPulseDelayMs`, `PlasmaDividerCanvas` uses direct `three` + `usePostPaintBoot` + `useReducedMotion` + `webglcontextlost` + `.dispose()` + inline SVG SSR/fallback, raw sRGB `#111111` (`0.06667`) -> `#f4f4f4` (`0.95686`), `#benefits` uses opaque `z-[23] bg-blueprint text-blueprint-ink` isolating `z-[18]` `KnightSparkleField` |
| `TRST-02` | `src/lib/phase4-trust.ts`, `tests/phase4-trust.test.mjs`, `src/components/PixelStatsBand.tsx`, `src/components/FaqAccordionSection.tsx`, `src/components/ScrollTelemetryHud.tsx` | `node --test tests/phase4-trust.test.mjs tests/knight.test.mjs` + `npx tsc --noEmit` + `npm run lint` | `PRODUCT_STATS` single-sourced (`["0", "3", "6+", "100%"]`) and `SECTION_ANCHORS.length === 10` untouched; `parseStatDisplayToken` & `formatAnimatedStat` cleanly interpolate `0`..`100%`, `0`..`6+`, `0`..`3`, `0` and clamp `NaN`/negative/`Infinity`; `FAQ_TABS` (`parents`, `technical`) with `>= 5` unique items each; `resolveNextTabIndex` wraps `ArrowLeft`/`ArrowRight`/`Home`/`End`; WAI-ARIA `role="tablist"`/`role="tab"`/`role="tabpanel"` + `aria-expanded` accordions; `ScrollTelemetryHud` extended to `"08 BENEFITS"`, `"09 STATS"`, `"10 FAQ"` and hides when `#faq` bottom clears above `vh * 0.48` |
| `TRST-03` | `src/lib/phase4-trust.ts`, `tests/phase4-trust.test.mjs`, `src/components/KnightShieldCoreCanvas.tsx`, `src/components/KnightCurtainFooter.tsx`, `src/app/page.tsx` | `node --test tests/phase4-trust.test.mjs tests/knight.test.mjs` + `npx next typegen; npx tsc --noEmit; npm run lint` + `npm run build` | All 3 `SHIELD_ARMOR_SKINS` (`obsidian-chrome`, `electric-plasma`, `stealth-carbon`) valid; `classifyPointerGesture` disambiguates `<= 6px` click vs drag; `clampShieldRotation` & `computeShieldPulseEnvelope` bounded; `shouldEnableCurtainSticky` returns `false` on `reducedMotion`, `< 768px`, or `footerHeight > vh * 0.92`; `KnightShieldCoreCanvas` gates RAF on `#knight-curtain-seam` (not sticky `footerRef`), uses `ExtrudeGeometry` + `PMREMGenerator` + lazy `AudioContext.resume()` inside user gesture + mute toggle + `.dispose()`; `page.tsx` curtain wrapper uses NO `overflow-hidden` (`html, body` keeps `overflow-x: clip`) and unmounts `downstreamAnchors` placeholder |

## Manual & Browser QA Verification Matrix (Post-Execution)

| Check | Target Condition | Expected Outcome |
|-------|------------------|------------------|
| Desktop Viewport | `1440×900` | Smooth `#dashboard` (`#111111`) -> `#38f9ff`/`#b0f837` WebGL plasma wave -> opaque `#f4f4f4` `#benefits` grid (zero green mist bleed, high contrast `#0c0e12` text, 5×5 LED icons pulse on hover) -> `#111111` `#stats` Silkscreen counters + `#faq` tabs/accordions -> curtain lifts cleanly uncovering `<footer>` with edge-to-edge `KNIGHT` wordmark and interactive 3D Knight Shield Core; HUD reads `"08 BENEFITS"` -> `"09 STATS"` -> `"10 FAQ"` and hides cleanly over `<footer>` |
| Mobile Viewport | `390×844` | Zero horizontal scrollbar; `KnightCurtainFooter` drops cleanly to `static` flow so no links or 3D shield clip off-screen; touch drag rotates shield and tap triggers pulse + sound |
| Reduced Motion | `prefers-reduced-motion: reduce` | `PlasmaDividerCanvas` displays static SVG crest; LED matrices & `#stats` numerals show crisp static final values; `KnightShieldCoreCanvas` renders static shield frame (skins/mute still functional); `<footer>` renders in `static` document flow |
| Keyboard & Audio Gate | Tab + Arrow keys + Click/Enter | `#faq` tabs navigate via `ArrowLeft`/`ArrowRight`/`Home`/`End`; accordions toggle via Space/Enter; Tabbing into `<footer>` uncovers sticky links cleanly; zero `AudioContext` autoplay warnings prior to user gesture; `Sound ON` / `Muted` toggles cleanly |

## Sign-Off

- [x] Every requirement (`TRST-01`, `TRST-02`, `TRST-03`) mapped to deterministic automated checks (`node:test`) and static/build gates (`typegen`, `tsc`, `lint`, `build`)
- [x] Sticky-bottom `IntersectionObserver`, `overflow-x: clip`, sRGB shader parity, and `AudioContext` gesture pitfalls explicitly covered
- [ ] Phase 4 implementation, `src/lib/phase4-trust.ts`, `tests/phase4-trust.test.mjs`, and `npm run build` executed green
