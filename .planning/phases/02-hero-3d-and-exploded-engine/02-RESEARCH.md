# Phase 2 Research: Three.js WebGL Sphere, GSAP ScrollTrigger & 3D Exploded Browser

## Verified Runtime Capabilities (Already Installed in `package.json`)
- `three@0.187.0` + `@types/three@0.187.0` (MIT)
- `@react-three/fiber@9.8.2` + `@react-three/drei@10.7.9` (MIT)
- `gsap@3.15.1` (Standard No-Charge license — includes `ScrollTrigger` natively inside `gsap/ScrollTrigger`)
- `lenis@1.3.29` (MIT)
- `motion@14.14.0` (MIT)
- `lucide-react@1.83.0` (ISC)

## Architectural Findings & Pitfall Prevention

### 1. Lenis + GSAP `ScrollTrigger` Synchronization
- In Phase 1, `SmoothScroll.tsx` used a standalone `requestAnimationFrame` loop. When introducing `gsap/ScrollTrigger` pinned sections (`#shield`, `#engine`), running independent RAF loops can cause 1-frame jitter on sticky/scrubbed transforms.
- **Standard pattern:** Register `gsap.registerPlugin(ScrollTrigger)` inside a single client initializer in `SmoothScroll.tsx`, bind `lenis.on("scroll", ScrollTrigger.update)`, drive `lenis.raf(time * 1000)` inside `gsap.ticker.add(...)`, set `gsap.ticker.lagSmoothing(0)`, and expose an optional context/event or `ScrollTrigger.refresh()` on unmount/cleanup.

### 2. Three.js Procedural `CanvasTexture` Cloud vs React Three Fiber Overhead
- For `#hero-stage`, creating 20 curved/flat rounded card meshes in a spherical lattice (`Fibonacci sphere` distribution) with crisp procedural `THREE.CanvasTexture` cards (drawn once offscreen via HTML5 Canvas 2D with dark `#111111` background, `#38f9ff` or `#ff4228` status border, favicon dot, domain title, and status chip) guarantees:
  - **Zero external image network failures** or CORS texture tainting.
  - **Instant crisp typography** inside 3D WebGL planes.
  - **Strict memory disposal** on React unmount (`geometry.dispose()`, `material.dispose()`, `texture.dispose()`, `renderer.dispose()`).
- Use `THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" })` with DPR clamped to `Math.min(window.devicePixelRatio, 2)` and graceful WebGL fallback (if WebGL context creation fails in headless or restricted browsers, fall back cleanly to the CSS CRT grid + aura without throwing!).

### 3. Next.js 16 + `Cache Components` + SSR Safety
- All `three`, `gsap/ScrollTrigger`, `window.matchMedia`, and `Canvas` code must reside inside `"use client"` modules imported cleanly (or dynamically loaded post-paint with `useEffect` / `requestIdleCallback` so SSR HTML builds cleanly with zero `window` reference errors during `next build`).
- Avoid synchronous `setState` inside `useEffect` (`eslint-config-next` `react-hooks/set-state-in-effect` rule verified in Phase 1): use `useSyncExternalStore` for `prefers-reduced-motion` and post-paint readiness states or refs/CSS variables (`el.style.setProperty("--p", ...)`) inside GSAP `onUpdate` callbacks! Updating CSS custom properties directly on DOM refs in `ScrollTrigger` `onUpdate` achieves **60fps–120fps scroll animation with zero React re-renders per scroll frame**!

### 4. CSS 3D `matrix3d` / Exploded Stack Performance
- Avoid animating `width`, `height`, `top`, `left`, or `transition: all` (Floor & Phase 1 CSS discipline).
- Drive the 4-layer 3D stack explosion purely via `transform: perspective(1400px) rotateX(...) rotateY(...) translate3d(0, 0, calc(...))` and `opacity` controlled by `--engine-progress` (`0..1`) set on the sticky stage element during scroll (or interactive `"Explode / Collapse"` button toggle for reduced-motion users and direct inspection!).
- Include pure unit-testable math helpers in `src/lib/scroll-math.ts` (strip-types compatible for `node --test`) computing:
  - Fibonacci sphere card coordinates `(x, y, z)`
  - Normalized scroll stage interpolation (`clamp01`, `lerp`, `computeExplodedLayerTransform`)
  - Collision-safe stamp placement (`placeNonOverlappingStamp`) for `#engine`'s interactive threat-stamp drops!

### 5. Build Environment Note (Windows Sandbox)
- Remember Phase 1 finding: `npm run build` fetches Google Fonts (`next/font/google`), so local `tsc --noEmit`, `npm run lint`, and `node --test` run inside sandbox, while `npm run build` runs with `BypassSandbox: true` when verifying full production build.
