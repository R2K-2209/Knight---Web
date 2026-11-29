# Phase 2 Context: 3D Hero Cloud, Scroll Lock-In & 3D Exploded Browser Engine

## Goal
Bring Medal.tv-level kinetic 3D scroll continuity and real clickable UI showcases to **Knight Browser** across `#hero` -> `#shield` -> `#engine`, grounded 100% in Knight's real verified features (`SafeSearch ON`, live on-page image/text blurring, zero ads/trackers without add-ons, instant site blocking, VPN/Proxy & URL Shortener anti-bypass, and Parent Dashboard sync).

## Locked Design & Technical Decisions
1. **Color & Visual Grammar:**
   - Obsidian (`#08090b`), Slate (`#111111`), Card (`#16181f`), **Electric Cyan-Blue (`#38f9ff` / `#00d9ff` / `#00e5ff`)**, Safe Green (`#22c55e`), Threat Red (`#ff4228`).
   - All motion honors `prefers-reduced-motion: reduce` (renders legible, interactive fallback states immediately with zero continuous auto-motion).
   - No static fake screenshots inside the 3D showcases — every panel in `#shield` and `#engine` is built from live HTML, CSS 3D, Canvas 2D, and Three.js procedural textures.
2. **Lenis + GSAP ScrollTrigger + Post-Paint Boot (`02-01`):**
   - Wire `lenis.on("scroll", ScrollTrigger.update)` and `gsap.ticker` inside `SmoothScroll.tsx` (removing duplicate raw RAF loop).
   - Provide a shared post-paint boot helper (`usePostPaintBoot`) waiting for initial hydration + `requestIdleCallback` (with short timeout fallback) so Three.js WebGL scenes never block First Contentful Paint.
   - Build a unified `ScrollTelemetryHud` pinned bottom bar visible during `#shield` and `#engine` showing animated electric-blue chevrons (`>>>>>> >>`), active phase step (`01 SHIELD` / `02 ENGINE`), and bit-by-bit animated binary readout (`01001011 01001110` — ASCII `KN`).
3. **`#hero` Interactive 3D Spherical Cloud & Pixel-Wipe Headline (`02-01` & `02-02`):**
   - Render a fullscreen Three.js WebGL `<canvas>` inside `#hero-stage` displaying a 3D spherical lattice of 18–24 stylized website & threat cards generated via crisp procedural `THREE.CanvasTexture` cards (e.g., *Khan Academy*, *Scratch*, *YouTube Safe*, *indian.1xbet.com [BLOCKED]*, *casino-ads [BLURRED]*, *proxy-bypass [GUARDED]*, *Roblox 45m*, *Wikipedia*).
   - Support pointer parallax, click-and-drag 3D cloud rotation (`grab`/`grabbing` cursor), and click-and-hold forward camera dive (`tDive` lerp).
   - Enhance `HeroTracerShell` headline (`BROWSE WITHOUT FEAR`) with a 24-block pixelated wipe & electric-blue chromatic edge shimmer on mount (accessible text preserved in DOM for screen readers & SEO).
4. **`#shield` Continuous Scroll Lock-In (`02-02`):**
   - A `130svh` sticky-pinned section right below `#hero` that tracks scroll progress (`0 -> 1`).
   - Left column: PCB trace SVG lines (`#38f9ff`), 3-step stage indicator (`01 SHIELD` active | `02 ENGINE` | `03 CONTROL`), bold `LIVE BLUR & SHIELD` headline, and concise copy explaining automatic unwanted image & text blurring (`CONTENT BLURRED`).
   - Right column: Locks onto the threat card (`indian.1xbet.com` / `Search: casino`) transitioning out of `#hero`, animates it into a tilted 3D HUD frame with glowing corner brackets, visibly sweeps a real CSS `blur(...)` filter across simulated inappropriate thumbnails/text, and stamps an animated **`CONTENT BLURRED // SHIELD ACTIVE`** badge (`SafeSearch ON`).
5. **`#engine` 3D `matrix3d` Exploded 4-Layer Browser Stack — Clickable! (`02-03`):**
   - A `145svh` sticky-pinned section where scrolling unfolds a unified Knight Browser window into **4 separated 3D perspective planes** along Z (`--turn`, `--spread` driven by ScrollTrigger progress, collapsing/unfolding smoothly on scroll):
     - **Layer 01 (`CORE // ZERO ADD-ONS`):** Interactive browser chrome bar (`SafeSearch ON`, `0 Trackers`, `0 Ads` live counter).
     - **Layer 02 (`BLUR // IMAGE & TEXT`):** Clickable live web snippet card with working **`Toggle Live Blur`** & **`Test Threat`** controls that blur/unblur sensitive images and keywords (`CONTENT HIDDEN`) on click.
     - **Layer 03 (`GUARD // ANTI-BYPASS`):** Live **Canvas 2D 3-channel oscilloscope waveform** (`URL & DNS Filter`, `DOM Blur Scanner`, `VPN & Proxy Guard`) plus clickable category toggles (`Gambling`, `VPN/Proxy`, `URL Shorteners`) that visibly modulate the waveform amplitude and badge state.
     - **Layer 04 (`SYNC // PARENT LINK`):** Paired child badge (`Connected · knight-dashboard.vercel.app`) with clickable `Moderate / Strict` preview pill.
   - **Signature Interactive Twist (like Medal's sticker bomb):** Clicking anywhere on the stage or clicking **"Drop Threat Test"** stamps up to 6 glowing electric-blue/red shield badges (`TRACKER STRIPPED`, `IMAGE BLURRED`, `PROXY BLOCKED`, `AD REMOVED`, `URL CLEANSED`, `SAFE LOCKED`) onto collision-free spots across the exploded plane; clicking `"Clear Stamps"` (or clicking a 7th time) peels them off in reverse staggered order.

## Scope Fence
- Phase 2 delivers `#hero` 3D WebGL cloud + headline wipe, `ScrollTelemetryHud`, `#shield` continuous lock-in, and `#engine` clickable 3D exploded browser stack, keeping `#control` through `#faq` anchors ready for Phases 3 and 4.
- All code uses verified free packages already in `package.json` (`three`, `gsap`, `lenis`, `motion`, `lucide-react`).
