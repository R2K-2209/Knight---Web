# Phase 3 Context: Clickable Block Screen, 180° Flip Wall, Security Modes & Timeline Morph

## Decisions

### 1. Evolved Design Tokens, Seamless Surface Continuity & Telemetry Wiring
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

### 2. `#control` (`Website Blocked — Knight`) & `180°` 3D Flip Transition into `#ecosystem` (`SHW-02`)
- **Interactive `Website Blocked — Knight` Showcase (`#control`):**
  - Live interactive HTML/CSS browser block page displaying `KnightEmblemSvg`, selectable blocked URLs/categories (e.g., `aviator-bet.com` [`GAMBLING & BETTING`], `unblock-vpn.net` [`VPN & PROXY SITES`], `viral-shorts.social` [`SOCIAL MEDIA`]), block reason copy, and `SafeSearch ON` telemetry pill.
  - Working **`Back to safety`** button: transitions the simulated viewport to a safe destination confirmation (`knight://safe-home` / curated safe site) with instant reset/replay toggle.
  - Working **`Ask parent for permission`** button: spawns a deterministic radial particle burst using `.knight-particle-dot` (`--burst-x`, `--burst-y` in `src/app/globals.css`) and updates request state (`Sending to knight-dashboard.vercel.app...` -> `Permission Request Sent`), including an interactive simulated parent approval/deny preview toggle.
- **`180°` 3D Flip & 4 Counter-Moving Ecosystem Rows (`#ecosystem`):**
  - Smooth scroll-driven transition (`animation-timeline: view()` / `view-timeline` inside `@supports (animation-timeline: view())`, paired with a GSAP `ScrollTrigger` fallback when `view()` is unsupported and static accessible fallback under `prefers-reduced-motion: reduce`) executing a `rotateY(180deg)` reveal into `#ecosystem`.
  - `#ecosystem` renders **4 counter-moving ecosystem rows** (alternating horizontal drift: row 0 left, row 1 right, row 2 left, row 3 right) featuring curated & managed web apps, safe search, learning, video, and creator/social domains.
  - Interactive card flip uses the pre-seeded `.knight-flip-scene` / `.knight-flip-card` / `.knight-flip-face` / `.knight-flip-face-back` CSS classes (`src/app/globals.css`) inside an outer scroll wrapper so CSS scroll-driven transforms never override click/hover `.is-flipped` (`rotateY(180deg)`) states.
  - Horizontal clipping containers use `overflow-x-clip` (never `overflow-hidden`) so `view()` scroller lookups and sticky/pinned sections remain unbroken.

### 3. `#modes` (`05 / SECURITY LEVELS`) (`SHW-03`)
- **3 Expandable Interactive Security Level Showcase Cards:**
  - `MODERATE` (Balanced Family Filter)
  - `STRICT` (Maximum Shield + Anti-Bypass Default)
  - `WALLED GARDEN` (Allowlist-Only Approved Sites)
  - Clicking/activating a card expands its policy rule breakdown (`aria-expanded`, `aria-pressed`) and updates the 6 category filter toggles below to that level's baseline rule preset.
- **6 Working Category Filter Toggles:**
  - `Adult Content`, `Gambling & Betting`, `Social Media`, `Gaming Platforms`, `VPN & Proxy Sites`, `URL Shorteners`.
  - Toggling individual categories marks custom policy adjustments live and updates an inline simulated URL policy tester (`BLOCKED` vs `ALLOWED`) powered by pure deterministic evaluation rules.

### 4. `#timeline` Pinned Horizontal Scrub & Morph into `#dashboard` (`SHW-04`)
- **`#timeline` GSAP `ScrollTrigger` Pinned Horizontal Activity Timeline:**
  - Uses GSAP `ScrollTrigger` (`pin: true`, `scrub: true`, `ease: "none"`, `anticipatePin: 1`, `invalidateOnRefresh: true`) inside `gsap.context(..., sectionRef)` to horizontally scrub across chronological Knight Browser safety events (`SafeSearch & Image Blur`, `Gambling Blocked`, `Educational Safe Session`, `VPN/Proxy Bypass Halted`, `YouTube +30m Limit Hit`, `Parent Dashboard Override Synced`).
  - Wrapped in a dedicated non-conditional pin wrapper with `ctx.revert()` cleanup so React 19 DOM reconciliation never conflicts with GSAP `.pin-spacer`. Under `prefers-reduced-motion: reduce`, renders a static/scrollable strip with Prev/Next navigation buttons instead of pinning.
- **Morph / Handoff & `"parent-control"` Live Slot into `#dashboard`:**
  - Bridges the end of `#timeline` into `#dashboard` via `.knight-carrier-beam` telemetry conduit animation (`src/app/globals.css`).
  - Surface the prepped `"parent-control"` slot from `src/lib/threat-videos.ts` (`THREAT_VIDEO_SPECS`) cleanly inside `#dashboard` via an interactive `"Live Sync Feed"` preview card/toggle using `<ThreatVideoCanvas />` alongside the interactive HTML Parent Dashboard UI — rendering the procedural `"parent-control"` Canvas 2D sync view today and automatically upgrading to MP4 playback if `videoSrc` is populated later.
- **`#dashboard` Tilted 3D Clickable Parent Dashboard (`https://knight-dashboard.vercel.app`):**
  - Tilted 3D interactive preview frame linking to `PARENT_DASHBOARD_URL` (`target="_blank" rel="noopener noreferrer"`).
  - **Child Pairing Pill:** `Connected` (with interactive child profile switch / connection status indicator).
  - **4 Working Filter Tabs:** `Controls`, `Time Limits`, `Activity`, `Overrides`.
  - **7 Quick Time-Limit Chips:** `YouTube +30m`, `WhatsApp +20m`, `Instagram +15m`, `Roblox +45m`, `TikTok +15m`, `Netflix +45m`, `Discord +30m` updating interactive per-app daily allowances.
  - **Schedules:** `Every Day`, `Weekdays`, `Weekends`, `Custom Days` (with selectable weekday pills).
  - **Custom Overrides:** `Always Block`, `Always Allow` interactive domain override list & rule toggle.

## Agent's Discretion
- Exact component file names and split boundaries under `src/components/` (e.g. `ControlBlockShowcase.tsx`, `EcosystemFlipWall.tsx`, `SecurityModesShowcase.tsx`, `ActivityTimelineScrub.tsx`, `ParentDashboardPreview.tsx`) and pure helper module placement under `src/lib/` (e.g. `src/lib/phase3-showcase.ts`).
- Exact 24–32 curated apps/domains distributed across the 4 `#ecosystem` rows and their back-face protection badges, plus copy wording for the 6 `#timeline` activity cards.
- Exact micro-layout proportions, responsive grid breakpoints (`1440×900` desktop and `390×844` mobile), and optional Command Palette additions (while preserving `SECTION_ANCHORS.length === 10` tested by `tests/knight.test.mjs`).
- Choice of how `"Live Sync Feed"` (`"parent-control"` `ThreatVideoCanvas`) toggles or docks inside `#dashboard` (`Controls` / `Activity` tab or compact side preview drawer) so it enhances without hiding interactive HTML controls.

## Deferred Ideas
- WebGL electric plasma divider wave, dashed wireframe spec grid (`#benefits`) with 5×5 LED dot-matrix icons, giant pixel-font `#stats` counters, tabbed `PARENTS` / `TECHNICAL` `#faq` accordions, and sticky curtain-reveal `<footer>` with Three.js 3D Armored Knight Shield Core (Phase 4: `TRST-01`, `TRST-02`, `TRST-03`).
- Live Playwright/Chromium visual QA audit across desktop/mobile viewports and production bundle performance pass (Phase 5: `PERF-01`).
- Real backend persistence/authentication for `knight-dashboard.vercel.app` (out of scope — `Knight-Web` is a client-side interactive showcase; external dashboard stays linked via `PARENT_DASHBOARD_URL`).
