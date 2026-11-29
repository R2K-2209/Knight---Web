---
phase: 03-control-ecosystem-modes-timeline
slug: control-ecosystem-modes-timeline
status: pending-verification
nyquist_compliant: true
wave_0_complete: false
created: 2026-11-29
updated: 2026-11-29
---

# Phase 3 — Nyquist Validation Architecture

> Validation contract for Phase 3 (`SHW-02`, `SHW-03`, `SHW-04`), derived from `03-RESEARCH.md` and enforced across `03-01-PLAN.md`, `03-02-PLAN.md`, and `03-03-PLAN.md`.

## Test Infrastructure

| Property | Value |
|----------|-------|
| Framework | Node.js built-in test runner (`node:test` + `node:assert/strict`) on Node `v24.13.0` |
| Type Execution | Native strip-types `.ts` imports from `.mjs` suites (zero `@/` aliases, zero `enum`, zero external runtime imports in `phase3-showcase.ts`) |
| Static Gates | `npx next typegen`, `npx tsc --noEmit`, `npm run lint` (`eslint-config-next` React 19 rules) |
| Production Build | `npm run build` (`BypassSandbox: true` required on Windows for `next/font/google` font downloads) |
| Quick Command | `node --test tests/phase3-showcase.test.mjs tests/knight.test.mjs` |
| Full Automated Command | `node --test tests/phase3-showcase.test.mjs tests/scroll-math.test.mjs tests/knight.test.mjs tests/command-palette.test.mjs; npx next typegen; npx tsc --noEmit; npm run lint` |

## Dirty Working-Tree Reconciliation Gate

Concurrent draft edits exist in the workspace (`src/app/globals.css:399-526`, early-symbol drafts of `src/lib/phase3-showcase.ts` / `tests/phase3-showcase.test.mjs` / Phase 3 components, and `03-*-SUMMARY.md` / `03-VERIFICATION.md`, while `src/components/ScrollTelemetryHud.tsx` remains at its 155-line `"shield" | "engine" | null` baseline). During Wave 1–3 execution:
1. Wave 1 (`03-01`) replaces lines `398+` of `src/app/globals.css` cleanly (rather than appending after line `526`) and reconciles `src/lib/phase3-showcase.ts`, `tests/phase3-showcase.test.mjs`, and `src/components/ScrollTelemetryHud.tsx` deterministically to the verified contract.
2. Wave 2 (`03-02`) and Wave 3 (`03-03`) reconcile every component and `src/app/page.tsx` cleanly to match their respective plan contracts before running wave/phase verification.

## Sampling Cadence

- **Per task:** Run task `<verify><automated>` block (strictly checking `<fails_when>` exit criteria) plus `npx next typegen; npx tsc --noEmit; npm run lint` when TypeScript/CSS files change.
- **Per wave merge:** Run Full Automated Command (`node --test` across all 4 `.mjs` suites + `typegen` + `tsc --noEmit` + `eslint`).
- **Phase completion gate:** Full Automated Command passes 100% AND `npm run build` (`BypassSandbox: true`) exits `0` prior to updating `SUMMARY` / `VERIFICATION` and running `/gsd-verify-work`.

## Per-Requirement Verification Map

| Req ID | Plan / Task | Automated Verification | Key Assertions |
|--------|-------------|------------------------|----------------|
| `SHW-02` | `03-01` T1–T2, `03-02` T1–T2 | `node --test tests/phase3-showcase.test.mjs` + token/hygiene check | Deterministic `generateParticleBurstVectors` (capped `<= 16`, zero `Math.random`), `.knight-particle-dot` dimensions (`width/height: var(--burst-size, 6px)`), `#control` `Back to safety` + `Ask parent for permission` + approval toggle, `overflow-x-clip` (never `overflow-hidden`), `@supports (animation-timeline: view())` + GSAP `ScrollTrigger` fallback, 4 counter-moving `ECOSYSTEM_ROWS` (`computeEcosystemRowOffset`), clickable/hoverable `.knight-flip-card.is-flipped`, and `ScrollTelemetryHud` `"03 CONTROL"` / `"04 ECOSYSTEM"` without `#shield` overlap masking |
| `SHW-03` | `03-01` T1–T2, `03-02` T3 | `node --test tests/phase3-showcase.test.mjs` + token/lint check | `MODERATE`, `STRICT`, and `WALLED GARDEN` (`"walled_garden"`) presets (`getModeDefaultFilters`, `isPresetModified`), all 6 category switches (`Adult Content`, `Gambling & Betting`, `Social Media`, `Gaming Platforms`, `VPN & Proxy Sites`, `URL Shorteners`), `aria-expanded` / `aria-pressed` / `role="switch"`, sanitized `normalizeDomainInput` + `evaluateDomainPolicy` (`BLOCKED` vs `ALLOWED` JSX text nodes only), and `"05 MODES"` telemetry |
| `SHW-04` | `03-01` T1–T2, `03-03` T1–T3 | `node --test tests/phase3-showcase.test.mjs tests/knight.test.mjs` + `typegen`/`tsc`/`lint`/`build` | `computeTimelineTrackX` (`+0` normalized), GSAP `ScrollTrigger` (`pin: true`, `scrub: true`, `ease: "none"`, `anticipatePin: 1`, `invalidateOnRefresh: true`, `refreshPriority: 1`) measuring inner `trackViewportRef.current.clientWidth` + Prev/Next ScrollTrigger position sync (`st.start + ratio * (st.end - st.start)`), `.knight-carrier-beam` conduit, `#dashboard` tilted 3D preview (`PARENT_DASHBOARD_URL` `rel="noopener noreferrer"`), `Connected` pill, 4 tabs (`Controls`, `Time Limits`, `Activity`, `Overrides`), all 7 quick chips (`applyTimeLimitChip`), 4 schedules, `upsertDomainOverride` (`Always Block` / `Always Allow`), `"parent-control"` `/videos/parent-control.mp4` (`ThreatVideoCanvas` `"Live Sync Feed"`), `src/app/page.tsx` mounting order, and `SECTION_ANCHORS.length === 10` non-regression |

## Manual & Browser QA Verification Matrix (Post-Execution)

| Check | Target Condition | Expected Outcome |
|-------|------------------|------------------|
| Desktop Viewport | `1440×900` | `#hero -> #shield -> #engine -> #control -> #ecosystem -> #modes -> #timeline -> #dashboard` renders unified `#111111` surface with `z-[18]` `KnightSparkleField` visible behind `z-[25]` cards; HUD reads `"03 CONTROL"`..`"07 DASHBOARD"` in order |
| Mobile Viewport | `390×844` | Zero horizontal scrollbar; `.knight-flip-card` tiles flip cleanly on tap (`aria-pressed`); `#timeline` cards and `#dashboard` 4 tabs + 7 chips fit comfortably |
| Reduced Motion | `prefers-reduced-motion: reduce` | Zero forced pinning on `#timeline` (Prev/Next static strip works), zero particle burst/carrier pulse animations, immediate `.is-flipped` state transitions, zero `overflow-hidden` scroll traps |

## Sign-Off

- [x] Every Wave 1–3 task defines an executable `<automated>` check and explicit `<fails_when>` sibling
- [x] Zero unverified `node -e "..."` PowerShell escaping pitfalls (`\x22` hex escapes used cleanly)
- [ ] Wave 1–3 code & tests reconciled and green (`node --test`, `tsc --noEmit`, `npm run lint`, `npm run build`)
