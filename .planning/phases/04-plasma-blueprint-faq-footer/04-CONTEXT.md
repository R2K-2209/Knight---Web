# Phase 4 Context: WebGL Plasma Rim, Wireframe Spec Grid, FAQ & 3D Knight Shield Footer

## Decisions

### 1. Palette Bridge, Layout Continuity & Telemetry Extension
- **Dual-Contrast Transition (`#111111` Slate -> `#38f9ff` / `#b0f837` Plasma -> `#f4f4f4` Blueprint -> `#111111` Slate -> `<footer>`):**
  - Honors evolved `src/app/globals.css` tokens (`--color-obsidian: #08090b`, `--color-slate-surface: #111111`, `--color-card: #1a1a1a`, `--color-blueprint: #f4f4f4`, `--color-blueprint-ink: #0c0e12`, `--color-electric: #b0f837`, `--color-electric-alt: #38f9ff`, `--color-safe: #22c55e`, `--color-alert: #ff4228`).
  - Downstream sections (`#stats`, `#faq`) preserve the `<section className="relative ...">` non-stacking pattern (`z-[5] bg-slate-surface` slab + `z-[25]` content) so fixed `KnightSparkleField` (`z-[18]`) gleams continuously behind them.
  - `#benefits` (`08 / SPECIFICATIONS`) transitions cleanly via the Three.js WebGL Electric-Blue Plasma Wave (`#38f9ff` core with `#b0f837` highlights) from dark `#111111` into architectural `#f4f4f4` Blueprint (`bg-blueprint text-blueprint-ink`, opaque `z-[23]` drafting surface + subtle dashed CAD grid), then steps back cleanly into `#111111` for `#stats` (`09 / VERIFIED SPECS`).
- **Telemetry & Motion Discipline:**
  - Extend `ScrollTelemetryHud` (`src/components/ScrollTelemetryHud.tsx`) from 7 stages to all 10 `SECTION_ANCHORS` stages (`"benefits"` -> `"08 BENEFITS"`, `"stats"` -> `"09 STATS"`, `"faq"` -> `"10 FAQ"`), hiding cleanly when the sticky `<footer>` dominates the viewport.
  - Every new Three.js canvas (`PlasmaDividerCanvas`, `KnightShieldCoreCanvas`) uses direct `three` (`@types/three`) gated behind `usePostPaintBoot()`, `useReducedMotion()`, `ResizeObserver`, `webglcontextlost`, and full `.dispose()` cleanup — matching `KnightUniverseCanvas.tsx` with zero new npm dependencies.

### 2. Three.js Electric-Blue Plasma Rim Wave & Dashed Wireframe `#benefits` (`TRST-01`)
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

### 3. Giant Pixel-Font `#stats` Counters & Tabbed `#faq` Accordions (`TRST-02`)
- **`#stats` (`09 / VERIFIED SPECS`) Pixel Counter Band:**
  - Reads authoritative `PRODUCT_STATS` from `src/config/knight.ts` (`0`, `3`, `6+`, `100%`) so copy stays single-sourced and `tests/knight.test.mjs` invariants remain untouched.
  - Displays oversized `--font-silkscreen` (`font-pixel`) numerals anchored with smooth GSAP `ScrollTrigger` count-up (`0`, `0 -> 3`, `0 -> 6+`, `0 -> 100%`) powered by pure formatting/interpolation math in `src/lib/phase4-trust.ts` (static final values under `prefers-reduced-motion: reduce`).
- **`#faq` (`10 / FAQ`) Tabbed Parent & Technical Accordions:**
  - Accessible `tablist` (`PARENTS` | `TECHNICAL`) with `role="tab"`, `aria-selected`, keyboard `ArrowLeft`/`ArrowRight` navigation, and crisp active indicator.
  - Collapsible accordion items (`button` trigger with `aria-expanded`, `aria-controls`, rotating `Plus`/`ChevronDown` icon) covering real Knight Browser workflows:
    - **PARENTS:** Zero-extension setup, how Kids Ask Permission works, VPN/proxy blocking, Parent PIN lock & daily per-app time limits, supported platforms (Windows/iOS/Android), pricing (Free Download).
    - **TECHNICAL:** Architecture (built-in Chromium/engine filtering vs uninstallable extensions), local visual blur speed/privacy (on-device, no browsing history sold), network SafeSearch enforcement, anti-bypass hardening, Parent Dashboard telemetry sync (`knight-dashboard.vercel.app`), system requirements.

### 4. Sticky Curtain-Reveal `<footer>` & Three.js 3D Armored Knight Shield Core (`TRST-03`)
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

## Agent's Discretion
- Exact pure module/component file names (`src/lib/phase4-trust.ts`, `tests/phase4-trust.test.mjs`, `src/components/PlasmaDividerCanvas.tsx`, `src/components/BenefitsBlueprintGrid.tsx`, `src/components/PixelStatsBand.tsx`, `src/components/FaqAccordionSection.tsx`, `src/components/KnightShieldCoreCanvas.tsx`, `src/components/KnightCurtainFooter.tsx`).
- Exact procedural Web Audio synthesis envelope (`OscillatorNode` + `GainNode` filter sweep) and Three.js vertex/fragment shader tuning for `PlasmaDividerCanvas` and `KnightShieldCoreCanvas`.
- Exact responsive layout proportions tested at `1440×900` desktop and `390×844` mobile without horizontal overflow.

## Deferred Ideas
- Phase 5 live Playwright/Chromium visual QA pass across `1440×900` & `390×844` viewports, reduced-motion sweep, and production domain (`knightbrowser.app`) SEO/metadata hardening (`PERF-01`).
