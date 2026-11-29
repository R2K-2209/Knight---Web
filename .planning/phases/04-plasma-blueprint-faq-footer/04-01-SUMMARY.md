---
phase: 04-plasma-blueprint-faq-footer
plan: 01
subsystem: trust-contracts-css-telemetry
tags: [node-strip-types, led-matrix, stats, faq, armor-skins, css-blueprint, telemetry-hud]
dependency_graph:
  requires:
    - src/config/knight.ts
    - src/lib/use-reduced-motion.ts
  provides:
    - src/lib/phase4-trust.ts
    - tests/phase4-trust.test.mjs
    - src/app/globals.css
    - src/components/ScrollTelemetryHud.tsx
  affects:
    - src/components/BenefitsBlueprintGrid.tsx
    - src/components/PixelStatsBand.tsx
    - src/components/FaqAccordionSection.tsx
    - src/components/KnightShieldCoreCanvas.tsx
    - src/components/KnightCurtainFooter.tsx
tech_stack:
  added: []
  patterns:
    - Node v24 native strip-types pure TS module with zero runtime imports
    - GPU-only transform/opacity LED pulse keyframes with reduced-motion guards
    - Passive scroll-threshold boundary HUD auto-hide over sticky curtain footer
key_files:
  created:
    - src/lib/phase4-trust.ts
    - tests/phase4-trust.test.mjs
  modified:
    - src/app/globals.css
    - src/components/ScrollTelemetryHud.tsx
decisions:
  - Kept src/config/knight.ts untouched so PRODUCT_STATS (["0", "3", "6+", "100%"]) and SECTION_ANCHORS (10 items) remain single-sourced and invariant-compatible.
  - Added swatchHex and visorHex on ShieldArmorSkin alongside metalness, roughness, clearcoat, clearcoatRoughness, emissiveIntensity, and audioBaseHz so downstream 04-03 KnightShieldCoreCanvas and KnightCurtainFooter swatches consume one typed contract.
  - Guarded ScrollTelemetryHud setActiveStage updates inside IntersectionObserver, knight:telemetry-stage, and passive scroll callbacks via isCurtainOverFooter(vh) so state updates only on boundary transitions with zero per-frame scroll churn.
metrics:
  completed_date: "2026-11-30"
  tasks_completed: 2
  files_created: 2
  files_modified: 2
status: complete
actuals:
  tokens: 9432
  tasks: 2
  commits: 0
  plan_head_before: a6898cf31568546a01deebf8618331762358afb3
  plan_head_after: a6898cf31568546a01deebf8618331762358afb3
---

# Phase 4 Plan 01: Trust Contracts, CAD Blueprint CSS & 10-Stage Telemetry Summary

Pure Node v24 strip-types Phase 4 trust contract module (`phase4-trust.ts` + `phase4-trust.test.mjs`), CAD blueprint/LED/curtain CSS utilities in `globals.css`, and 10-stage `ScrollTelemetryHud` (`01 SHIELD`..`10 FAQ`) with automatic sticky-footer hide protection.

## What Was Built

1. **Task 1 (`tracer`, `tdd="true"`): Pure Trust Contract & Unit Suite**
   - Created [src/lib/phase4-trust.ts](file:///c:/Users/Ranjit%20Kadam/Documents/Knight-Web/src/lib/phase4-trust.ts) compatible with Node `v24.13.0` native strip-types (no `enum`, no namespaces, no parameter properties, no `@/` aliases, no runtime imports, no `Math.random` / `Date.now`):
     - `BENEFIT_SPECS` (`KB-SPEC-01`..`KB-SPEC-06`) with distinct 25-cell `(0 | 1)` `ledMatrix` bitmaps, `validateLedMatrix`, and `getLedPulseDelayMs`.
     - `parseStatDisplayToken` and `formatAnimatedStat` supporting `"0"`, `"3"`, `"6+"`, and `"100%"` with `NaN`, negative, and `±Infinity` clamping.
     - `FAQ_TABS` (`PARENTS`, `TECHNICAL`), `FAQ_ITEMS` (6 parent + 6 technical unique items), and `resolveNextTabIndex` (`ArrowLeft`/`ArrowRight` wraparound, `Home`/`End`).
     - `SHIELD_ARMOR_SKINS` (`Obsidian Chrome`, `Electric Blue Plasma`, `Stealth Carbon`), `getArmorSkinById`, `classifyPointerGesture`, `clampShieldRotation`, `computeShieldPulseEnvelope`, and `shouldEnableCurtainSticky`.
   - Created [tests/phase4-trust.test.mjs](file:///c:/Users/Ranjit%20Kadam/Documents/Knight-Web/tests/phase4-trust.test.mjs) following RED → GREEN TDD against `src/lib/phase4-trust.ts` and read-only `PRODUCT_STATS` from `src/config/knight.ts`.

2. **Task 2: CAD Blueprint CSS Utilities & 10-Stage `ScrollTelemetryHud`**
   - Appended Phase 4 utilities cleanly after line 566 of [src/app/globals.css](file:///c:/Users/Ranjit%20Kadam/Documents/Knight-Web/src/app/globals.css) (lines 1–566 preserved intact): `.knight-blueprint-grid` (28px/140px `#0c0e12` hairline CAD grid over `#f4f4f4`), GPU-only `@keyframes knight-led-pulse` (`transform` and `opacity` only), `.knight-led-dot`, `.knight-curtain-shadow`, and `@media (prefers-reduced-motion: reduce)` overrides on `.knight-led-dot`.
   - Updated [src/components/ScrollTelemetryHud.tsx](file:///c:/Users/Ranjit%20Kadam/Documents/Knight-Web/src/components/ScrollTelemetryHud.tsx) to extend `TelemetryStage`, `ORDERED_STAGES`, `STAGE_LABELS`, and `visibleRatios` with `"benefits"` (`"08 BENEFITS"`), `"stats"` (`"09 STATS"`), and `"faq"` (`"10 FAQ"`), adding `isCurtainOverFooter(vh)` (`#faq` `bottom <= vh * 0.48` or `#knight-curtain-seam` `top <= vh * 0.52`) across `resolveFallbackStageFromDom()`, `pickHighestVisibleStage()`, `IntersectionObserver`, `knight:telemetry-stage` listener, and a lightweight passive `scroll` listener with full listener/observer cleanup.

## Verification Outputs Observed

- **TDD RED check (`node --test tests/phase4-trust.test.mjs`):** Failed as expected with `ERR_MODULE_NOT_FOUND` prior to creating `src/lib/phase4-trust.ts`.
- **Unit Test Suites (`node --test tests/phase4-trust.test.mjs tests/knight.test.mjs tests/phase3-showcase.test.mjs tests/scroll-math.test.mjs tests/command-palette.test.mjs`):** `23/23` tests passing (`pass 23`, `fail 0`).
- **Static Token & Hygiene Checks (`node -e ...`):**
  - `src/lib/phase4-trust.ts`: zero forbidden TS keywords/aliases/non-deterministic calls; all required exports and tokens present.
  - `src/app/globals.css`: `.knight-blueprint-grid`, `.knight-led-dot`, `knight-led-pulse`, `.knight-curtain-shadow` verified; zero `100vw` or blanket `transition: all`.
  - `src/components/ScrollTelemetryHud.tsx`: `08 BENEFITS`, `09 STATS`, `10 FAQ`, `benefits`, `stats`, `faq`, `0.48`, `knight:telemetry-stage` verified.
- **Typegen & Typecheck (`npx next typegen` + `npx tsc --noEmit`):** Exit code `0` (`✓ Types generated successfully`).
- **ESLint (`npm run lint`):** Exit code `0`.

## Deviations from Plan

- Per `.planning/config.json` (`"auto_commit": false`) and execution constraints on this workspace, changes were verified cleanly on disk without running `git add`, `git commit`, or `git push` (`commits: 0` recorded accurately above).

## Known Stubs

None — stub scan across all 4 created/modified files returned zero `TODO`, `FIXME`, or placeholder patterns.

## Self-Check: PASSED

- Verified on disk: `src/lib/phase4-trust.ts` (572 lines), `tests/phase4-trust.test.mjs` (263 lines), `src/app/globals.css` (623 lines), `src/components/ScrollTelemetryHud.tsx` (313 lines).
- `src/config/knight.ts` remained untouched (`PRODUCT_STATS` `["0", "3", "6+", "100%"]`, `SECTION_ANCHORS.length === 10` passing in `tests/knight.test.mjs`).
