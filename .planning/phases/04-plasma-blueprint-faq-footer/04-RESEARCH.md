# Phase 4: WebGL Plasma Rim, Wireframe Spec Grid, FAQ & 3D Knight Shield Footer - Research

**Researched:** 2026-11-29
**Domain:** Next.js 16.4.6 App Router (`Cache Components`), React 19.3.0, Tailwind CSS v4, Direct `three@0.187.0` WebGL Fragment Shaders & Procedural PBR Geometry, Web Audio API Synthesis, WAI-ARIA Tabs/Accordions, Sticky Curtain-Reveal Footer Architecture
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

#### 1. Palette Bridge, Layout Continuity & Telemetry Extension
- **Dual-Contrast Transition (`#111111` Slate -> `#38f9ff` / `#b0f837` Plasma -> `#f4f4f4` Blueprint -> `#111111` Slate -> `<footer>`):**
  - Honors evolved `src/app/globals.css` tokens (`--color-obsidian: #08090b`, `--color-slate-surface: #111111`, `--color-card: #1a1a1a`, `--color-blueprint: #f4f4f4`, `--color-blueprint-ink: #0c0e12`, `--color-electric: #b0f837`, `--color-electric-alt: #38f9ff`, `--color-safe: #22c55e`, `--color-alert: #ff4228`).
  - Downstream sections (`#stats`, `#faq`) preserve the `<section className="relative ...">` non-stacking pattern (`z-[5] bg-slate-surface` slab + `z-[25]` content) so fixed `KnightSparkleField` (`z-[18]`) gleams continuously behind them.
  - `#benefits` (`08 / SPECIFICATIONS`) transitions cleanly via the Three.js WebGL Electric-Blue Plasma Wave (`#38f9ff` core with `#b0f837` highlights) from dark `#111111` into architectural `#f4f4f4` Blueprint (`bg-blueprint text-blueprint-ink`, opaque `z-[23]` drafting surface + subtle dashed CAD grid), then steps back cleanly into `#111111` for `#stats` (`09 / VERIFIED SPECS`).
- **Telemetry & Motion Discipline:**
  - Extend `ScrollTelemetryHud` (`src/components/ScrollTelemetryHud.tsx`) from 7 stages to all 10 `SECTION_ANCHORS` stages (`"benefits"` -> `"08 BENEFITS"`, `"stats"` -> `"09 STATS"`, `"faq"` -> `"10 FAQ"`), hiding cleanly when the sticky `<footer>` dominates the viewport.
  - Every new Three.js canvas (`PlasmaDividerCanvas`, `KnightShieldCoreCanvas`) uses direct `three` (`@types/three`) gated behind `usePostPaintBoot()`, `useReducedMotion()`, `ResizeObserver`, `webglcontextlost`, and full `.dispose()` cleanup — matching `KnightUniverseCanvas.tsx` with zero new npm dependencies.

#### 2. Three.js Electric-Blue Plasma Rim Wave & Dashed Wireframe `#benefits` (`TRST-01`)
- **`PlasmaDividerCanvas` (Shader Wave Bridge):**
  - Full-width Three.js WebGL fragment-shader band bridging the bottom of `#dashboard` (`#111111`) into `#benefits` (`#f4f4f4`).
  - Uses FBM / domain-warped sine-plasma crest ribbons in electric cyan-blue (`#38f9ff`) and deep cerulean/lime energy filaments, responding smoothly to scroll velocity (`ScrollTrigger` or passive scroll delta) and horizontal pointer attraction.
  - Renders a clean static crisp SVG/CSS electric wave crest immediately during SSR / pre-boot and permanently under `prefers-reduced-motion: reduce`.
- **`#benefits` Dashed Wireframe Spec Grid (`08 / SPECIFICATIONS`) + 5×5 LED Dot-Matrix Icons:**
  - 6 engineering specification cards framed in crisp architectural `#f4f4f4` (`bg-blueprint`) with dashed borders (`border-dashed border-blueprint-ink/25`), technical corner crosshairs, and micro-telemetry codes (`KB-SPEC-01` .. `KB-SPEC-06`):
    1. Kernel-Level Block Engine (zero browser add-ons needed; policies cannot be removed inside Settings)
    2. Real-Time Vision & Keyword Blur (automatic client-side masking of unsafe thumbnails & text before display)
    3. Forced SafeSearch Lock (`google.com` & search engines locked ON at network/engine boundary)
    4. Anti-Bypass VPN & Proxy Shield (terminates proxy mirrors, open tunnels & disguised URL shorteners)
    5. Multi-Device Parent Sync (`knight-dashboard.vercel.app` PIN-protected live category/time overrides)
    6. Zero-Ad & Zero-Tracker Core (strips ad scripts, popups, and telemetry beacons natively)
  - Each card includes a bespoke **5×5 LED Dot-Matrix Icon** (`25` crisp LED cells encoded as `0 | 1` deterministic bitmaps in `src/lib/phase4-trust.ts`), animating subtle pulse waves on hover/focus (`prefers-reduced-motion` shows crisp static lit pattern).

#### 3. Giant Pixel-Font `#stats` Counters & Tabbed `#faq` Accordions (`TRST-02`)
- **`#stats` (`09 / VERIFIED SPECS`) Pixel Counter Band:**
  - Reads authoritative `PRODUCT_STATS` from `src/config/knight.ts` (`0`, `3`, `6+`, `100%`) so copy stays single-sourced and `tests/knight.test.mjs` invariants remain untouched.
  - Displays oversized `--font-silkscreen` (`font-pixel`) numerals anchored with smooth GSAP `ScrollTrigger` count-up (`0`, `0 -> 3`, `0 -> 6+`, `0 -> 100%`) powered by pure formatting/interpolation math in `src/lib/phase4-trust.ts` (static final values under `prefers-reduced-motion: reduce`).
- **`#faq` (`10 / FAQ`) Tabbed Parent & Technical Accordions:**
  - Accessible `tablist` (`PARENTS` | `TECHNICAL`) with `role="tab"`, `aria-selected`, keyboard `ArrowLeft`/`ArrowRight` navigation, and crisp active indicator.
  - Collapsible accordion items (`button` trigger with `aria-expanded`, `aria-controls`, rotating `Plus`/`ChevronDown` icon) covering real Knight Browser workflows:
    - **PARENTS:** Zero-extension setup, how Kids Ask Permission works, VPN/proxy blocking, Parent PIN lock & daily per-app time limits, supported platforms (Windows/iOS/Android), pricing (Free Download).
    - **TECHNICAL:** Architecture (built-in Chromium/engine filtering vs uninstallable extensions), local visual blur speed/privacy (on-device, no browsing history sold), network SafeSearch enforcement, anti-bypass hardening, Parent Dashboard telemetry sync (`knight-dashboard.vercel.app`), system requirements.

#### 4. Sticky Curtain-Reveal `<footer>` & Three.js 3D Armored Knight Shield Core (`TRST-03`)
- **Sticky Curtain-Reveal Architecture:**
  - All upper page sections sit inside a dedicated non-overflow-hidden foreground curtain wrapper (`relative z-[25] bg-slate-surface`) above a sticky `<footer>` (`sticky bottom-0 z-[10] min-h-[76svh] max-h-[92svh]`) inside `.knight-curtain-root` (remember `overflow-x: clip` ONLY on root, never `overflow: hidden` which breaks `position: sticky`!).
  - Under `prefers-reduced-motion: reduce` or viewports where `footer` height exceeds viewport height, falls back cleanly to standard document flow (`static`) so no bottom link or canvas is ever trapped off-screen.
- **Interactive Three.js 3D Armored Knight Shield Core (`KnightShieldCoreCanvas.tsx`):**
  - Procedural beveled armored hexagonal/kiteshield chassis + angular visor crest + breathing vent geometry matching `Logo.png` / `KnightEmblemSvg` (`three` `ExtrudeGeometry` / beveled prism meshes + inner recessed visor mesh + orbiting hex security ring!).
  - **Drag-to-Orbit:** Pointer drag rotates the shield smoothly in 3D with velocity inertia damping and subtle spring return (`cursor-grab` / `cursor-grabbing`), plus touch drag support.
  - **Click Impulse & Web Audio Pulse Sound:** Clicking/tapping the shield (when not dragging) triggers an expanding radial shield pulse + kinetic recoil impulse AND synthesizes a clean sci-fi metallic/plasma chord via Web Audio API (`AudioContext` initialized lazily inside the click handler with a visible `Mute / Sound ON` toggle!).
  - **3 Swappable Armor Skins** (`Obsidian Chrome`, `Electric Blue Plasma`, `Stealth Carbon`) controllable via clickable skin swatches beside the canvas, dynamically updating Three.js metalness, roughness, base albedo, visor emissive color (`#38f9ff` / `#b0f837`), and rim lighting!
- **Giant Edge-to-Edge `KNIGHT` Wordmark & Conversion Links:**
  - Monumental `KNIGHT` SVG/display wordmark spanning edge-to-edge along the lower curtain edge (`pointer-events-none select-none`), paired with direct platform links (`/download`, `/download/ios`, `/download/android`), external `Parent Dashboard` link (`PARENT_DASHBOARD_URL`), section anchors (`#engine`, `#modes`, `#benefits`, `#faq`), and a `.cta-tear` `Download Knight` footer CTA.

### Agent's Discretion
- Exact pure module/component file names (`src/lib/phase4-trust.ts`, `tests/phase4-trust.test.mjs`, `src/components/PlasmaDividerCanvas.tsx`, `src/components/BenefitsBlueprintGrid.tsx`, `src/components/PixelStatsBand.tsx`, `src/components/FaqAccordionSection.tsx`, `src/components/KnightShieldCoreCanvas.tsx`, `src/components/KnightCurtainFooter.tsx`).
- Exact procedural Web Audio synthesis envelope (`OscillatorNode` + `GainNode` filter sweep) and Three.js vertex/fragment shader tuning for `PlasmaDividerCanvas` and `KnightShieldCoreCanvas`.
- Exact responsive layout proportions tested at `1440×900` desktop and `390×844` mobile without horizontal overflow.

### Deferred Ideas (OUT OF SCOPE)
- Phase 5 live Playwright/Chromium visual QA pass across `1440×900` & `390×844` viewports, reduced-motion sweep, and production domain (`knightbrowser.app`) SEO/metadata hardening (`PERF-01`).
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| `TRST-01` | Three.js electric-blue (`#38f9ff`) WebGL plasma divider wave transitioning into a dashed wireframe blueprint grid (`#benefits`) with 5×5 LED dot-matrix icons | Direct `three@0.187.0` fragment-shader wave bridge (`PlasmaDividerCanvas`) matching sRGB CSS tokens (`17/255` `#111111` to `244/255` `#f4f4f4` without `<colorspace_fragment>` seam), SVG SSR/reduced-motion crest fallback, opaque `z-[23] bg-blueprint` slab isolating `z-[18]` `KnightSparkleField`, high-contrast `#0c0e12` (`text-blueprint-ink`) typography, and deterministic 25-cell `(0 \| 1)[]` LED bitmaps in `src/lib/phase4-trust.ts` |
| `TRST-02` | Giant pixel-font `#stats` counters (`0` Trackers, `3` Security Modes, `6+` Filter Engines, `100%` Built-In) + tabbed `PARENTS` / `TECHNICAL` `#faq` accordions | Single-sourced `PRODUCT_STATS` (`["0", "3", "6+", "100%"]` `[VERIFIED: src/config/knight.ts:128-153]`) with `--font-silkscreen` (`font-pixel` `[VERIFIED: src/app/globals.css:36]`), pure `parseStatDisplayToken` / `formatAnimatedStat` helpers, GSAP `ScrollTrigger` ref-driven count-up, WAI-ARIA APG `tablist`/`tab`/`tabpanel` (`ArrowLeft`/`ArrowRight`/`Home`/`End`) + `aria-expanded` accordion pattern `[CITED: w3.org]`, and `ScrollTelemetryHud` extension to `"08 BENEFITS"`..`"10 FAQ"` |
| `TRST-03` | Sticky curtain-reveal `<footer>` revealing giant edge-to-edge `KNIGHT` wordmark + orbitable, clickable Three.js **3D Armored Knight Shield Core** with click pulse, Web Audio sound, and 3 swappable armor skins | `overflow-x: clip` preservation (`[VERIFIED: src/app/globals.css:43]`), dynamic height + viewport guard (`shouldEnableCurtainSticky`) preventing clipped footer links on short/mobile screens, curtain-seam `IntersectionObserver` pausing off-screen sticky WebGL, procedural `ExtrudeGeometry` shield + `PMREMGenerator` dark studio lighting + `MeshPhysicalMaterial` 3-skin updates, `<= 6px` click-vs-drag `Raycaster` pulse, lazy gesture-unlocked Web Audio synthesizer (`AudioContext.resume()`), and `onFocusCapture` sticky reveal |
</phase_requirements>

## Summary

Phase 4 completes the Knight Browser landing experience below `#dashboard` (`#111111`) by replacing the Phase 4 anchor placeholder list and minimal `<footer>` in `src/app/page.tsx` with four tightly coupled production bands: an interactive WebGL electric-blue plasma bridge (`PlasmaDividerCanvas`) entering an opaque `#f4f4f4` architectural blueprint specification grid (`#benefits`), a return to `#111111` slate with oversized Silkscreen pixel counters (`#stats`) and accessible tabbed FAQs (`#faq`), and a theatrical sticky curtain-reveal `<footer>` housing an interactive procedural Three.js **3D Armored Knight Shield Core** (`KnightShieldCoreCanvas`) plus an edge-to-edge `KNIGHT` wordmark and platform conversion links.

Zero new npm dependencies are needed. Every library required (`three@0.187.0`, `@types/three@0.187.0`, `gsap@3.15.1`, `lucide-react@1.83.0`, React `19.3.0`, Next.js `16.4.6`, Tailwind CSS `4.3.3`) is already installed and verified. Following the existing `KnightUniverseCanvas.tsx` architecture—direct imperative `three` inside `useEffect` gated by `usePostPaintBoot` and `useReducedMotion`—avoids `@react-three/fiber`'s React 19 reconciler weight, shares the already-downloaded `three` chunk, keeps concurrent WebGL contexts bounded to `<= 3` (well below Chromium's context limit), and provides deterministic `BufferGeometry`/`Material`/`PMREMGenerator`/`WebGLRenderer` disposal plus `webglcontextlost`/`webglcontextrestored` handling.

The highest-risk engineering pitfalls in Phase 4 are subtle browser-geometry and color-space interactions: (1) `<footer>` with `position: sticky; bottom: 0` reports `isIntersecting: true` to a standard `IntersectionObserver` even while covered at `scrollY = 0` by the upper curtain—so `KnightShieldCoreCanvas` MUST gate its RAF loop on a bottom-of-curtain seam sentinel rather than `footerRef`; (2) `overflow-x: clip` on `html, body` must never be overridden by `overflow-hidden` on the foreground curtain wrapper (`z-[25]`) because `overflow-hidden` breaks `#shield`, `#engine`, `#ecosystem` (`view()`), and sticky positioning; (3) `PlasmaDividerCanvas` raw `ShaderMaterial` outputs sRGB directly (`17/255 = 0.06667` for `#111111` and `244/255 = 0.95686` for `#f4f4f4`) so omitting `<colorspace_fragment>` eliminates tonal seam lines; and (4) `ScrollTelemetryHud` must detect when `#faq`'s bottom rises above mid-viewport to hide cleanly over `<footer>` rather than peeking behind the wordmark.

**Primary recommendation:** Build pure Phase 4 data models, 5×5 LED bitmaps, stat interpolation, FAQ keyboard indexing, armor skin configs, gesture classification, and curtain geometry guards in strip-types-safe `src/lib/phase4-trust.ts` (+ `tests/phase4-trust.test.mjs`), use direct `three` with seam-gated RAF and full disposal for both WebGL canvases, isolate `#benefits` at opaque `z-[23] bg-blueprint`, and guard sticky `<footer>` height dynamically via `ResizeObserver`.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Page composition & curtain wrapper (`src/app/page.tsx`) | Frontend Server (SSR) | Browser / Client | `HomePage` remains a deterministic Server Component compatible with `cacheComponents: true` (`"cacheComponents: true,"` `[VERIFIED: next.config.ts:4]`) composing client islands cleanly |
| `PlasmaDividerCanvas` & `KnightShieldCoreCanvas` WebGL scenes | Browser / Client (`"use client"`) | Static SVG fallback (SSR) | Direct `three@0.187.0` imperative WebGL + `ResizeObserver` + `webglcontextlost` runs strictly client-side after `usePostPaintBoot()` (`[VERIFIED: src/lib/use-post-paint-boot.ts:39]`), while inline SVG renders instantaneously during SSR and `prefers-reduced-motion` |
| Web Audio shield pulse synthesizer | Browser / Client (`"use client"`) | — | `AudioContext` + `OscillatorNode` + `BiquadFilterNode` created lazily inside explicit user click/tap handlers per browser autoplay policy (`[CITED: developer.mozilla.org]`) |
| `#benefits` Blueprint grid, `#stats` GSAP counters, `#faq` WAI-ARIA tabs/accordions, `<footer>` | Browser / Client (`"use client"`) | Tailwind CSS v4 compositor | Stateful FAQ tab/accordion expansion, GSAP `ScrollTrigger` stat count-up via DOM refs, and `ResizeObserver` curtain sticky gating run cleanly in client components |
| Pure datasets, LED bitmaps, stat math, armor skins, gesture & sticky rules | Shared Pure TS (`src/lib/phase4-trust.ts`) | Node Test Runner (`tests/*.test.mjs`) | Native Node `v24.13.0` strip-types compatibility (`zero enum`, `zero @/ aliases`, `zero external runtime imports`) enables sub-second `node --test` Nyquist verification |

## Standard Stack

Phase 4 installs **zero new npm packages** (all packages are already present in `package.json` and `node_modules/`).

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| `next` | `"16.4.6"` (`"next": "16.4.6"` `[VERIFIED: package.json:19]`, `"version": "16.4.6"` `[VERIFIED: node_modules/next/package.json:3]`) | App Router, Turbopack, `Cache Components` (`cacheComponents: true,` `[VERIFIED: next.config.ts:4]`) | Enforces deterministic Server/Client prerendering boundaries |
| `react` / `react-dom` | `"19.3.0"` (`"react": "19.3.0"`, `"react-dom": "19.3.0"` `[VERIFIED: package.json:20-21]`, `"version": "19.3.0"` `[VERIFIED: node_modules/react/package.json:7]`) | Client islands, `useSyncExternalStore`, accessible state controls | Existing project UI runtime with React 19 ESLint rules (`eslint.config.mjs:1-3`) |
| `three` / `@types/three` | `"^0.187.0"` / `"0.187.0"` (`"three": "^0.187.0"`, `"@types/three": "^0.187.0"` `[VERIFIED: package.json:14,22]`, `"version": "0.187.0"` `[VERIFIED: node_modules/three/package.json:3]`, `[VERIFIED: node_modules/@types/three/package.json:3]`) | `PlasmaDividerCanvas` fragment shader wave + `KnightShieldCoreCanvas` procedural `ExtrudeGeometry` 3D Shield Core | Matches `KnightUniverseCanvas.tsx`; shares cached Three.js chunk with zero extra reconciler overhead |
| `gsap` (`gsap/ScrollTrigger`) | `"^3.15.1"` / `"3.15.1"` (`"gsap": "^3.15.1"` `[VERIFIED: package.json:15]`) | `#stats` count-up reveal, `#benefits` / `#stats` / `#faq` `ScrollTelemetryHud` triggers | Already synced to Lenis in `SmoothScroll.tsx` (`[VERIFIED: src/components/SmoothScroll.tsx:33-41]`) |
| `tailwindcss` | `"4.3.3"` (`"tailwindcss": "4.3.3"` `[VERIFIED: package.json:31]`) | `@theme inline` tokens (`--color-blueprint`, `--color-electric-alt`, `--font-pixel`, etc.) | Project styling system (`[VERIFIED: src/app/globals.css:1,19]`) |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `lucide-react` | `"^1.83.0"` (`"lucide-react": "^1.83.0"` `[VERIFIED: package.json:17]`) | UI icons (`Plus`, `ChevronDown`, `Volume2`, `VolumeX`, `Shield`, `Sparkles`, `ExternalLink`, `Monitor`, `Smartphone`) | Accordion indicators, Web Audio mute toggle, skin swatches, platform links |
| Existing shared modules | — | `usePostPaintBoot` (`[VERIFIED: src/lib/use-post-paint-boot.ts:39]`), `useReducedMotion` (`[VERIFIED: src/lib/use-reduced-motion.ts:19]`), `clamp01` (`[VERIFIED: src/lib/scroll-math.ts:37]`), `PRODUCT_STATS` / `PARENT_DASHBOARD_URL` / `INSTALLERS` (`[VERIFIED: src/config/knight.ts:2,28,128]`), `CtaTearButton` (`[VERIFIED: src/components/CtaTearButton.tsx:35]`) | Reused directly to enforce single source of truth across stats, links, and boot hooks |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Direct imperative `three` (`ShaderMaterial` + `ExtrudeGeometry`) | `@react-three/fiber` (`9.8.2` `[VERIFIED: node_modules/@react-three/fiber/package.json:3]`) + `@react-three/drei` (`10.7.9`) | `R3F` adds `react-reconciler` (`^0.34.0`), `zustand`, `suspend-react`, and declarative `<Canvas>` lifecycle abstractions `[VERIFIED: node_modules/@react-three/fiber/package.json:52-65]`, breaks consistency with `KnightUniverseCanvas.tsx`, and complicates custom sticky-seam RAF pausing and deterministic disposal. Direct `three` is lighter, faster, and already proven in-repo. |
| Native Web Audio API synthesis (`AudioContext` + `OscillatorNode` + `BiquadFilterNode`) | Static `.mp3`/`.wav` sound assets | Procedural synthesis needs zero external asset requests, supports skin-specific harmonic tuning, and never fails offline or on missing MIME headers. |
| Pure CSS `position: sticky; bottom: 0` with `ResizeObserver` guard | GSAP `ScrollTrigger` pinning for `<footer>` | CSS `sticky bottom-0` runs natively on compositor without `.pin-spacer` DOM mutations, while `ResizeObserver` dynamically disables sticky (`static`) whenever footer height exceeds `0.92 * vh` or viewport `< 768px`. |

**Installation:**
No new packages required (`package.json` already contains all dependencies).

## Package Legitimacy Audit

Zero external packages are installed, added, or upgraded in Phase 4. All dependencies reside in `package.json` and `node_modules/`:

| Package | Registry | Installed Version | Verified Source | Verdict | Disposition |
|---------|----------|-------------------|-----------------|---------|-------------|
| `next` | npm | `16.4.6` | `package.json:19`, `node_modules/next/package.json:3` | [OK] | Reused (no install) |
| `react` | npm | `19.3.0` | `package.json:20`, `node_modules/react/package.json:7` | [OK] | Reused (no install) |
| `three` | npm | `0.187.0` | `package.json:22`, `node_modules/three/package.json:3` | [OK] | Reused (no install) |
| `@types/three` | npm | `0.187.0` | `package.json:14`, `node_modules/@types/three/package.json:3` | [OK] | Reused (no install) |
| `gsap` | npm | `3.15.1` | `package.json:15` | [OK] | Reused (no install) |
| `lucide-react` | npm | `1.83.0` | `package.json:17` | [OK] | Reused (no install) |
| `tailwindcss` | npm | `4.3.3` | `package.json:31` | [OK] | Reused (no install) |

## Architecture Patterns

### System Architecture Diagram

```mermaid
flowchart TD
    Root["Root Layout & html/body (overflow-x: clip, z-50 Header)"] --> Page["page.tsx Curtain Root"]
    Page --> UpperCurtain["Upper Curtain Wrapper (relative z-[25] bg-slate-surface, NO overflow-hidden)"]
    Page --> StickyFooter["KnightCurtainFooter (sticky bottom-0 z-[10] OR static fallback)"]
    Page --> TelemetryHud["ScrollTelemetryHud (fixed z-40, 01 SHIELD..10 FAQ, hides at curtain end)"]

    UpperCurtain --> Phase1to3["Hero (#hero z-[28]) + KnightSparkleField (fixed z-[18]) + #shield..#dashboard"]
    Phase1to3 --> PlasmaBridge["PlasmaDividerCanvas (#111111 -> #38f9ff/#b0f837 Crest -> #f4f4f4, SVG fallback)"]
    PlasmaBridge --> Benefits["#benefits (opaque z-[23] bg-blueprint, 6 Dashed Wireframe Cards + 5x5 LED Matrices)"]
    Benefits --> Stats["#stats (z-[5] bg-slate-surface + z-[25] font-pixel GSAP Counters <- PRODUCT_STATS)"]
    Stats --> Faq["#faq (z-[5] bg-slate-surface + z-[25] WAI-ARIA Tabs & Accordions)"]
    Faq --> Seam["#knight-curtain-seam (IntersectionObserver wakes/pauses Footer WebGL & hides HUD)"]

    Seam -.-> StickyFooter
    StickyFooter --> ShieldCore["KnightShieldCoreCanvas (ExtrudeGeometry + PMREM + 3 Skins + Drag + Raycast Pulse)"]
    ShieldCore --> WebAudio["Lazy Web Audio API Synth (AudioContext.resume on gesture + Mute Toggle)"]
```

### Component Responsibilities

| Module / Component | Path | Responsibility |
|-------------------|------|----------------|
| Pure Phase 4 contract & helpers | `src/lib/phase4-trust.ts` | Strip-types-safe data & math: 6 `BENEFIT_SPECS` with 25-cell `ledMatrix` bitmaps, `parseStatDisplayToken` / `formatAnimatedStat`, `FAQ_TABS` / `FAQ_ITEMS` + `resolveNextTabIndex`, 3 `SHIELD_ARMOR_SKINS`, `classifyPointerGesture`, `clampShieldRotation`, `computeShieldPulseEnvelope`, `shouldEnableCurtainSticky` |
| WebGL Electric Plasma Bridge | `src/components/PlasmaDividerCanvas.tsx` | Full-width Three.js `ShaderMaterial` wave crest transitioning `#111111` -> `#38f9ff` / `#b0f837` plasma ribbon -> `#f4f4f4`, reacting to scroll velocity + pointer X with inline SVG SSR/reduced-motion/context-loss fallback |
| Blueprint Spec Grid (`#benefits`) | `src/components/BenefitsBlueprintGrid.tsx` | Opaque `z-[23] bg-blueprint text-blueprint-ink` CAD wireframe drafting section (`08 / SPECIFICATIONS`), 6 dashed cards (`KB-SPEC-01`..`KB-SPEC-06`), corner crosshairs, crisp 5×5 LED dot-matrix icons, and clean step back into `#111111` |
| Pixel Counter Band (`#stats`) | `src/components/PixelStatsBand.tsx` | Non-stacking `#stats` (`09 / VERIFIED SPECS`) over `z-[5] bg-slate-surface` + `z-[25]` content, reading `PRODUCT_STATS` verbatim (`0`, `3`, `6+`, `100%`) with `font-pixel` (`--font-silkscreen`) GSAP count-up via DOM refs |
| Tabbed FAQ Accordions (`#faq`) | `src/components/FaqAccordionSection.tsx` | Non-stacking `#faq` (`10 / FAQ`) with WAI-ARIA `tablist` (`PARENTS` \| `TECHNICAL`), `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard focus, and accessible `aria-expanded` accordion cards |
| 3D Armored Shield Core (`TRST-03`) | `src/components/KnightShieldCoreCanvas.tsx` | Procedural beveled `ExtrudeGeometry` kiteshield + inner helm + glowing visor + 4 vent bars + orbiting hex security ring + shockwave pulse ring; `PMREMGenerator` dark studio IBL; drag-to-orbit with inertia; `<= 6px` click raycast/pulse; lazy gesture Web Audio synth; 3 live-swappable armor skins |
| Sticky Curtain Footer (`<footer>`) | `src/components/KnightCurtainFooter.tsx` | Dynamic `ResizeObserver`-guarded sticky curtain (`sticky bottom-0 z-[10]` when `canStick`, `static z-[25]` fallback), `onFocusCapture` sticky uncover, skin swatches + mute button, platform/dashboard/anchor links, `.cta-tear`, and edge-to-edge `KNIGHT` SVG wordmark |
| Telemetry HUD Extension | `src/components/ScrollTelemetryHud.tsx` | Extend `TelemetryStage` to `"benefits"` (`08 BENEFITS`), `"stats"` (`09 STATS`), `"faq"` (`10 FAQ`) and auto-hide when `#faq` bottom clears above `vh * 0.48` over `<footer>` |
| Page Assembly & CSS Helpers | `src/app/page.tsx`, `src/app/globals.css` | Replace placeholder `downstreamAnchors` + temp `<footer>` with Phase 4 sections, wrap upper sections in `relative z-[25] bg-slate-surface` curtain wrapper (no `overflow-hidden`), and add `.knight-blueprint-grid` + `.knight-led-dot` utilities |

### Recommended Project Structure
```text
src/
├── app/
│   ├── globals.css                        # Add .knight-blueprint-grid, .knight-led-dot + reduced-motion guards
│   └── page.tsx                           # Upper curtain wrapper (Hero..#faq) + KnightCurtainFooter + ScrollTelemetryHud
├── components/
│   ├── ScrollTelemetryHud.tsx             # Extend to 10 stages + curtain-seam auto-hide
│   ├── PlasmaDividerCanvas.tsx            # TRST-01: WebGL #38f9ff plasma shader + SVG fallback
│   ├── BenefitsBlueprintGrid.tsx          # TRST-01: #benefits #f4f4f4 wireframe grid + 5x5 LED matrices
│   ├── PixelStatsBand.tsx                 # TRST-02: #stats Silkscreen counters sourcing PRODUCT_STATS
│   ├── FaqAccordionSection.tsx            # TRST-02: #faq WAI-ARIA PARENTS/TECHNICAL tabbed accordions
│   ├── KnightShieldCoreCanvas.tsx         # TRST-03: Three.js 3D Shield + Drag + Raycast + Web Audio + 3 Skins
│   └── KnightCurtainFooter.tsx            # TRST-03: Sticky curtain <footer> + edge-to-edge KNIGHT wordmark
└── lib/
    └── phase4-trust.ts                    # Pure strip-types datasets & deterministic math
tests/
└── phase4-trust.test.mjs                  # Node --test suite covering TRST-01, TRST-02, TRST-03 pure logic
```

### Pattern 1: WebGL Context Budget & Seam-Gated Offscreen Lifecycle
**What:** Gate every Phase 4 WebGL canvas behind `usePostPaintBoot()`, `useReducedMotion()`, and an `IntersectionObserver` pause/resume gate; handle `webglcontextlost` with `event.preventDefault()` and clean recursive disposal on unmount.
**When to use:** Both `PlasmaDividerCanvas.tsx` and `KnightShieldCoreCanvas.tsx`.
**Why:**
- Browser implementations enforce a hard limit on concurrent active WebGL contexts; exceeding it emits *"Too many active WebGL contexts. Oldest context will be lost"* and drops contexts (`[CITED: developer.mozilla.org]`).
- On `/`, `KnightUniverseCanvas` holds 1 persistent WebGL context and already pauses its RAF loop when `waveProgress >= 0.995` (`if (waveProgress >= 0.995) {` `[VERIFIED: src/components/KnightUniverseCanvas.tsx:1045]`). Adding `PlasmaDividerCanvas` (1 context) and `KnightShieldCoreCanvas` (1 context) brings peak page contexts to **3** (safe across desktop/mobile Chromium & WebKit).
- **Sticky-Bottom `IntersectionObserver` Trap:** Because `<footer>` uses `position: sticky; bottom: 0`, `IntersectionObserver(footerEl)` reports `isIntersecting: true` across the entire scroll height (even at `scrollY = 0`) because `footer`'s layout box sits pinned behind the `z-[25]` curtain! Therefore, `KnightShieldCoreCanvas` MUST observe `#knight-curtain-seam` (a `1px` marker at the bottom of the upper `z-[25]` curtain) OR check `seamEl.getBoundingClientRect().top <= vh + 260` so its RAF loop stays **completely paused** until the curtain actually begins lifting!

### Pattern 2: Raw sRGB Color Continuity in `PlasmaDividerCanvas`
**What:** Output raw sRGB values directly in `PlasmaDividerCanvas`'s `ShaderMaterial` fragment shader (`vec3(0.06667)` = `#111111` at top `vUv.y = 1.0`, `vec3(0.95686)` = `#f4f4f4` at bottom `vUv.y = 0.0`) without `#include <colorspace_fragment>`, matching `KnightUniverseCanvas.tsx`'s `POST_FRAG` (`vec3 baseCharcoal = vec3(0.06667, 0.06667, 0.06667);` `[VERIFIED: src/components/KnightUniverseCanvas.tsx:353]`).
**When to use:** Bridging `#dashboard` (`bg-slate-surface` `#111111`) into `#benefits` (`bg-blueprint` `#f4f4f4`).
**Why:** Three.js `ShaderMaterial` skips linear-to-sRGB encoding unless `#include <colorspace_fragment>` is added; matching `17/255 = 0.06667` (`#111111`) and `244/255 = 0.95686` (`#f4f4f4`) directly in `gl_FragColor` produces an exact pixel match against Tailwind CSS backgrounds with zero brightness step seam.

### Pattern 3: Stacking Context Isolation Around `#benefits` (`#f4f4f4`) & Curtain `<footer>`
**What:**
1. Wrap `#hero`, `KnightSparkleField` (`z-[18]`), `#shield`..`#dashboard`, `#benefits`, `#stats`, and `#faq` inside an upper foreground curtain `<div className="relative z-[25] bg-slate-surface knight-curtain-shadow">` with **no `overflow: hidden`** (relying on `html, body { overflow-x: clip; }` `[VERIFIED: src/app/globals.css:43]`).
2. Keep `#benefits` as `<section id="benefits" className="relative z-[23] scroll-mt-20 bg-blueprint text-blueprint-ink">` so its opaque `#f4f4f4` drafting surface cleanly hides `KnightSparkleField` (`z-[18]`) while staying beneath `ScrollTelemetryHud` (`z-40`) and `Header` (`z-50`).
3. Keep `#stats` and `#faq` with non-stacking `<section className="relative ...">` + `z-[5] bg-slate-surface` slab + `z-[25]` content so `KnightSparkleField` (`z-[18]`) resumes seamlessly.
4. Place `<KnightCurtainFooter />` immediately after the upper curtain wrapper (`sticky bottom-0 z-[10]` when `canStick`, `relative static z-[25]` fallback on `< 768px`, short viewports where `footerHeight > vh * 0.92`, or `reducedMotion`).
5. Place `<ScrollTelemetryHud />` as a sibling *after* the curtain wrapper (`fixed z-40`), hiding automatically whenever `#faq`'s `getBoundingClientRect().bottom <= vh * 0.48`.

### Pattern 4: Procedural `ExtrudeGeometry` Knight Shield + Studio PMREM + Lazy Web Audio
**What:** Construct the 3D Knight Shield Core procedurally using `THREE.Shape` + `THREE.ExtrudeGeometry` mirroring `KnightEmblemSvg` (`viewBox="0 0 64 78"` `[VERIFIED: src/components/KnightLogoMark.tsx:16]`), illuminate with a tiny procedural dark studio scene baked into `THREE.PMREMGenerator` (`[VERIFIED: node_modules/@types/three/src/extras/PMREMGenerator.d.ts:54-60]`), update `MeshPhysicalMaterial` (`[VERIFIED: node_modules/@types/three/src/materials/MeshPhysicalMaterial.d.ts:378-387]`) in-place across the 3 skins, disambiguate click vs drag (`totalDragPx <= 6`), and instantiate `AudioContext` lazily inside the user gesture handler (`[CITED: developer.mozilla.org]`).
**When to use:** `KnightShieldCoreCanvas.tsx` (`TRST-03`).

### Pattern 5: WAI-ARIA APG Tabs + Accordions (`#faq`) & Contrast-Safe Blueprint Surface (`#benefits`)
**What:** Implement `#faq` with `role="tablist"`, `role="tab"` (`aria-selected`, `aria-controls`, `tabIndex={active ? 0 : -1}`), `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard switching with focus movement, and `role="tabpanel"` (`aria-labelledby`) containing `<h3><button aria-expanded aria-controls>` triggers (`[CITED: w3.org]`). On `#benefits` (`#f4f4f4`), ensure all readable text and badges use `#0c0e12` (`text-blueprint-ink`), `#334155`, or dark-filled pills (`bg-blueprint-ink text-electric-alt`), never raw `#b0f837`/`#38f9ff` text directly on `#f4f4f4`.

### Anti-Patterns to Avoid
- **Never put `overflow: hidden` or `overflow-x: hidden` on the upper curtain wrapper, `<main>`, or `<footer>` ancestors:** `overflow-x: hidden` implicitly sets `overflow-y: auto` (`[CITED: developer.mozilla.org]`), breaking `#hero`/`#shield`/`#engine` sticky sections, `#ecosystem`'s `animation-timeline: view()`, and `<footer>`'s `position: sticky; bottom: 0`. Rely on `html, body { overflow-x: clip; }` (`[VERIFIED: src/app/globals.css:43]`).
- **Never use `IntersectionObserver(footerRef)` alone to activate `KnightShieldCoreCanvas`:** When `<footer>` is `sticky bottom-0`, it intersects the viewport even at `scrollY = 0` behind the upper curtain, causing wasted GPU render loops.
- **Never instantiate `new AudioContext()` on mount or in `useEffect`:** Modern Chrome/Safari suspend ungestured `AudioContext`s and log autoplay warnings (`[CITED: developer.mozilla.org]`); create/resume lazily inside pointer/keyboard handlers and call `audioCtx.close()` on cleanup.
- **Never call `Math.random()`, `Date.now()`, `new Date()`, or `crypto.randomUUID()` during SSR render:** `next.config.ts` enables `cacheComponents: true,` (`[VERIFIED: next.config.ts:4]`), which rejects uncached dynamic values during prerendering (`[VERIFIED: node_modules/next/dist/docs/01-app/01-getting-started/08-caching.md:331]`).
- **Never render `#b0f837` or `#38f9ff` text directly onto `#f4f4f4` (`bg-blueprint`):** Contrast ratio drops below 1.6:1; pair light `#f4f4f4` with `#0c0e12` (`text-blueprint-ink`) or dark badges (`bg-blueprint-ink text-electric-alt`).
- **Never modify `PRODUCT_STATS` values or `SECTION_ANCHORS.length` (`10`) in `src/config/knight.ts`:** `tests/knight.test.mjs:65-70` strictly enforces `["0", "3", "6+", "100%"]` and length `10`.
- **Never call synchronous `setState` inside `useEffect` or read `ref.current` during render:** Triggers React 19 `eslint-config-next` (`react-hooks/set-state-in-effect` / `react-hooks/refs`).

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Post-paint WebGL deferral | Custom `setTimeout` + `useState` inside `useEffect` | `export function usePostPaintBoot` (`[VERIFIED: src/lib/use-post-paint-boot.ts:39-50]`) | Hydration-safe `useSyncExternalStore` compliant with React 19 `set-state-in-effect` rule |
| Motion preference hook | Manual `matchMedia` `useEffect` state | `export function useReducedMotion` (`[VERIFIED: src/lib/use-reduced-motion.ts:19-25]`) | Single hydration-safe subscription across all Phase 2–4 components |
| Platform links, dashboard URL, stats | Hardcoded URLs or duplicated stat arrays | `INSTALLERS`, `PARENT_DASHBOARD_URL`, `PRODUCT_STATS` (`[VERIFIED: src/config/knight.ts:2,28,128]`) | Preserves single source of truth & `tests/knight.test.mjs` invariants |
| Footer conversion CTA | Custom `<button>` with duplicate hover sweep | `export function CtaTearButton` (`[VERIFIED: src/components/CtaTearButton.tsx:35]`) | Reuses `.cta-tear` orbiting neon border, character flip, and ASCII dissolve |
| External HDRI texture files for 3D reflections | Remote `.hdr` fetch or heavy texture assets | `THREE.PMREMGenerator` + procedural emissive studio scene (`[VERIFIED: node_modules/@types/three/src/extras/PMREMGenerator.d.ts:54-60]`) | Zero network calls, instant metallic reflections, deterministic `.dispose()` |
| Audio files for shield pulse | `.mp3` / `.wav` downloads | Native Web Audio API (`AudioContext` + `OscillatorNode` + `BiquadFilterNode`) | Zero external files, skin-adaptive harmonics, works offline |

**Key insight:** All critical browser primitives (`usePostPaintBoot`, `useReducedMotion`, `CtaTearButton`, `PRODUCT_STATS`, `ScrollTelemetryHud`, and `PMREMGenerator` inside `three@0.187.0`) are already in place—Phase 4 achieves high visual craft with zero new npm dependencies and zero extra network media fetches.

## Common Pitfalls

### Pitfall 1: Sticky-Bottom Footer Height Trap on `390×844` Mobile & Short Viewports
**What goes wrong:** If a `sticky bottom-0` footer grows taller than the viewport (`footerHeight > 100svh`, common on `390×844` mobile when stacked vertically), the top section of the footer (the 3D Knight Shield Core and skin switcher!) sticks above the top viewport edge and can never be scrolled into view.
**Why it happens:** `sticky bottom-0` aligns the *bottom* edge of the box to the viewport bottom while uncovered; any excess height overflows upward behind the header.
**How to avoid:** Measure `footerRef` height via `ResizeObserver` against `window.innerHeight` and `window.innerWidth` using `shouldEnableCurtainSticky(footerHeight, vh, vw, reducedMotion)` (`sticky` ONLY when `!reducedMotion && vw >= 768 && footerHeight > 0 && footerHeight <= vh * 0.92`, otherwise `static relative z-[25]`). Also add `onFocusCapture` on `<footer>` to scroll to the document bottom if a sticky footer link receives Tab focus while covered by the upper curtain.
**Warning signs:** Top half of `KnightShieldCoreCanvas` or skin buttons cut off when scrolled to bottom on `1280×680` or `390×844`.

### Pitfall 2: `IntersectionObserver` Firing Continuously on Sticky-Bottom `<footer>`
**What goes wrong:** Observing `footerRef` to start/stop `KnightShieldCoreCanvas` causes the WebGL loop to run 100% of the time—even at Hero (`scrollY = 0`)—because `sticky bottom-0` keeps `footer` inside the viewport bounds behind the `z-[25]` curtain.
**Why it happens:** `IntersectionObserver` evaluates layout box geometry, ignoring `z-index` occlusion by sibling elements.
**How to avoid:** Observe `#knight-curtain-seam` (at the bottom of the upper `z-[25]` curtain) and run the RAF loop ONLY when `seamRect.top <= vh + 260` (or `footerRect.top <= vh + 260` when sticky is inactive).
**Warning signs:** GPU utilization stays elevated while reading `#hero` or `#engine`.

### Pitfall 3: `ScrollTelemetryHud` Peeking Over `<footer>` or Sticking on `#faq`
**What goes wrong:** As the user uncovers `<footer>`, `#faq` remains partially at the top of the viewport, keeping `"10 FAQ"` visible right over the giant edge-to-edge `KNIGHT` wordmark.
**Why it happens:** `ScrollTelemetryHud`'s `resolveFallbackStageFromDom()` (`[VERIFIED: src/components/ScrollTelemetryHud.tsx:73-95]`) picks whichever section intersects `[0.18*vh, 0.82*vh]` without checking whether the upper curtain has lifted past mid-screen.
**How to avoid:** Extend `ScrollTelemetryHud.tsx` with `"benefits" | "stats" | "faq"` (`"08 BENEFITS"`, `"09 STATS"`, `"10 FAQ"`) AND return `null` inside `resolveFallbackStageFromDom()` (plus dispatch `{ stage: null }` from `#faq`'s `ScrollTrigger` `onLeave` / `onUpdate`) whenever `#faq`'s `getBoundingClientRect().bottom <= vh * 0.48` (or `#knight-curtain-seam`'s `rect.bottom <= vh * 0.52`).
**Warning signs:** Floating bottom pill overlaps the `KNIGHT` footer wordmark.

### Pitfall 4: React 19 StrictMode & WebGL Context Exhaustion (`WEBGL_lose_context`)
**What goes wrong:** Calling `gl.getExtension('WEBGL_lose_context')?.loseContext()` during React 19 `useEffect` StrictMode cleanup can leave a reused `<canvas>` element marked lost during immediate remount on some GPU drivers, while failing to call `.dispose()` leaks GPU buffers/programs across route transitions (`/ -> /download -> /`).
**Why it happens:** React 19 StrictMode mounts -> unmounts -> remounts effects synchronously on the same `<canvas>` DOM node in development.
**How to avoid:** Recursively dispose every `BufferGeometry`, `Material`, `ShaderMaterial`, `PMREMGenerator`, `WebGLRenderTarget`, and `renderer.dispose()` in cleanup (matching `KnightUniverseCanvas.tsx:1189-1209`), attach `webglcontextlost` (`e.preventDefault()`) + `webglcontextrestored` listeners on `canvas` (`[CITED: developer.mozilla.org]`), and keep an inline SVG fallback underneath `PlasmaDividerCanvas` (and fallback shield emblem in `KnightShieldCoreCanvas`) if context creation fails or is lost.
**Warning signs:** Console shows `THREE.WebGLRenderer: Context Lost` or blank white/black box on route return.

### Pitfall 5: `PlasmaDividerCanvas` Tonal Seam Between WebGL and CSS `#111111` / `#f4f4f4`
**What goes wrong:** Using linear RGB floats or `#include <colorspace_fragment>` inconsistently in `PlasmaDividerCanvas` causes a visible horizontal rectangle edge where `#dashboard` (`#111111`) or `#benefits` (`#f4f4f4`) meets the canvas.
**Why it happens:** Three.js `ShaderMaterial` writes raw values directly to the framebuffer unless `#include <colorspace_fragment>` is explicitly included.
**How to avoid:** Match `KnightUniverseCanvas.tsx:353` (`vec3(0.06667)` = `17/255` `#111111`) and use `vec3(0.95686)` (`244/255` `#f4f4f4`) directly without `#include <colorspace_fragment>`.
**Warning signs:** Subtle lighter/darker band at the top or bottom border of the plasma wave container.

### Pitfall 6: `pointerup` After Drag Accidentally Triggering Click Impulse + Audio
**What goes wrong:** Orbiting the 3D Knight Shield Core and releasing the pointer fires `click` in the browser, triggering a loud Web Audio pulse + recoil shockwave at the end of every drag.
**Why it happens:** Native DOM `click` fires after `pointerdown -> pointermove -> pointerup` as long as both events occur over the same element.
**How to avoid:** Handle both orbit and click inside `pointerdown`/`pointermove`/`pointerup` (using `setPointerCapture`), accumulate `totalDragPx += Math.hypot(dx, dy)`, and only trigger recoil + Web Audio pulse if `classifyPointerGesture(totalDragPx, elapsedMs) === "click"` (`totalDragPx <= 6 && elapsedMs <= 400`).
**Warning signs:** Sound plays every time the user finishes rotating the shield.

## Code Examples

Verified patterns directly anchored to installed APIs and existing codebase files:

### Verified In-Repo Discrete Values & Contracts
- CSS palette & font tokens (`[VERIFIED: src/app/globals.css:4-16,33-36,43]`):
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
  --font-pixel: var(--font-silkscreen), ui-monospace, monospace;
  overflow-x: clip;
  ```
- Authoritative stats (`[VERIFIED: src/config/knight.ts:128-153]`) & anchor IDs (`[VERIFIED: src/config/knight.ts:259-280]`):
  ```ts
  // PRODUCT_STATS values verified by tests/knight.test.mjs:65-68:
  // ["0", "3", "6+", "100%"]
  // SECTION_ANCHORS Phase 4 IDs:
  // id: "benefits" (code: "08 / SPECIFICATIONS")
  // id: "stats"    (code: "09 / VERIFIED SPECS")
  // id: "faq"      (code: "10 / FAQ")
  ```
- Existing HUD stage union (`[VERIFIED: src/components/ScrollTelemetryHud.tsx:6-36]`):
  ```ts
  // Currently: "shield" | "engine" | "control" | "ecosystem" | "modes" | "timeline" | "dashboard" | null
  // Phase 4 extends with:
  // | "benefits" | "stats" | "faq"
  // STAGE_LABELS adds: benefits: "08 BENEFITS", stats: "09 STATS", faq: "10 FAQ"
  ```
- Shield silhouette geometry (`[VERIFIED: src/components/KnightLogoMark.tsx:16-56]`):
  `viewBox="0 0 64 78"`, outer kiteshield path `M32 3L60 13.5V34.5C60 54.5 47.8 68.5 32 75C16.2 68.5 4 54.5 4 34.5V13.5L32 3Z`, helm crown `M32 21L46 27.5V44.5L32 54.5L18 44.5V27.5L32 21Z`, visor `M21 31.5L32 36L43 31.5V36L32 40.5L21 36V31.5Z`.

### Pattern A: `PlasmaDividerCanvas` sRGB Seamless Shader & Context Guard
```glsl
// Raw ShaderMaterial output (no #include <colorspace_fragment>) matching CSS tokens verbatim
precision highp float;
varying vec2 vUv;

uniform float uTime;
uniform float uScrollVel;
uniform float uPointerX;
uniform float uPointerProx;

void main() {
  float x = vUv.x;
  float ridge = 0.50
    + sin(x * 7.2 - uTime * 1.15) * 0.055
    + cos(x * 13.4 + uTime * 1.65) * 0.025
    + sin(x * 9.0 - uTime * 2.4) * 0.032 * uScrollVel;
  float dx = (x - uPointerX) * 5.2;
  ridge += exp(-(dx * dx)) * 0.055 * uPointerProx;

  float d = vUv.y - ridge;
  float crest = smoothstep(-0.012, 0.012, d);

  vec3 slate = vec3(0.06667, 0.06667, 0.06667);     // #111111 top (#dashboard)
  vec3 blueprint = vec3(0.95686, 0.95686, 0.95686); // #f4f4f4 bottom (#benefits)
  vec3 cyan = vec3(0.21961, 0.97647, 1.0);          // #38f9ff electric-alt
  vec3 lime = vec3(0.69020, 0.97255, 0.21569);      // #b0f837 electric

  float band = exp(-abs(d) * 34.0);
  float core = exp(-abs(d) * 140.0);
  vec3 base = mix(blueprint, slate, crest);
  vec3 col = base + cyan * (band * 0.72) + mix(cyan, lime, 0.35) * (core * 0.95);
  gl_FragColor = vec4(col, 1.0);
}
```

### Pattern B: Procedural 3D Knight Shield Core + Studio PMREM + Lazy Web Audio
```ts
// Verified against three@0.187.0 declarations:
// ExtrudeGeometry (node_modules/@types/three/src/geometries/ExtrudeGeometry.d.ts:108-115)
// PMREMGenerator (node_modules/@types/three/src/extras/PMREMGenerator.d.ts:37-60)
// MeshPhysicalMaterial (node_modules/@types/three/src/materials/MeshPhysicalMaterial.d.ts:378-387)
// Raycaster (node_modules/@types/three/src/core/Raycaster.d.ts:93-101)

const pmremGenerator = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene();
// Add 3 emissive studio light bars (white, #38f9ff, #b0f837) -> bake -> dispose temp envScene
const envRT = pmremGenerator.fromScene(envScene, 0.04);
scene.environment = envRT.texture;
pmremGenerator.dispose();

const shieldShape = new THREE.Shape();
// Transform 64x78 KnightEmblemSvg space -> centered world space
shieldShape.moveTo(0, 1.55);
shieldShape.lineTo(1.24, 1.08);
shieldShape.lineTo(1.24, 0.14);
shieldShape.bezierCurveTo(1.24, -0.74, 0.70, -1.36, 0, -1.65);
shieldShape.bezierCurveTo(-0.70, -1.36, -1.24, -0.74, -1.24, 0.14);
shieldShape.lineTo(-1.24, 1.08);
shieldShape.closePath();

const shieldGeo = new THREE.ExtrudeGeometry(shieldShape, {
  depth: 0.22,
  bevelEnabled: true,
  bevelThickness: 0.08,
  bevelSize: 0.07,
  bevelSegments: 3,
  curveSegments: 16,
});
shieldGeo.translate(0, 0, -0.11);

// Lazy Web Audio chord inside user gesture only:
function playShieldPulseAudio(audioCtxRef: { current: AudioContext | null }, baseHz: number) {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  if (!audioCtxRef.current) {
    audioCtxRef.current = new AudioCtx();
  }
  const ctx = audioCtxRef.current;
  if (ctx.state === "suspended") {
    void ctx.resume();
  }
  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.001, now);
  master.gain.exponentialRampToValueAtTime(0.16, now + 0.018);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
  master.connect(ctx.destination);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.setValueAtTime(4.2, now);
  filter.frequency.setValueAtTime(420, now);
  filter.frequency.exponentialRampToValueAtTime(1680, now + 0.09);
  filter.frequency.exponentialRampToValueAtTime(520, now + 0.42);
  filter.connect(master);

  const subOsc = ctx.createOscillator();
  subOsc.type = "triangle";
  subOsc.frequency.setValueAtTime(baseHz * 0.5, now);
  subOsc.frequency.exponentialRampToValueAtTime(baseHz * 0.26, now + 0.25);
  subOsc.connect(master);
  subOsc.start(now);
  subOsc.stop(now + 0.44);

  for (const ratio of [1, 1.5]) {
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(baseHz * ratio, now);
    osc.connect(filter);
    osc.start(now);
    osc.stop(now + 0.44);
  }
}
```

### Pattern C: WAI-ARIA `#faq` Tablist Keyboard Handling
```tsx
// Source: W3C WAI-ARIA Authoring Practices Guide Tabs & Accordion Pattern [CITED: w3.org]
const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
  const nextIdx = resolveNextTabIndex(idx, event.key, FAQ_TABS.length);
  if (nextIdx === null) return;
  event.preventDefault();
  const nextTab = FAQ_TABS[nextIdx];
  setActiveTab(nextTab.id);
  tabButtonRefs.current[nextIdx]?.focus();
};
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `overflow-x: hidden` on `html, body` to curb 3D overflow | `overflow-x: clip` (`[VERIFIED: src/app/globals.css:43]`) | CSS Overflow Level 3 (widely supported) | Prevents horizontal scrollbars without breaking `position: sticky` on upper sections or sticky curtain `<footer>` |
| Static `AudioContext` created on page mount | Lazy `AudioContext` instantiation + `resume()` inside user click handler | Chrome 66+ / Safari autoplay policies | Eliminates blocked-audio console warnings and works reliably across iOS Safari and desktop Chromium |
| Always-on WebGL render loops per canvas | `usePostPaintBoot` + `IntersectionObserver` pause (curtain-seam gated for sticky footer) | Core Web Vitals (INP/TBT) optimization | Zero FCP shader compile stall and at most 1–2 active render loops during scroll |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Exact Chromium WebGL simultaneous context ceiling (~8–16 contexts across desktop/mobile hardware) and WebKit strictness around `WEBGL_lose_context` during StrictMode double-mount | Deep Dive / Pitfall 4 | Exceeding platform GPU ceiling would drop oldest canvas to SVG fallback; our 3-context ceiling (`Hero` + `PlasmaDivider` + `ShieldCore`) + SVG fallback mitigates completely |
| A2 | Target desktop height `72svh–88svh` allows full `KnightCurtainFooter` fit under `0.92 * vh` at `1440×900` | Pattern 3 / Pitfall 1 | If mobile or ultra-short laptop viewport exceeds `0.92 * vh`, `ResizeObserver` + `shouldEnableCurtainSticky` automatically degrades cleanly to `static` document flow |

## Open Questions

1. **Optimal `PlasmaDividerCanvas` vertical height (`h-28 sm:h-36`) vs crest amplitude:**
   - What we know: Crest wave + glow aura needs ~`112px–144px` vertical band so pointer attraction (`±6–8%` height) never clips against top or bottom canvas edges.
   - Recommendation: Use `h-28 sm:h-36` (`112px` mobile / `144px` desktop) with `ridge = 0.50` centered and smooth edge clamping inside `clamp(ridge, 0.22, 0.78)`.

2. **Initial Mute/Sound state for `KnightShieldCoreCanvas`:**
   - What we know: `AudioContext` only initializes when clicked (`user gesture`), so starting with `soundEnabled = true` produces zero audio on scroll/load and plays immediately on the user's first shield click, while the visible `Sound ON` / `Muted` pill lets the user mute at any time.
   - Recommendation: Default `soundEnabled = true` with clear `aria-pressed={soundEnabled}` toggle next to the 3 armor skin swatches.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | `node --test` Nyquist suites, Next CLI | ✓ | `v24.13.0` (`[VERIFIED: node --version]`) | — |
| TypeScript (`tsc`) | Static typecheck (`npx tsc --noEmit`) | ✓ | `^5` (`[VERIFIED: package.json:32]`) | — |
| `three` & `@types/three` | WebGL canvases | ✓ | `0.187.0` (`[VERIFIED: node_modules/three/package.json:3]`) | Static inline SVG fallbacks built into components |
| `gsap` / `lenis` | ScrollTrigger counters & HUD sync | ✓ | `3.15.1` / `1.3.29` (`[VERIFIED: package.json:15-16]`) | `useReducedMotion()` static immediate states |

*(No missing dependencies.)*

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Node.js built-in test runner (`node:test` + `node:assert/strict`) on Node `v24.13.0` (`[VERIFIED: node --version]`) |
| Type Execution | Native strip-types `.ts` imports from `.mjs` suites (zero `enum`, zero `@/` aliases, zero external runtime imports in `src/lib/phase4-trust.ts`, matching `src/lib/phase3-showcase.ts`) |
| Config file | `tsconfig.json` (`strict: true`, `noEmit: true`), `eslint.config.mjs` (`nextVitals`, `nextTs`) |
| Quick run command | `node --test tests/phase4-trust.test.mjs tests/knight.test.mjs` |
| Full suite command | `node --test tests/*.test.mjs; npx next typegen; npx tsc --noEmit; npm run lint` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| `TRST-01` | `BENEFIT_SPECS` (6 cards `KB-SPEC-01`..`06`), valid 25-cell `(0\|1)` 5×5 LED matrices (`validateLedMatrix`), bounded diagonal `getLedPulseDelayMs`, opaque `#f4f4f4` `z-[23]` + `PlasmaDividerCanvas` SVG fallback | unit + static hygiene | `node --test tests/phase4-trust.test.mjs` | ❌ Wave 0 (`src/lib/phase4-trust.ts`, `tests/phase4-trust.test.mjs`) |
| `TRST-02` | `PRODUCT_STATS` preservation (`["0","3","6+","100%"]`), `parseStatDisplayToken` / `formatAnimatedStat` clamping & round-trip, `FAQ_TABS` (`parents`, `technical`) + >= 5 items per tab, `resolveNextTabIndex` keyboard wrapping, `ScrollTelemetryHud` 10-stage coverage | unit + config invariant | `node --test tests/phase4-trust.test.mjs tests/knight.test.mjs` | ❌ Wave 0 |
| `TRST-03` | 3 `SHIELD_ARMOR_SKINS` (`obsidian-chrome`, `electric-plasma`, `stealth-carbon`), `classifyPointerGesture` (`<= 6px` click vs drag), `clampShieldRotation`, `computeShieldPulseEnvelope`, `shouldEnableCurtainSticky` viewport/motion guard | unit + build gate | `node --test tests/phase4-trust.test.mjs; npx tsc --noEmit; npm run lint` | ❌ Wave 0 |

### Sampling Rate
- **Per task commit:** `node --test tests/phase4-trust.test.mjs tests/knight.test.mjs` + `npx tsc --noEmit; npm run lint`
- **Per wave merge:** `node --test tests/*.test.mjs; npx next typegen; npx tsc --noEmit; npm run lint`
- **Phase gate:** Full suite green + `npm run build` (`BypassSandbox: true` on Windows for `next/font/google`) before Phase 5 Playwright QA

### Wave 0 Gaps
- [ ] `src/lib/phase4-trust.ts` — pure strip-types datasets & helpers for `TRST-01`, `TRST-02`, `TRST-03`
- [ ] `tests/phase4-trust.test.mjs` — Node `v24` native test suite verifying all Phase 4 pure invariants

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | Marketing/showcase site only (`knight-dashboard.vercel.app` linked externally) |
| V3 Session Management | no | No sessions or cookies created in `Knight-Web` |
| V4 Access Control | no | Public client-side interactive showcase |
| V5 Input Validation | yes | Static typed `phase4-trust.ts` datasets (zero `dangerouslySetInnerHTML`, zero dynamic user HTML interpolation); external `PARENT_DASHBOARD_URL` links use `rel="noopener noreferrer"` |
| V6 Cryptography | no | No crypto operations; zero `Math.random()` in SSR (`cacheComponents: true`) |

### Known Threat Patterns for React 19 / Next 16 / WebGL Stack

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Tabnabbing via external dashboard link (`PARENT_DASHBOARD_URL`) | Elevation of Privilege | `target="_blank" rel="noopener noreferrer"` on every external `<a>` in `KnightCurtainFooter` |
| GPU exhaustion / WebGL context starvation | Denial of Service | Post-paint boot, curtain-seam `IntersectionObserver` RAF pause, `webglcontextlost` graceful SVG fallback, deterministic `.dispose()` |
| Autoplay-blocked `AudioContext` leak | Availability | Lazy instantiation inside user gesture, `ctx.resume()`, bounded `0.45s` oscillator stop, `ctx.close()` on unmount |

## Sources

### Primary (HIGH confidence)
- In-repo files inspected via `read_file`: `package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/config/knight.ts`, `src/components/KnightUniverseCanvas.tsx`, `src/components/KnightSparkleField.tsx`, `src/components/KnightLogoMark.tsx`, `src/components/ScrollTelemetryHud.tsx`, `src/components/Header.tsx`, `src/components/CtaTearButton.tsx`, `src/components/SmoothScroll.tsx`, `src/lib/use-post-paint-boot.ts`, `src/lib/use-reduced-motion.ts`, `src/lib/scroll-math.ts`, `tests/knight.test.mjs`, `tests/phase3-showcase.test.mjs`
- Installed dependency declarations & Next.js local docs inspected via `read_file`: `node_modules/three/package.json`, `node_modules/@types/three/package.json`, `node_modules/@types/three/src/geometries/ExtrudeGeometry.d.ts`, `node_modules/@types/three/src/extras/PMREMGenerator.d.ts`, `node_modules/@types/three/src/materials/MeshPhysicalMaterial.d.ts`, `node_modules/@types/three/src/core/Raycaster.d.ts`, `node_modules/@react-three/fiber/package.json`, `node_modules/next/package.json`, `node_modules/react/package.json`, `node_modules/next/dist/docs/01-app/01-getting-started/08-caching.md`

### Secondary (MEDIUM confidence)
- `[CITED: w3.org]` W3C WAI-ARIA Authoring Practices Guide — Tabs Pattern (`tablist`, `tab`, `tabpanel`, `ArrowLeft`/`ArrowRight`/`Home`/`End`) & Accordion Pattern (`aria-expanded`, `aria-controls`, heading wrapper)
- `[CITED: developer.mozilla.org]` MDN Web Docs — WebGL Context Loss handling (`webglcontextlost`, `event.preventDefault()`, active context limits), Web Audio API Autoplay Policy (`AudioContext.resume()` on user gesture), CSS `overflow-x: clip` vs `overflow-x: hidden` with `position: sticky`
- `[CITED: threejs.org]` Three.js disposal documentation — explicit `BufferGeometry`, `Material`, `Texture`, and `WebGLRenderer.dispose()` lifecycle

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — zero new packages; exact versions verified in `package.json` & `node_modules/*/package.json`
- Architecture: HIGH — stacking contexts (`z-[5]`, `z-[10]`, `z-[18]`, `z-[23]`, `z-[25]`, `z-40`, `z-50`), curtain seam RAF gating, sRGB shader parity, and strip-types contracts verified directly against live code
- Pitfalls: HIGH — sticky-bottom `IntersectionObserver` trap, `scrollIntoView`/focus uncover, `overflow-x: clip` preservation, and `cacheComponents: true` constraints all verified

**Research date:** 2026-11-29
**Valid until:** 2026-12-29 (stable stack pinned in `package.json`)
