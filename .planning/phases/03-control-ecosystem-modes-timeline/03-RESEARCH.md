# Phase 3: Clickable Block Screen, 180° Flip Wall, Security Modes & Timeline Morph - Research

**Researched:** 2026-11-29
**Domain:** Next.js 16.4.6 App Router (`Cache Components`), React 19, Tailwind CSS v4, CSS Scroll-Driven Animations (`animation-timeline: view()`), CSS 3D Transforms, GSAP 3.15.1 `ScrollTrigger` Pinned Horizontal Scrub, Lenis 1.3.29 Sync
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

#### 1. Evolved Design Tokens, Seamless Surface Continuity & Telemetry Wiring
- **Palette & Typography (from evolved `src/app/globals.css`):**
  - Surfaces: Obsidian `#08090b` (`bg-obsidian`), unified Slate `#111111` (`bg-slate-surface`) across all post-hero sections, Card `#1a1a1a` (`bg-card`).
  - Primary Electric Accent: **Medal Lime `#b0f837`** (`--color-electric: #b0f837`), NOT `#38f9ff` cyan. Cyan `#38f9ff` is secondary (`--color-electric-alt`), alongside Safe Green `#22c55e` (`--color-safe`), Threat Red `#ff4228` (`--color-alert`), Copy `#a3a3a3` (`--color-copy`), and Muted `#939393` (`--color-muted`).
  - Fonts: `font-display` (Orbitron), `font-sans` (Inter), `font-mono` (IBM Plex Mono), `font-pixel` (Silkscreen).
- **Seamless Stacking Context for `KnightSparkleField` (`z-[18]`):**
  - Every Phase 3 `<section>` (`#control`, `#ecosystem`, `#modes`, `#timeline`, `#dashboard`) MUST keep `<section className="relative ...">` without establishing a z-index stacking context or harsh horizontal `border-t` divider. Place backdrop slabs at `z-[5] bg-slate-surface` and interactive foreground stages at `z-[25]` so fixed `KnightSparkleField` (`z-[18]`) gleams continuously behind all Phase 3 foregrounds, matching `#shield` and `#engine`.
- **Telemetry & Reduced Motion Discipline:**
  - All sections integrate with `ScrollTelemetryHud` (`src/components/ScrollTelemetryHud.tsx`) by dispatching `"knight:telemetry-stage"` (`"control"`, `"ecosystem"`, `"modes"`, `"timeline"`, `"dashboard"` -> `"03 CONTROL"` .. `"07 DASHBOARD"`).
  - All animations honor `useReducedMotion()` (`src/lib/use-reduced-motion.ts`) and `@media (prefers-reduced-motion: reduce)` with full interactive access and zero forced pinning or motion traps.
  - Zero new npm packages: reuse `gsap@3.15.1` (`ScrollTrigger`), `lenis@1.3.29`, `lucide-react@1.83.0`, React 19, and Tailwind CSS v4.

#### 2. `#control` (`Website Blocked — Knight`) & `180°` 3D Flip Transition into `#ecosystem` (`SHW-02`)
- **Interactive `Website Blocked — Knight` Showcase (`#control`):**
  - Live interactive HTML/CSS browser block page displaying `KnightEmblemSvg`, selectable blocked URLs/categories (e.g., `aviator-bet.com` [`GAMBLING & BETTING`], `unblock-vpn.net` [`VPN & PROXY SITES`], `viral-shorts.social` [`SOCIAL MEDIA`]), block reason copy, and `SafeSearch ON` telemetry pill.
  - Working **`Back to safety`** button: transitions the simulated viewport to a safe destination confirmation (`knight://safe-home` / curated safe site) with instant reset/replay toggle.
  - Working **`Ask parent for permission`** button: spawns a deterministic radial particle burst using `.knight-particle-dot` (`--burst-x`, `--burst-y` in `src/app/globals.css`) and updates request state (`Sending to knight-dashboard.vercel.app...` -> `Permission Request Sent`), including an interactive simulated parent approval/deny preview toggle.
- **`180°` 3D Flip & 4 Counter-Moving Ecosystem Rows (`#ecosystem`):**
  - Smooth scroll-driven transition (`animation-timeline: view()` / `view-timeline` inside `@supports (animation-timeline: view())`, paired with a GSAP `ScrollTrigger` fallback when `view()` is unsupported and static accessible fallback under `prefers-reduced-motion: reduce`) executing a `rotateY(180deg)` reveal into `#ecosystem`.
  - `#ecosystem` renders **4 counter-moving ecosystem rows** (alternating horizontal drift: row 0 left, row 1 right, row 2 left, row 3 right) featuring curated & managed web apps, safe search, learning, video, and creator/social domains.
  - Interactive card flip uses the pre-seeded `.knight-flip-scene` / `.knight-flip-card` / `.knight-flip-face` / `.knight-flip-face-back` CSS classes (`src/app/globals.css`) inside an outer scroll wrapper so CSS scroll-driven transforms never override click/hover `.is-flipped` (`rotateY(180deg)`) states.
  - Horizontal clipping containers use `overflow-x-clip` (never `overflow-hidden`) so `view()` scroller lookups and sticky/pinned sections remain unbroken.

#### 3. `#modes` (`05 / SECURITY LEVELS`) (`SHW-03`)
- **3 Expandable Interactive Security Level Showcase Cards:**
  - `MODERATE` (Balanced Family Filter)
  - `STRICT` (Maximum Shield + Anti-Bypass Default)
  - `WALLED GARDEN` (Allowlist-Only Approved Sites)
  - Clicking/activating a card expands its policy rule breakdown (`aria-expanded`, `aria-pressed`) and updates the 6 category filter toggles below to that level's baseline rule preset.
- **6 Working Category Filter Toggles:**
  - `Adult Content`, `Gambling & Betting`, `Social Media`, `Gaming Platforms`, `VPN & Proxy Sites`, `URL Shorteners`.
  - Toggling individual categories marks custom policy adjustments live and updates an inline simulated URL policy tester (`BLOCKED` vs `ALLOWED`) powered by pure deterministic evaluation rules.

#### 4. `#timeline` Pinned Horizontal Scrub & Morph into `#dashboard` (`SHW-04`)
- **`#timeline` GSAP `ScrollTrigger` Pinned Horizontal Activity Timeline:**
  - Uses GSAP `ScrollTrigger` (`pin: true`, `scrub: true`, `ease: "none"`, `anticipatePin: 1`, `invalidateOnRefresh: true`) inside `gsap.context(..., sectionRef)` to horizontally scrub across chronological Knight Browser safety events (`SafeSearch & Image Blur`, `Gambling Blocked`, `Educational Safe Session`, `VPN/Proxy Bypass Halted`, `YouTube +30m Limit Hit`, `Parent Dashboard Override Synced`).
  - Wrapped in a dedicated non-conditional pin wrapper with `ctx.revert()` cleanup so React 19 DOM reconciliation never conflicts with GSAP `.pin-spacer`. Under `prefers-reduced-motion: reduce`, renders a static/scrollable strip with Prev/Next navigation buttons instead of pinning.
- **Morph / Handoff & `"parent-control"` Live Slot into `#dashboard`:**
  - Bridges the end of `#timeline` into `#dashboard` via `.knight-carrier-beam` telemetry conduit animation (`src/app/globals.css`).
  - Surface the prepped `"parent-control"` slot from `src/lib/threat-videos.ts` (`THREAT_VIDEO_SPECS`) cleanly inside `#dashboard` via an interactive `"Live Sync Feed"` preview card/toggle using `<ThreatVideoCanvas />` alongside the interactive HTML Parent Dashboard UI — so right now it renders the procedural `"parent-control"` Canvas 2D sync view and upgrades automatically to MP4 playback if `videoSrc` is populated later.
- **`#dashboard` Tilted 3D Clickable Parent Dashboard (`https://knight-dashboard.vercel.app`):**
  - Tilted 3D interactive preview frame linking to `PARENT_DASHBOARD_URL` (`target="_blank" rel="noopener noreferrer"`).
  - **Child Pairing Pill:** `Connected` (with interactive child profile switch / connection status indicator).
  - **4 Working Filter Tabs:** `Controls`, `Time Limits`, `Activity`, `Overrides`.
  - **7 Quick Time-Limit Chips:** `YouTube +30m`, `WhatsApp +20m`, `Instagram +15m`, `Roblox +45m`, `TikTok +15m`, `Netflix +45m`, `Discord +30m` updating interactive per-app daily allowances.
  - **Schedules:** `Every Day`, `Weekdays`, `Weekends`, `Custom Days` (with selectable weekday pills).
  - **Custom Overrides:** `Always Block`, `Always Allow` interactive domain override list & rule toggle.

### Agent's Discretion
- Exact component file names and split boundaries under `src/components/` (e.g. `ControlBlockShowcase.tsx`, `EcosystemFlipWall.tsx`, `SecurityModesShowcase.tsx`, `ActivityTimelineScrub.tsx`, `ParentDashboardPreview.tsx`) and pure helper module placement under `src/lib/` (e.g. `src/lib/phase3-showcase.ts`).
- Exact 24–32 curated apps/domains distributed across the 4 `#ecosystem` rows and their back-face protection badges, plus copy wording for the 6 `#timeline` activity cards.
- Exact micro-layout proportions, responsive grid breakpoints (`1440×900` desktop and `390×844` mobile), and optional Command Palette additions (while preserving `SECTION_ANCHORS.length === 10` tested by `tests/knight.test.mjs`).
- Choice of how `"Live Sync Feed"` (`"parent-control"` `ThreatVideoCanvas`) toggles or docks inside `#dashboard` (`Controls` / `Activity` tab or compact side preview drawer) so it enhances without hiding interactive HTML controls.

### Deferred Ideas (OUT OF SCOPE)
- WebGL electric plasma divider wave, dashed wireframe spec grid (`#benefits`) with 5×5 LED dot-matrix icons, giant pixel-font `#stats` counters, tabbed `PARENTS` / `TECHNICAL` `#faq` accordions, and sticky curtain-reveal `<footer>` with Three.js 3D Armored Knight Shield Core (Phase 4: `TRST-01`, `TRST-02`, `TRST-03`).
- Live Playwright/Chromium visual QA audit across desktop/mobile viewports and production bundle performance pass (Phase 5: `PERF-01`).
- Real backend persistence/authentication for `knight-dashboard.vercel.app` (out of scope — `Knight-Web` is a client-side interactive showcase; external dashboard stays linked via `PARENT_DASHBOARD_URL`).
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| `SHW-02` | Interactive `Website Blocked — Knight` showcase (`#control`) with working `Back to safety` & `Ask parent for permission` buttons + particle burst, transitioning via CSS `view-timeline` `rotateY(180deg)` flip into 4 counter-moving ecosystem rows (`#ecosystem`) | CSS 3D flip & particle burst rules (`.knight-flip-scene`, `.knight-flip-card`, `.knight-particle-dot`) added to `src/app/globals.css` in Plan `03-01` (baseline `globals.css` ends at line 397), `@supports (animation-timeline: view())` + GSAP `ScrollTrigger` fallback pattern, `overflow-x-clip` scroller safety, and deterministic radial burst vector math in `src/lib/phase3-showcase.ts` |
| `SHW-03` | Expandable interactive Security Level showcase cards (`#modes`: `MODERATE`, `STRICT`, `WALLED GARDEN`) + working 6 category filter toggles (`Adult Content`, `Gambling & Betting`, `Social Media`, `Gaming Platforms`, `VPN & Proxy Sites`, `URL Shorteners`) | Pure deterministic policy matrix & domain evaluator (`evaluateDomainPolicy`) in `src/lib/phase3-showcase.ts` tested via `node --test`, React 19 accessible `aria-expanded` / `aria-pressed` / `role="switch"` controls, and Medal Lime `#b0f837` / Alert `#ff4228` / Safe `#22c55e` tokens from `src/app/globals.css:9-14` |
| `SHW-04` | GSAP `ScrollTrigger` pinned horizontal Activity Timeline scrub (`#timeline`) + smooth morph/handoff into tilted 3D clickable Parent Dashboard (`https://knight-dashboard.vercel.app`) preview (`#dashboard`) with tabs (`Controls`, `Time Limits`, `Activity`, `Overrides`), `Connected` pairing pill, 7 quick time-limit chips, 4 schedules, and `Always Block` / `Always Allow` overrides | GSAP `ScrollTrigger` `pin: true` wrapped in non-conditional React 19 container with `gsap.context(...).revert()` cleanup, `.knight-carrier-beam` morph conduit added to `src/app/globals.css` in Plan `03-01`, `ThreatVideoCanvas` (`"parent-control"` slot in `src/lib/threat-videos.ts:146-160`), and `PARENT_DASHBOARD_URL` (`src/config/knight.ts:2`) |
</phase_requirements>

## Summary

Phase 3 replaces the five Phase 3 placeholder anchors (`#control`, `#ecosystem`, `#modes`, `#timeline`, `#dashboard`) in `src/app/page.tsx` with five interactive, GPU-composited `"use client"` showcase sections while preserving the unified `#111111` (`bg-slate-surface`) post-hero surface and continuous `z-[18]` `KnightSparkleField` pointer ribbon across the entire scroll journey.

Every prerequisite infrastructure hook and slot definition is verified inside the baseline codebase (`SmoothScroll.tsx` binds Lenis `1.3.29` into `gsap.ticker` with `ScrollTrigger.update`, `ScrollTelemetryHud.tsx` listens on `"knight:telemetry-stage"` for `"shield" | "engine" | null` across lines `1-155`, `src/app/globals.css` defines the Medal Lime `#b0f837` / Slate `#111111` design tokens across lines `1-397`, and `src/lib/threat-videos.ts` defines the `"parent-control"` `ThreatVideoSpec` slot ready for `<ThreatVideoCanvas />`). Wave 1 (`03-01`) extends `ScrollTelemetryHud.tsx` to `"control"`..`"dashboard"` (`"03 CONTROL"`..`"07 DASHBOARD"` while preventing `#shield` sticky height overlap from masking `"03 CONTROL"`), appends the Phase 3 CSS utilities (`.knight-flip-scene`, `.knight-flip-card`, `.knight-particle-dot`, `.knight-carrier-beam`, `@supports (animation-timeline: view())`) to `src/app/globals.css`, and establishes `src/lib/phase3-showcase.ts` + `tests/phase3-showcase.test.mjs`. Zero external npm packages are required.

The critical architectural risks in Phase 3 lie in **DOM/stacking-context isolation** and **CSS-vs-JS animation precedence**: (1) wrapping GSAP `pin: true` targets cleanly so `.pin-spacer` reparenting never breaks React 19 reconciliation (`NotFoundError`), (2) using `overflow-x-clip` instead of `overflow-hidden` so `animation-timeline: view()` and sticky/pinned scroll lookups remain unbroken, (3) separating outer scroll-driven `rotateY` wrappers from inner `.knight-flip-card` interactive click/hover flips so CSS `animation` cascade never blocks `.is-flipped`, and (4) leaving `<section>` containers free of `z-index` stacking contexts so `KnightSparkleField` (`z-[18]`) gleams behind every `z-[25]` foreground stage.

**Primary recommendation:** Build pure deterministic policy, burst-vector, row-offset, and budget math in a Node-24 strip-types helper (`src/lib/phase3-showcase.ts` + `tests/phase3-showcase.test.mjs`), pair `@supports (animation-timeline: view())` with GSAP `ScrollTrigger` fallbacks via `useEffect`/`gsap.context`, isolate GSAP `pin: true` inside a dedicated stable outer `<div>` wrapper in `#timeline`, and wire all five sections into `src/app/page.tsx` with `"knight:telemetry-stage"` synchronization.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Page shell & section composition (`src/app/page.tsx`) | Frontend Server (SSR) | Browser / Client | `HomePage` stays a Next.js App Router Server Component composing client showcase islands cleanly with `"cacheComponents: true"` (`cacheComponents: true,` [VERIFIED: next.config.ts:5]) |
| Interactive block screen, 3D card flips, mode toggles, dashboard UI | Browser / Client (`"use client"`) | — | Stateful React 19 UI interactions (`Back to safety`, `Ask parent`, `.is-flipped`, 6 category switches, 4 dashboard tabs, 7 time-limit chips) require browser DOM events |
| Scroll-driven `view()` flip & counter-row parallax (`#control` -> `#ecosystem`) | Browser / Client (CSS Compositor) | GSAP `ScrollTrigger` fallback | Off-main-thread `animation-timeline: view()` when supported (`@supports`), falling back to `ScrollTrigger` DOM `style.setProperty` without React re-renders [CITED: developer.mozilla.org] |
| Pinned horizontal `#timeline` scrub & telemetry HUD dispatch | Browser / Client (GSAP + DOM refs) | `ScrollTelemetryHud` (`z-40`) | GSAP `ScrollTrigger` drives `x` translation and `--timeline-progress` directly on DOM refs synced with Lenis ticker (`lenis.on("scroll", ScrollTrigger.update);` and `gsap.ticker.add(onTick);` [VERIFIED: src/components/SmoothScroll.tsx:33-39]) |
| Pure domain policy evaluation, chip math, & burst vectors | Shared Pure TS (`src/lib/phase3-showcase.ts`) | Node Test Runner (`tests/*.mjs`) | Strip-types-safe pure functions enable instant `node --test` verification with zero DOM/browser dependency (`import test from "node:test";` [VERIFIED: tests/scroll-math.test.mjs:1]) |

## Standard Stack

Phase 3 uses **zero new npm packages**. All libraries are already installed and verified in `package.json` and `node_modules/`.

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| `next` | `"16.4.6"` (`"next": "16.4.6"` [VERIFIED: package.json:19], `"version": "16.4.6"` [VERIFIED: node_modules/next/package.json:3]) | App Router, Turbopack, `Cache Components` (`cacheComponents: true,` [VERIFIED: next.config.ts:5]) | Project framework; Server/Client boundaries enforced at build time |
| `react` / `react-dom` | `"19.3.0"` (`"react": "19.3.0"`, `"react-dom": "19.3.0"` [VERIFIED: package.json:20-21], `"version": "19.3.0"` [VERIFIED: node_modules/react/package.json:6]) | Client component state, `useSyncExternalStore`, accessible interactive controls | Already installed; React 19 strict hook lint rules active via `eslint-config-next` (`nextVitals`, `nextTs` [VERIFIED: eslint.config.mjs:2-3]) |
| `gsap` (`gsap/ScrollTrigger`) | `"^3.15.1"` / `"3.15.1"` (`"gsap": "^3.15.1"` [VERIFIED: package.json:15], `"version": "3.15.1"` [VERIFIED: node_modules/gsap/package.json:3]) | Pinned horizontal `#timeline` scrub, `view()` fallback, `ScrollTelemetryHud` triggers | Already synced with Lenis inside `SmoothScroll.tsx` (`lenis.on("scroll", ScrollTrigger.update);` [VERIFIED: src/components/SmoothScroll.tsx:33]) |
| `tailwindcss` | `"4.3.3"` (`"tailwindcss": "4.3.3"` [VERIFIED: package.json:31], `"version": "4.3.3"` [VERIFIED: node_modules/tailwindcss/package.json:3]) | Utility styling, `@theme inline` Medal Lime `#b0f837` / Slate `#111111` tokens | Project styling system (`@import "tailwindcss";` and `@theme inline` [VERIFIED: src/app/globals.css:1,19]) |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `lenis` | `"^1.3.29"` / `"1.3.29"` (`"lenis": "^1.3.29"` [VERIFIED: package.json:16], `"version": "1.3.29"` [VERIFIED: node_modules/lenis/package.json:3]) | Smooth wheel scrolling synced to `ScrollTrigger.update` | Already mounted globally in `RootLayout` (`<SmoothScroll>` [VERIFIED: src/app/layout.tsx:46]) |
| `lucide-react` | `"^1.83.0"` / `"1.83.0"` (`"lucide-react": "^1.83.0"` [VERIFIED: package.json:17], `"version": "1.83.0"` [VERIFIED: node_modules/lucide-react/package.json:4]) | Crisp vector icons (`ShieldAlert`, `ShieldCheck`, `Lock`, `Clock`, `Sliders`, `ExternalLink`, `RotateCw`, `CheckCircle2`, etc.) | UI icons inside `#control`, `#ecosystem`, `#modes`, `#timeline`, and `#dashboard` |
| Existing local utilities | — | `export function clamp01`, `export function lerp` [VERIFIED: src/lib/scroll-math.ts:37,47]; `export function useReducedMotion(): boolean` [VERIFIED: src/lib/use-reduced-motion.ts:19]; `export function ThreatVideoCanvas` [VERIFIED: src/components/ThreatVideoCanvas.tsx:23] | Reused directly across all 5 Phase 3 components to prevent duplication |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Pure CSS `animation-timeline: view()` + GSAP `ScrollTrigger` fallback | GSAP `ScrollTrigger` exclusively | CSS `view()` runs compositor-side and directly fulfills `SHW-02`; keeping GSAP `ScrollTrigger` fallback behind `!CSS.supports("animation-timeline", "view()")` prevents silent failure on browsers without `view()` support |
| GSAP `ScrollTrigger` `pin: true` (`#timeline`) | Pure CSS `position: sticky` + tall container | `SHW-04` explicitly specifies GSAP pinned horizontal `ScrollTrigger` scrub; sticky containers remain great for `#shield`/`#engine`, while GSAP `pin: true` wrapped in a stable non-conditional `<div>` satisfies `SHW-04` cleanly |
| `motion` (`motion@14.14.0` installed) for particle burst / flips | Pure CSS `.knight-particle-dot` + `.knight-flip-card` (added in `03-01` to `src/app/globals.css`) | Keeps bursts and card flips lightweight GPU-composited CSS rules tuned to `@media (prefers-reduced-motion: reduce)` with zero extra JS animation runtime |

**Installation:**
No new packages required (`package.json` already contains all dependencies).

## Package Legitimacy Audit

Zero external packages are added or upgraded in Phase 3. All dependencies below already reside in `package.json` and `node_modules/`:

| Package | Registry | Installed Version | Verified Source | Verdict | Disposition |
|---------|----------|-------------------|-----------------|---------|-------------|
| `next` | npm | `16.4.6` | `package.json:19`, `node_modules/next/package.json:3` | [OK] | Reused (no install) |
| `react` | npm | `19.3.0` | `package.json:20`, `node_modules/react/package.json:6` | [OK] | Reused (no install) |
| `gsap` | npm | `3.15.1` | `package.json:15`, `node_modules/gsap/package.json:3` | [OK] | Reused (no install) |
| `lenis` | npm | `1.3.29` | `package.json:16`, `node_modules/lenis/package.json:3` | [OK] | Reused (no install) |
| `lucide-react` | npm | `1.83.0` | `package.json:17`, `node_modules/lucide-react/package.json:4` | [OK] | Reused (no install) |
| `tailwindcss` | npm | `4.3.3` | `package.json:31`, `node_modules/tailwindcss/package.json:3` | [OK] | Reused (no install) |

## Architecture Patterns

### System Architecture Diagram

```mermaid
flowchart TD
    UserScroll["User Scroll (Lenis 1.3.29)"] --> Ticker["gsap.ticker + ScrollTrigger.update"]
    Ticker --> FlipBridge["#control -> #ecosystem (CSS view() or ScrollTrigger fallback)"]
    Ticker --> TimelinePin["#timeline GSAP Pin + Horizontal Scrub (--timeline-progress)"]
    Ticker --> TelemetryBus["window 'knight:telemetry-stage' -> ScrollTelemetryHud (z-40)"]

    UserClick["User Interactions (Buttons, Toggles, Tabs, Chips)"] --> PolicyEval["src/lib/phase3-showcase.ts (Pure Evaluators & Math)"]
    PolicyEval --> ControlUI["#control Block Screen + Particle Burst"]
    PolicyEval --> EcosystemUI["#ecosystem 4 Counter-Moving Rows + .knight-flip-card"]
    PolicyEval --> ModesUI["#modes 3 Security Cards + 6 Category Switches"]
    PolicyEval --> DashboardUI["#dashboard 3D Tilted Preview + ThreatVideoCanvas ('parent-control')"]

    TimelinePin --> MorphConduit[".knight-carrier-beam Morph Bridge"] --> DashboardUI
    BgSlab["z-[5] bg-slate-surface (#111111)"] --> Mist["z-[18] Fixed KnightSparkleField"] --> Foregrounds["z-[25] Phase 3 Interactive Stages"]
```

### Component Responsibilities

| Module / Component | Path | Responsibility |
|-------------------|------|----------------|
| Pure Phase 3 math & policy helpers | `src/lib/phase3-showcase.ts` | Strip-types-safe domain policy evaluation (`MODERATE`, `STRICT`, `WALLED GARDEN`), 6-category matrix, 7 quick time-limit budget calculator, deterministic particle burst vectors, and ecosystem row offset calculator |
| Block Screen showcase (`#control`) | `src/components/ControlBlockShowcase.tsx` | Interactive `Website Blocked — Knight` viewport with threat preset selector, `Back to safety`, `Ask parent for permission` + `.knight-particle-dot` radial burst, and simulated parent approval state |
| Flip Wall & 4 Ecosystem Rows (`#ecosystem`) | `src/components/EcosystemFlipWall.tsx` | CSS `animation-timeline: view()` `rotateY(180deg)` entrance (+ GSAP `ScrollTrigger` fallback), 4 counter-moving app rows, and clickable `.knight-flip-card` tiles revealing rule summaries on back face |
| Security Modes & Category Toggles (`#modes`) | `src/components/SecurityModesShowcase.tsx` | Expandable `MODERATE`, `STRICT`, and `WALLED GARDEN` cards synced to 6 interactive category switches (`Adult Content`, `Gambling & Betting`, `Social Media`, `Gaming Platforms`, `VPN & Proxy Sites`, `URL Shorteners`) + live domain rule tester |
| Pinned Horizontal Timeline (`#timeline`) | `src/components/ActivityTimelineScrub.tsx` | GSAP `ScrollTrigger` `pin: true` horizontal scrub across 6 real-time protection events with reduced-motion navigable fallback and `.knight-carrier-beam` handoff bridge into `#dashboard` |
| Paired Parent Dashboard (`#dashboard`) | `src/components/ParentDashboardPreview.tsx` | Tilted 3D interactive preview linking to `PARENT_DASHBOARD_URL`, `Connected` child pairing pill, 4 filter tabs (`Controls`, `Time Limits`, `Activity`, `Overrides`), 7 quick time-limit chips, 4 schedule modes, custom `Always Block` / `Always Allow` overrides, and `"parent-control"` `ThreatVideoCanvas` live sync preview |
| Homepage assembly | `src/app/page.tsx` | Mounts the 5 Phase 3 showcase components below `<ExplodedEngineShowcase />` and filters `"control"`, `"ecosystem"`, `"modes"`, `"timeline"`, `"dashboard"` out of `downstreamAnchors` |

### Recommended Project Structure
```text
src/
├── app/
│   ├── globals.css                      # Wave 1 appends Phase 3 CSS utilities + @supports(animation-timeline: view()) rules
│   └── page.tsx                         # Mounts #control -> #ecosystem -> #modes -> #timeline -> #dashboard
├── components/
│   ├── ScrollTelemetryHud.tsx           # Wave 1 extends stages to "control".."dashboard" ("03 CONTROL".."07 DASHBOARD")
│   ├── ControlBlockShowcase.tsx         # SHW-02: #control interactive block screen + burst
│   ├── EcosystemFlipWall.tsx            # SHW-02: #ecosystem 180deg flip + 4 counter-moving rows
│   ├── SecurityModesShowcase.tsx        # SHW-03: #modes 3 cards + 6 category switches
│   ├── ActivityTimelineScrub.tsx        # SHW-04: #timeline GSAP pinned horizontal scrub + carrier bridge
│   └── ParentDashboardPreview.tsx       # SHW-04: #dashboard 3D clickable panel + 'parent-control' slot
└── lib/
    └── phase3-showcase.ts               # Pure strip-types logic tested by tests/phase3-showcase.test.mjs
tests/
└── phase3-showcase.test.mjs             # Node --test suite for SHW-02, SHW-03, SHW-04 pure logic
```

### Pattern 1: Dual-Layer Stacking Context Preserving `KnightSparkleField` (`z-[18]`)
**What:** Keep every post-hero `<section>` element free of `z-index` and `transform` while placing an optional `z-[5] bg-slate-surface` backdrop slab inside it and rendering the foreground UI inside `relative z-[25]`.
**When to use:** All five Phase 3 sections (`#control`, `#ecosystem`, `#modes`, `#timeline`, `#dashboard`).
**Verified In-Repo Precedent:**
- `KnightSparkleField.tsx:405` renders ``className={`pointer-events-none fixed inset-0 z-[18] overflow-hidden ${className}`}`` [VERIFIED: src/components/KnightSparkleField.tsx:405].
- `ExplodedEngineShowcase.tsx:263-277` uses `<section id="engine" ref={sectionRef} className="relative min-h-[155svh] scroll-mt-20">`, child `<div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] bg-slate-surface" />`, and `<div ref={stageRef} data-stack-mode={stackMode} className="sticky top-0 z-[25] ...">` [VERIFIED: src/components/ExplodedEngineShowcase.tsx:263-277].
- `ScrollLockShield.tsx:182-192` uses `<div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] bg-slate-surface" />` and `<div id="shield-stage" ref={stageRef} style={stageStyle} className="sticky top-0 z-[25] ...">` [VERIFIED: src/components/ScrollLockShield.tsx:182-192].

### Pattern 2: Isolating Scroll-Driven `rotateY` (`view()`) from Interactive `.knight-flip-card` State
**What:** Wrap interactive `.knight-flip-scene` cards inside an outer scroll-animated container, and guard CSS `animation-timeline: view()` inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. When `CSS.supports("animation-timeline", "view()")` is `false`, drive the outer wrapper's CSS custom property (`--flip-progress`) or `transform` via GSAP `ScrollTrigger` `scrub: true`.
**When to use:** Transition from `#control` into `#ecosystem` and the 4 counter-moving rows (`SHW-02`).
**Why:** In CSS cascade order, an active `animation` overrides non-animated properties (`transform: rotateY(180deg)`) on the same DOM element, which would prevent `.knight-flip-card.is-flipped` (`transform: rotateY(180deg)`, added to `src/app/globals.css` in `03-01`) from flipping on click/hover if placed on the same element. Furthermore, `overflow: hidden` establishes a scroll container that hijacks `animation-timeline: view()` nearest-scroller lookup [CITED: developer.mozilla.org / developer.chrome.com]; clipping containers MUST use `overflow-x-clip` (`overflow-x: clip;` [VERIFIED: src/app/globals.css:43]).

### Pattern 3: React-Safe GSAP `ScrollTrigger` Horizontal Pin (`#timeline`)
**What:** Wrap the pinned stage inside a dedicated stable outer container `<div>` with no conditional JSX children alongside it, pass `pinTargetRef.current` to `ScrollTrigger` (`pin: true`, `pinSpacing: true`, `anticipatePin: 1`, `invalidateOnRefresh: true`), animate `trackRef.current` horizontally using `ease: "none"`, update `--timeline-progress` directly on DOM refs (zero per-frame React `setState`), and call `ctx.revert()` inside `useEffect` cleanup.
**When to use:** `#timeline` horizontal scrub (`SHW-04`).
**Why:** GSAP `ScrollTrigger` wraps the pinned element in `<div class="pin-spacer">` via `_swapPinIn` (`spacer = pinSpacer || _doc.createElement("div"); spacer.classList.add("pin-spacer");` and `_swapPinIn(pin, spacer, cs);` [VERIFIED: node_modules/gsap/ScrollTrigger.js:1200-1217]) and sets `position: "fixed"` (`position: "fixed"` [VERIFIED: node_modules/gsap/ScrollTrigger.js:1516]). If React conditionally swaps or unmounts `pinTargetRef` while wrapped in `.pin-spacer`, React throws `NotFoundError` during reconciliation; keeping a dedicated wrapper and reverting `gsap.context()` before unmount keeps React 19 StrictMode double-mounts 100% safe. Under `useReducedMotion()`, bypass `pin: true` and provide Prev/Next button navigation.

### Pattern 4: `"parent-control"` Live Video/Canvas Slot Integration (`#dashboard`)
**What:** Read the prepped `"parent-control"` spec directly from `THREAT_VIDEO_SPECS` and render `<ThreatVideoCanvas spec={parentControlSpec} active={showLivePreview} />` inside an optional/toggleable `"Live Sync Feed"` drawer/preview inside `#dashboard` (e.g., on the `Controls` or `Activity` tab) alongside interactive HTML controls.
**When to use:** `#dashboard` (`SHW-04`).
**Why:** `THREAT_VIDEO_SPECS` already defines `"parent-control"` verbatim: `id: "parent-control"`, `url: "knight-dashboard.vercel.app · Category Lock"`, `badge: "PARENT CONTROL LOCK"`, `tag: "INSTANT POLICY SYNC"`, `reasonLabel: "Parent Control"`, `blurMode: "selective"`, `videoSrc: "/videos/parent-control.mp4"`, `aspectRatio: 1920 / 972`, `title: "LIVE PARENT CONTROL & APPROVAL"` (`[VERIFIED: src/lib/threat-videos.ts:146-162]`), backed by the real `57,477,720`-byte `public/videos/parent-control.mp4` asset on disk. `ThreatVideoCanvas` renders `<video ... src={spec.videoSrc}` when `if (spec.videoSrc)` is truthy and automatically falls back to `<canvas ref={canvasRef}` if `videoSrc` is unset (`[VERIFIED: src/components/ThreatVideoCanvas.tsx:137-160]`). Interactive HTML tabs, chips, schedules, and overrides stay primary so controls are never replaced by a passive video.

### Anti-Patterns to Avoid
- **Never use `overflow-hidden` on ancestors of `animation-timeline: view()` or `position: sticky`:** `overflow: hidden` creates a scroll container that breaks `view()` progress tracking and disables sticky positioning; always use `overflow-x-clip` (`overflow-x: clip;` [VERIFIED: src/app/globals.css:43]; [CITED: developer.mozilla.org]).
- **Never call synchronous `setState` inside `useEffect` or on every `ScrollTrigger` `onUpdate` frame:** `eslint-config-next` enforces `react-hooks/set-state-in-effect`, and per-frame React state churn degrades 60fps scroll scrub; write CSS variables directly to DOM refs (`stage.style.setProperty("--shield-progress", blurFactor.toFixed(4));` [VERIFIED: src/components/ScrollLockShield.tsx:136] and `stageRef.current?.style.setProperty("--engine-progress", clamped.toFixed(4));` [VERIFIED: src/components/ExplodedEngineShowcase.tsx:77]).
- **Never put `z-index` or opaque `bg-slate-surface` on root `<section>` elements:** Doing so traps foreground stages and blocks the fixed `z-[18]` `KnightSparkleField` mist layer (`z-[18]` [VERIFIED: src/components/KnightSparkleField.tsx:405]).
- **Never call `Math.random()` or `Date.now()` during SSR render:** `next.config.ts` enables `cacheComponents: true,` (`[VERIFIED: next.config.ts:5]`), which rejects uncached dynamic values during prerendering; use deterministic radial vectors for particle bursts.
- **Never alter `SECTION_ANCHORS.length` (`10`) in `src/config/knight.ts`:** `tests/knight.test.mjs` asserts `assert.equal(SECTION_ANCHORS.length, 10);` (`[VERIFIED: tests/knight.test.mjs:70]`).

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Smooth scroll + ScrollTrigger synchronization | Custom wheel listeners or separate `requestAnimationFrame` scroll loops | `export function SmoothScroll({ children }: SmoothScrollProps)` (`[VERIFIED: src/components/SmoothScroll.tsx:16-49]`) | Duplicate RAF loops cause 1-frame jitter on `#timeline` pinning |
| Reduced-motion state subscription | Local `useEffect` + `useState` media query listeners | `export function useReducedMotion(): boolean` (`[VERIFIED: src/lib/use-reduced-motion.ts:19-25]`) | Already hydration-safe (`useSyncExternalStore`) and compliant with React 19 ESLint |
| Video/Canvas threat feed rendering & offscreen decoder pause | Custom `<video>` tag + manual `IntersectionObserver` | `export function ThreatVideoCanvas` (`[VERIFIED: src/components/ThreatVideoCanvas.tsx:23-161]`) | Handles `videoSrc` vs Canvas 2D fallback, aspect ratios, `reducedMotion`, and offscreen pausing automatically |
| CSS 3D card flip & particle keyframes | Redundant inline style keyframes | `.knight-flip-scene`, `.knight-flip-card`, `.knight-flip-card.is-flipped`, `.knight-flip-face`, `.knight-flip-face-back`, `.knight-particle-dot`, `.knight-carrier-beam` (added in `03-01` to `src/app/globals.css`) | Shared GPU-composited classes tuned to cubic-bezier curves and `@media (prefers-reduced-motion: reduce)` |
| Bottom floating section readout | New custom scroll spy HUD | Extend `ScrollTelemetryHud.tsx` (`"knight:telemetry-stage"` bus [VERIFIED: src/components/ScrollTelemetryHud.tsx:63-70]) in `03-01` with `"control": "03 CONTROL"` .. `"dashboard": "07 DASHBOARD"` | Reuses the single floating bottom pill across all 7 showcase stages while guarding against `#shield` sticky overlap masking `"03 CONTROL"` |

**Key insight:** Phase 2 already established `KnightSparkleField` (`z-[18]`), Lenis+GSAP `SmoothScroll`, `ScrollTelemetryHud`'s `"knight:telemetry-stage"` event bus, and the `"parent-control"` video slot. Completing `ScrollTelemetryHud` stage support and Phase 3 CSS utilities in Wave 1 (`03-01`) lets all five Phase 3 sections plug straight into those exact contracts with zero duplicate listeners or stacking bugs.

## Common Pitfalls

### Pitfall 1: `ScrollTelemetryHud` Mis-Tracking Pinned `#timeline` or `#shield` Sticky Overlap
**What goes wrong:** `ScrollTelemetryHud` currently observes only `#shield` (`-mt-[100svh] min-h-[182svh]`) and `#engine` via `IntersectionObserver` (`src/components/ScrollTelemetryHud.tsx:36-54`) and maps every non-`"engine"` stage back to `"01 SHIELD"` (`line 116`). When Phase 3 sections mount, naive `IntersectionObserver` `intersectionRatio` checks or stale `onLeave` (`{ stage: null }`) events can let `#shield`'s sticky height or `#engine`'s `onLeave` mask `"03 CONTROL"`, and GSAP pinning `#timeline` (`position: fixed`) alters bounding rects.
**Why it happens:** GSAP reparents the pinned target (`node_modules/gsap/ScrollTrigger.js:1516`), `#shield` uses `-mt-[100svh] min-h-[182svh]`, and `intersectionRatio` varies inversely with total section height.
**How to avoid:** Extend `ScrollTelemetryHud.tsx` in `03-01` to cover all 7 stages (`"shield"`..`"dashboard"`), score `IntersectionObserver` visibility by viewport pixel height + focal band (`rect.top <= vh * 0.25` threshold for `#shield` overlap safety) rather than raw `intersectionRatio`, resolve `{ stage: null }` events via DOM visibility fallback instead of blindly clearing active Phase 3 stages, and attach a dedicated telemetry `ScrollTrigger` on every **outer unpinned `<section>` (`sectionRef.current`)** covering `start: "top 65%"` to `end: "bottom 72%"`.
**Warning signs:** Telemetry HUD disappears, reverts to `"01 SHIELD"`, or jumps prematurely during `#control` entry or `#timeline` horizontal scrubbing.

### Pitfall 2: Downstream Trigger Drift After `#timeline` Pin Spacing
**What goes wrong:** ScrollTriggers below `#timeline` (such as `#dashboard`'s 3D tilt-in / carrier reveal) calculate their `start` and `end` offsets before `#timeline`'s `.pin-spacer` adds `~1400px–2200px` of vertical spacing, causing `#dashboard` to animate too early.
**Why it happens:** React child `useEffect` order can register `#dashboard`'s ScrollTrigger before `#timeline`'s dynamic `end: () => ...` width resolves (or before Google Fonts finish layout).
**How to avoid:** Pass `refreshPriority: 1` (higher than `#dashboard`'s default `0`) on `#timeline`'s pinned `ScrollTrigger` AND call `ScrollTrigger.refresh()` on `ResizeObserver` / `document.fonts?.ready` inside `#timeline`.
**Warning signs:** `#dashboard` snaps visibly or triggers while `#timeline` is still pinned.

### Pitfall 3: `hover: hover` Flip vs Mobile Touch (`390×844`) Accessibility
**What goes wrong:** Pairing `@media (hover: hover)` desktop hover flip with CSS transitions triggers flip on hover only for desktop pointers, while touch devices ignore hover. Meanwhile, rendering non-clickable `<div>` flip cards traps keyboard and mobile users from seeing the back face.
**Why it happens:** Hover states aren't reliable on touchscreens or assistive technology.
**How to avoid:** Render every flip tile in `#ecosystem` as a semantic `<button type="button" aria-pressed={flipped}>` toggling `.is-flipped` on click/Enter/Space so both desktop click/hover AND mobile tap (`390×844`) reveal the back-face rule card smoothly.
**Warning signs:** Ecosystem tiles only flip on mouse hover and stay stuck on front face on mobile.

### Pitfall 4: Color Token Drift (`#38f9ff` Cyan vs `#b0f837` Medal Lime)
**What goes wrong:** Older planning docs (`PROJECT.md`, `REQUIREMENTS.md`) referenced `#38f9ff` cyan as the primary accent, whereas Phase 2 updated `src/app/globals.css` to `--color-electric: #b0f837;` and moved `#38f9ff` to `--color-electric-alt: #38f9ff;` (`[VERIFIED: src/app/globals.css:9,11]`).
**Why it happens:** Copying hex codes from Phase 1 docs instead of Tailwind `@theme inline` tokens (`text-electric`, `border-electric`, `bg-electric`).
**How to avoid:** Use Tailwind semantic color utilities (`text-electric`, `border-electric`, `bg-electric`, `text-safe`, `text-alert`, `bg-slate-surface`, `bg-card`, `bg-obsidian`) for primary accents, reserving `text-electric-alt` (`#38f9ff`) only for secondary oscilloscope/telemetry highlights.
**Warning signs:** Phase 3 badges or active borders clash cyan against `#hero`, `#shield`, `#engine`, and `ScrollTelemetryHud`'s `#b0f837` lime highlights.

### Pitfall 5: React 19 `pin: true` Reconciliation Crash
**What goes wrong:** Conditionally unmounting or swapping JSX directly on the element passed to `ScrollTrigger`'s `pin` throws `NotFoundError: Failed to execute 'removeChild' on 'Node'`.
**Why it happens:** GSAP moves the pinned DOM node inside a generated `.pin-spacer` wrapper (`node_modules/gsap/ScrollTrigger.js:1200-1217`).
**How to avoid:** Always pass an inner non-conditional `<div ref={pinRef}>` wrapped inside `<div className="relative">` (so `.pin-spacer` stays isolated inside that wrapper), never conditionally switch `pinRef` in JSX, and always invoke `ctx.revert()` in `useEffect` cleanup.

## Code Examples

Verified patterns directly anchored to installed APIs and existing codebase files:

### Verified In-Repo Discrete Values & Contracts
- Design tokens (`[VERIFIED: src/app/globals.css:4-16]`):
  ```css
  --color-obsidian: #08090b;
  --color-slate-surface: #111111;
  --color-card: #1a1a1a;
  --color-blueprint: #f4f4f4;
  --color-blueprint-ink: #0c0e12;
  --color-electric: #b0f837;
  --color-electric-mid: #bef837;
  --color-electric-alt: #38f9ff;
  --color-electric-deep: #80c910;
  --color-alert: #ff4228;
  --color-safe: #22c55e;
  --color-copy: #a3a3a3;
  --color-muted: #939393;
  ```
- Font tokens (`[VERIFIED: src/app/globals.css:33-36]`):
  ```css
  --font-display: var(--font-orbitron), "Inter", sans-serif;
  --font-sans: var(--font-inter), system-ui, sans-serif;
  --font-mono: var(--font-ibm-plex-mono), ui-monospace, monospace;
  --font-pixel: var(--font-silkscreen), ui-monospace, monospace;
  ```
- Phase 3 CSS utilities (to be appended after line `397` of `src/app/globals.css` in Plan `03-01`):
  `.knight-flip-scene`, `.knight-flip-card`, `.knight-flip-card.is-flipped`, `.knight-flip-face`, `.knight-flip-face-back`, `@supports (animation-timeline: view())` `.knight-view-flip-enter`, `.knight-particle-dot` (`transform: translate3d(var(--burst-x, 0px), var(--burst-y, -32px), 0) scale(0.25);`), `.knight-carrier-beam`, plus `@media (prefers-reduced-motion: reduce)` fallbacks.
- Dashboard URL & Section Anchors (`[VERIFIED: src/config/knight.ts:2,225-258]`):
  `export const PARENT_DASHBOARD_URL = "https://knight-dashboard.vercel.app";` and `SECTION_ANCHORS` IDs `id: "control"`, `id: "ecosystem"`, `id: "modes"`, `id: "timeline"`, `id: "dashboard"`.
- Telemetry HUD Stages (baseline `src/components/ScrollTelemetryHud.tsx:6,63-70`; extended in Plan `03-01`):
  Baseline types `TelemetryStage = "shield" | "engine" | null` and listens on `window.addEventListener("knight:telemetry-stage", onStageEvent);`; Plan `03-01` extends it to `"control": "03 CONTROL"`, `"ecosystem": "04 ECOSYSTEM"`, `"modes": "05 MODES"`, `"timeline": "06 TIMELINE"`, `"dashboard": "07 DASHBOARD"` with overlap-safe resolution.
- Prepped Video Slot (`[VERIFIED: src/lib/threat-videos.ts:146-162]`):
  `id: "parent-control"`, `url: "knight-dashboard.vercel.app · Category Lock"`, `badge: "PARENT CONTROL LOCK"`, `tag: "INSTANT POLICY SYNC"`, `reasonLabel: "Parent Control"`, `blurMode: "selective"`, `videoSrc: "/videos/parent-control.mp4"`, `aspectRatio: 1920 / 972`, `title: "LIVE PARENT CONTROL & APPROVAL"`.

### Pattern A: CSS `animation-timeline: view()` Flip & Counter-Row Drift + GSAP Fallback
```css
/* Source: src/app/globals.css pattern + MDN view() progressive enhancement */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    @keyframes knight-view-flip-reveal {
      from {
        opacity: 0.2;
        transform: perspective(1400px) rotateY(180deg) scale(0.94);
      }
      to {
        opacity: 1;
        transform: perspective(1400px) rotateY(0deg) scale(1);
      }
    }

    .knight-view-flip-enter {
      animation: knight-view-flip-reveal 1ms linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 42%;
    }
  }
}
```
```tsx
// Client fallback in EcosystemFlipWall.tsx when CSS.supports("animation-timeline", "view()") is false
const supportsViewTimeline =
  typeof CSS !== "undefined" &&
  typeof CSS.supports === "function" &&
  CSS.supports("animation-timeline", "view()");

if (!reducedMotion && !supportsViewTimeline && wallRef.current) {
  gsap.fromTo(
    wallRef.current,
    { opacity: 0.2, rotateY: 180, scale: 0.94, transformPerspective: 1400 },
    {
      opacity: 1,
      rotateY: 0,
      scale: 1,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 90%",
        end: "top 35%",
        scrub: true,
      },
    },
  );
}
```

### Pattern B: React-Safe GSAP `ScrollTrigger` Pinned Horizontal Scrub (`#timeline`)
```tsx
// Source: gsap@3.15.1 ScrollTrigger container/pin pattern adapted for React 19 & Knight-Web
useEffect(() => {
  const section = sectionRef.current;
  const pinWrap = pinTargetRef.current;
  const track = trackRef.current;
  if (!section || !pinWrap || !track) return;

  gsap.registerPlugin(ScrollTrigger);

  const ctx = gsap.context(() => {
    ScrollTrigger.create({
      trigger: section,
      start: "top 65%",
      end: "bottom 72%",
      onEnter: () =>
        window.dispatchEvent(new CustomEvent("knight:telemetry-stage", { detail: { stage: "timeline" } })),
      onEnterBack: () =>
        window.dispatchEvent(new CustomEvent("knight:telemetry-stage", { detail: { stage: "timeline" } })),
      onLeave: () =>
        window.dispatchEvent(new CustomEvent("knight:telemetry-stage", { detail: { stage: null } })),
      onLeaveBack: () =>
        window.dispatchEvent(new CustomEvent("knight:telemetry-stage", { detail: { stage: null } })),
    });

    if (reducedMotion) {
      gsap.set(track, { clearProps: "transform" });
      return;
    }

    const getScrollDistance = () => Math.max(0, track.scrollWidth - pinWrap.clientWidth);

    gsap.to(track, {
      x: () => -getScrollDistance(),
      ease: "none",
      scrollTrigger: {
        trigger: pinWrap,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: true,
        refreshPriority: 1,
        invalidateOnRefresh: true,
        end: () => `+=${Math.max(480, getScrollDistance())}`,
        onUpdate: (self) => {
          pinWrap.style.setProperty("--timeline-progress", clamp01(self.progress).toFixed(4));
        },
      },
    });
  }, section);

  return () => ctx.revert();
}, [reducedMotion]);
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| JS scroll listeners driving simple CSS entrance rotations | Native CSS `animation-timeline: view()` + `animation-range` inside `@supports` with GSAP `ScrollTrigger` fallback | Baseline newly available across modern evergreen browsers [CITED: developer.mozilla.org] | Off-main-thread `rotateY(180deg)` entrance & counter-row parallax with graceful fallback where unsupported |
| `overflow: hidden` around animated tracks | `overflow-x: clip` (`overflow-x-clip`) | Modern CSS Box Overflow (`overflow-x: clip` in `src/app/globals.css:43`) | Prevents horizontal scrollbars without breaking `view()` or `position: sticky` |
| Cyan `#38f9ff` primary glow (early Phase 1 docs) | Medal Lime `#b0f837` (`--color-electric`) primary + Cyan `#38f9ff` (`--color-electric-alt`) secondary | Phase 2 execution (`src/app/globals.css:9-11`) | Unifies Phase 3 controls visually with Hero wave, `#shield`, `#engine`, and `ScrollTelemetryHud` |

**Deprecated/outdated:**
- Putting `border-t border-white/10` or `bg-obsidian` directly on post-hero `<section>` containers: Replaced in Phase 2 by unified `#111111` (`bg-slate-surface`) slabs (`z-[5]`) + foreground stages (`z-[25]`) so `KnightSparkleField` (`z-[18]`) shines seamlessly across sections.

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `public/videos/parent-control.mp4` (`57,477,720` bytes) is present on disk alongside 5 other MP4s and is wired via `videoSrc: "/videos/parent-control.mp4"` at `src/lib/threat-videos.ts:153`; `#dashboard`'s toggleable `"Live Sync Feed"` plays it via `<ThreatVideoCanvas />` alongside primary interactive HTML controls (with automatic Canvas 2D fallback if `videoSrc` is unset) | Phase Requirements / Architecture Patterns | Low — `ThreatVideoCanvas` supports both `<video>` playback and Canvas 2D fallback seamlessly |
| A2 | The 24–32 curated web apps shown across `#ecosystem`'s 4 counter-moving rows and the 6 sample chronological events in `#timeline` represent illustrative Knight Browser demonstrations grounded in `PROJECT.md` features | Context / Architecture Patterns | Low — copy/domain entries can be adjusted easily in `src/lib/phase3-showcase.ts` |

## Open Questions (RESOLVED)

1. **RESOLVED: Should `public/videos/parent-control.mp4` be recorded or omitted during Phase 3 execution?**
   - **Resolution:** `public/videos/` now holds **6** real MP4 files (`ad-blocker.mp4`, `gambling.mp4`, `image-blur.mp4`, `keyword-shield.mp4`, `parent-control.mp4` [`57,477,720` bytes], and `social-shield.mp4`), and `src/lib/threat-videos.ts:153` explicitly wires `videoSrc: "/videos/parent-control.mp4"` (`title: "LIVE PARENT CONTROL & APPROVAL"`). `<ThreatVideoCanvas />` renders the real MP4 inside `#dashboard`'s toggleable `"Live Sync Feed"` preview while keeping the interactive HTML Parent Dashboard UI primary and preserving automatic Canvas 2D fallback (`src/lib/threat-videos.ts:567-599`) if `videoSrc` is omitted.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | `node --test` strip-types unit suite, build tooling | ✓ | `v24.13.0` | — |
| npm | Lint & build scripts | ✓ | `11.6.2` | — |
| TypeScript (`tsc`) | Static type checking (`npx tsc --noEmit`) | ✓ | `^5` (`package.json:32`) | — |
| ESLint (`eslint-config-next`) | React 19 hook & Next.js linting (`npm run lint`) | ✓ | `16.4.6` (`package.json:30`) | — |
| Next.js `npm run build` | Production Turbopack build | ✓ (requires `BypassSandbox: true` on Windows due to `next/font/google` network fetch) | `16.4.6` | Verify `npx next typegen` + `npx tsc --noEmit` + `npm run lint` inside sandbox first |

**Missing dependencies with no fallback:** None.
**Missing dependencies with fallback:** None (run `npm run build` with `BypassSandbox: true` when verifying Google Font fetching on Windows).

## Validation Architecture

`workflow.nyquist_validation` is absent in `.planning/config.json` (`"workflow": { "mode": "tracer-first", "verify_plans": true, "auto_commit": false }` `[VERIFIED: .planning/config.json:3-7]`), so validation architecture is **enabled**.

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Node.js built-in test runner (`node:test` + `node:assert/strict`) on Node `v24.13.0` |
| Config file | None — runs directly on ES `.mjs` files importing strip-types `.ts` modules |
| Quick run command | `node --test tests/phase3-showcase.test.mjs` |
| Full suite command | `node --test tests/scroll-math.test.mjs tests/knight.test.mjs tests/command-palette.test.mjs tests/phase3-showcase.test.mjs; npx next typegen; npx tsc --noEmit; npm run lint` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| `SHW-02` | Deterministic particle burst radial vectors, `#ecosystem` alternating left/right counter-row offset math, and `overflow-x-clip` / CSS utility presence | unit + smoke | `node --test tests/phase3-showcase.test.mjs` | ❌ Wave 0 |
| `SHW-03` | `MODERATE`, `STRICT`, `WALLED GARDEN` baseline category preset mapping + 6-category toggle state + domain evaluation (`evaluateDomainPolicy`) | unit | `node --test tests/phase3-showcase.test.mjs` | ❌ Wave 0 |
| `SHW-04` | Clamped horizontal timeline track offset calculation (`computeTimelineTrackX`), immutable 7 quick time-limit chip budget additions (`applyTimeLimitChip`), schedule selection, and `Always Block` / `Always Allow` override precedence | unit | `node --test tests/phase3-showcase.test.mjs` | ❌ Wave 0 |
| `ALL` | Phase 1–2 non-regression (`SECTION_ANCHORS.length === 10`, `scroll-math`, `command-palette`), TypeScript strict check, ESLint React 19 hook rules, Turbopack production build | integration | Full suite command + `npm run build` (`BypassSandbox: true`) | ✅ Existing suites |

### Sampling Rate
- **Per task commit:** `node --test tests/phase3-showcase.test.mjs tests/knight.test.mjs && npx tsc --noEmit && npm run lint`
- **Per wave merge:** Full test suite + `npx next typegen` + `npx tsc --noEmit` + `npm run lint`
- **Phase gate:** Full suite green + `npm run build` (`BypassSandbox: true`) verified before `/gsd-verify-work`

### Wave 0 Gaps
- [ ] `src/lib/phase3-showcase.ts` — pure strip-types TypeScript logic covering `SHW-02`, `SHW-03`, `SHW-04`
- [ ] `tests/phase3-showcase.test.mjs` — `node:test` unit suite verifying policy modes, 6 toggles, overrides, 7 quick chips, counter-row offsets, timeline scrub math, and particle burst vectors

## Security Domain

`security_enforcement` is absent in `.planning/config.json` (`"workflow": { "mode": "tracer-first", "verify_plans": true, "auto_commit": false }` `[VERIFIED: .planning/config.json:3-7]`), so Security Domain checks are **enabled**.

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | Marketing showcase only; no user auth or credentials stored on `Knight-Web` |
| V3 Session Management | no | Client-only ephemeral simulation state; real parent sessions reside on external `PARENT_DASHBOARD_URL` |
| V4 Access Control | no | No backend API endpoints or authorization gates in Phase 3 |
| V5 Input Validation | yes | Sanitize / normalize simulated domain tester & override inputs strictly against safe character patterns and render exclusively via React JSX text nodes (zero `dangerouslySetInnerHTML`, zero navigation to simulated threat URLs) |
| V6 Cryptography | no | No cryptographic operations in Phase 3 |

### Known Threat Patterns for Next.js / Client Interactive Showcase

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| XSS / HTML injection via interactive URL tester or custom override input | Tampering | Validate/strip protocol prefixes purely in JS (`normalizeDomainInput`), never pass to `href` or `dangerouslySetInnerHTML`, render purely as JSX text nodes |
| Reverse tabnabbing on external Parent Dashboard links | Elevation / Spoofing | Always pair `href={PARENT_DASHBOARD_URL}` (`target="_blank"`) with `rel="noopener noreferrer"` (matching `src/components/Header.tsx:74`) |
| ScrollTrigger / animation memory or DOM leaks | Denial of Service | Wrap all ScrollTriggers in `gsap.context(..., sectionRef)` with `ctx.revert()` cleanup; cap particle burst count (`<= 16` deterministic spans) and clear burst timers on unmount |
| Supply-chain dependency poisoning | Tampering | Zero new npm packages installed in Phase 3 |

## Sources

### Primary (HIGH confidence)
- In-repo files read in full/targeted ranges this session:
  - `src/app/globals.css` (lines 1-397) — design tokens, fonts, `overflow-x: clip`, Phase 1-2 keyframes & reduced-motion baseline
  - `src/app/page.tsx` (lines 1-54) — `HomePage` layout, `KnightSparkleField`, `downstreamAnchors`
  - `src/config/knight.ts` (lines 1-446) — `PARENT_DASHBOARD_URL`, `SECTION_ANCHORS`, `NAV_LINKS`, `COMMAND_PALETTE_ITEMS`
  - `src/components/ScrollTelemetryHud.tsx` (lines 1-155) — baseline `"shield" | "engine" | null` HUD and `"knight:telemetry-stage"` bus
  - `src/components/KnightSparkleField.tsx` (lines 1-410) — fixed `z-[18]` mist layer and Hero scroll fade
  - `src/components/ExplodedEngineShowcase.tsx` (lines 1-572) — `z-[5]` / `z-[25]` composition & `ScrollTrigger` telemetry pattern
  - `src/components/ScrollLockShield.tsx` (lines 1-377) — 3D perspective card tilt and `ThreatVideoCanvas` wiring
  - `src/components/ThreatVideoCanvas.tsx` (lines 1-161) — real MP4 vs Canvas 2D automatic fallback
  - `src/lib/threat-videos.ts` (lines 1-650) — `"parent-control"` prepped `ThreatVideoSpec` and procedural fallback
  - `src/components/SmoothScroll.tsx` (lines 1-52) — Lenis + GSAP `ScrollTrigger` ticker sync
  - `node_modules/gsap/ScrollTrigger.js` (lines 1180-1260, 1495-1560) — `.pin-spacer` DOM wrapping & `position: fixed` behavior
  - `node_modules/next/dist/docs/01-app/01-getting-started/05-server-and-client-components.md` & `08-caching.md` — Next.js 16.4.6 `Cache Components` & Client boundary rules
- Official MDN & Chrome Scroll-Driven Animations documentation (`developer.mozilla.org`, `developer.chrome.com`) — `animation-timeline: view()`, `animation-range`, `@supports (animation-timeline: view())`, and `overflow: hidden` vs `overflow: clip` scroller lookup behavior.
- Official GSAP ScrollTrigger documentation (`gsap.com`) — horizontal `pin: true` + `scrub` + `ease: "none"` + `invalidateOnRefresh: true` with Lenis.

### Secondary (MEDIUM confidence)
- Cross-checked existing test suite (`node --test tests/*.mjs` — 13/13 passing), `npx tsc --noEmit` (exit 0), and `npm run lint` (exit 0) in workspace.

### Tertiary (LOW confidence)
- None.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — verified exact versions on disk in `package.json` and `node_modules/*/package.json`; zero new dependencies needed.
- Architecture: HIGH — directly aligns with existing Phase 2 stacking (`z-[5]` / `z-[18]` / `z-[25]`), `ScrollTelemetryHud` event bus (extended in `03-01`), `SmoothScroll`, `globals.css` design tokens (Phase 3 CSS utilities added in `03-01`), and `"parent-control"` slot in `threat-videos.ts`.
- Pitfalls: HIGH — verified `pin-spacer` reparenting in `node_modules/gsap/ScrollTrigger.js`, `overflow: hidden` vs `overflow: clip` scroller behavior via MDN/Chrome docs, and React 19 / `Cache Components` rules in `next.config.ts` and `node_modules/next/dist/docs/`.

**Research date:** 2026-11-29
**Valid until:** 2026-12-29 (30 days — pinned stack and in-repo contracts)
