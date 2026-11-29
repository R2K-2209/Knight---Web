# Requirements — Knight Browser Website

## Phase 1: Foundation, OS Download Funnel & Interactive CTAs
- **FOUND-01:** Initialize Next.js (App Router) + TypeScript + Tailwind CSS v4 + animation/3D packages (`lenis`, `gsap`, `motion`, `three`, `@react-three/fiber`, `@react-three/drei`, `lucide-react`) inside `Knight-Web`, optimizing `Logo.png` into `public/images/knight-logo.png` plus crisp SVG shield vector marks.
- **FOUND-02:** Establish `:root` design system tokens (`#08090b` obsidian, `#111111` slate, `#38f9ff` / `#00e5ff` electric cyan-blue, `#ff4228` alert red, geometric display typography + `Inter` + `IBM Plex Mono` + pixel counter font `Silkscreen`), `overflow-x: clip`, `:focus-visible`, and `prefers-reduced-motion` support.
- **FOUND-03:** Centralize all editable brand config, placeholder installer URLs (`Windows`, `iOS`, `Android`), OS detection helper (`detectClientOS`), `Parent Dashboard` URL (`https://knight-dashboard.vercel.app`), and verifiable product stats in `src/config/knight.ts`.
- **FOUND-04:** Build fixed `mix-blend-difference` header with nav links (`Features`, `Safety`, `Platforms`, `Support`), center brand logo with animated glitch/scanline effect, `Ctrl+K` Command Palette search modal, `Parent Dashboard` link, mobile menu drawer, and primary Download CTA.
- **FOUND-05:** Build custom `.cta-tear` button component featuring glowing `#38f9ff` SVG perimeter trace + staggered vertical letter-flip wave on hover, and a 500ms Canvas 2D ASCII/pixel matrix dissolve on click before triggering download + navigating to `/download/thank-you`.
- **FOUND-06:** Build OS-aware Hero tracer shell + `/download`, `/download/ios`, `/download/android`, and `/download/thank-you` (4-step post-download onboarding checklist + tilted preview frame).

## Phase 2: 3D Hero Sphere, Scroll Lock-In & Exploded Browser Engine
- **HERO-01:** Fullscreen Three.js 3D draggable spherical cloud of website/safety cards (`#hero`) with pointer parallax, click-and-hold forward camera dive, CRT grid/vignette, and pixel-wipe headline reveal (`BROWSE WITHOUT FEAR`).
- **HERO-02:** Continuous scroll lock-in (`#shield`) lifting a card out of the 3D Hero cloud into a tilted corner-bracket HUD frame with live blur reveal & `CONTENT BLURRED / BLOCKED BY KNIGHT` stamp (`SafeSearch ON`).
- **SHW-01:** 3D `matrix3d` exploded 4-layer browser stack (`#engine`) with clickable interactive test controls (toggle live image/text blurring, Canvas 2D threat blocker wave, VPN/Proxy anti-bypass guard, parent sync indicator).

## Phase 3: Clickable Block Screen, 180° Flip Wall, Security Modes & Timeline Scrub
- **SHW-02:** Interactive `Website Blocked — Knight` showcase (`#control`) with working `Back to safety` & `Ask parent for permission` buttons + particle burst, transitioning via CSS `view-timeline` `rotateY(180deg)` flip into 4 counter-moving ecosystem rows (`#ecosystem`).
- **SHW-03:** Expandable interactive Security Level showcase cards (`#modes`: `MODERATE`, `STRICT`, `WALLED GARDEN`) + working category filter toggles.
- **SHW-04:** GSAP pinned horizontal Activity Timeline scrub (`#timeline`) + carrier morph into a tilted 3D clickable Parent Dashboard preview (`#dashboard`) with working filter tabs & time-limit pills.

## Phase 4: WebGL Plasma Rim, Wireframe Spec Grid, FAQ & 3D Knight Shield Footer
- **TRST-01:** Three.js electric-blue (`#38f9ff`) WebGL plasma divider wave transitioning into a dashed wireframe blueprint grid (`#benefits`) with 5×5 LED dot-matrix icons.
- **TRST-02:** Giant pixel-font `#stats` counters (`0` Trackers, `3` Security Modes, `6+` Filter Engines, `100%` Built-In) + tabbed `PARENTS` / `TECHNICAL` `#faq` accordions.
- **TRST-03:** Sticky curtain-reveal `<footer>` revealing giant edge-to-edge `KNIGHT` wordmark + orbitable, clickable Three.js **3D Armored Knight Shield Core** with click pulse, Web Audio sound, and 3 swappable armor skins.

## Phase 5: Performance, Accessibility & Verification
- **PERF-01:** Post-paint lazy boot for heavy Three.js canvases and progressive ScrollTrigger mounting, clean `prefers-reduced-motion` fallbacks, responsive verification across desktop (`1440×900`) and mobile (`390×844`) viewports, and zero build/type errors (`npm run build`).
