# Phase 1 Research: Knight Browser Website Foundation & Download Funnel

## Runtime & Environment (Verified Local)
- **OS:** Windows (`c:\Users\Ranjit Kadam\Documents\Knight-Web`)
- **Node / npm / Git:** Node `v24.13.0`, npm `11.6.2`, Git `2.52.0` (`pnpm` not installed — use `npm` / `npx`)

## Package Legitimacy Audit (Verified via `npm view`)

| Package | Verified Version | License | Cost |
| :--- | :--- | :--- | :--- |
| `create-next-app` | `16.4.6` | `MIT` | Free |
| `three` | `0.187.0` | `MIT` | Free |
| `@types/three` | `0.187.0` | `MIT` | Free |
| `@react-three/fiber` | `9.8.2` | `MIT` | Free |
| `@react-three/drei` | `10.7.9` | `MIT` | Free |
| `gsap` | `3.15.1` | `Standard 'no charge' license` | Free |
| `lenis` | `1.3.29` | `MIT` | Free |
| `motion` | `14.14.0` | `MIT` | Free |
| `lucide-react` | `1.83.0` | `ISC` | Free |
- **Existing Repo Assets:**
  - `Logo.png` (~18.9MB ultra-high-res PNG: gunmetal knight helmet inside beveled armored shield emblem). Keep root `Logo.png` intact; generate/copy a web-optimized `public/images/knight-logo.png` (e.g. resized ~512px PNG via Node/canvas or Next/Sharp or PowerShell `System.Drawing` so page load isn't hit with 19MB!) plus a crisp inline SVG mark (`KnightEmblemSvg`) for `mix-blend-difference` header & icons.
  - Note for scaffolding: Because `.planning/` and `Logo.png` already exist in `Knight-Web`, `create-next-app` should run in a temporary `_scaffold` directory (`npx create-next-app@latest _scaffold --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes`) and move files into root before removing `_scaffold`.

## Reference Architecture from Live `medal.tv` Teardown
1. **Tech Stack:** Next.js App Router + React 19 + Tailwind CSS v4 (`@import "tailwindcss";`) + `lenis` + `gsap` + `three` / `@react-three/fiber` v9 + `@react-three/drei` + `motion` + `lucide-react`.
2. **Design System & Typography:**
   - Primary Canvas: `#08090b` (obsidian), Secondary Slate: `#111111`, Elevated Card: `#16181f`, Blueprint Wireframe Light Contrast: `#f4f4f4`, Electric Bright Blue/Cyan Accent: `#38f9ff` (`--color-electric`), Deep Cyber Blue: `#00a3ff`, Alert Red: `#ff4228`, Safe Emerald: `#22c55e`.
   - Fonts (`next/font/google`):
     - Display Headline: `Chakra_Petch` (weight 700, uppercase, wide energetic sci-fi feel similar to Microgramma)
     - UI Sans: `Inter`
     - Monospace Metadata/Tech Labels: `IBM_Plex_Mono`
     - Pixel Counter Accents: `Silkscreen`
   - Base Safety Rules: `overflow-x: clip` on `html` and `body` (never `100vw` or `transition: all`), explicit `:focus-visible` outlines, full `prefers-reduced-motion: reduce` support.
3. **Header & `Ctrl+K` Search Palette:**
   - Fixed `top-0 z-30` header with top gradient scrim and `mix-blend-difference` navigation layer (`Features`, `Safety`, `Platforms`, `FAQ`), center Knight wordmark + shield glitch shimmer, and right actions (`Ctrl+K` Search trigger button, `Parent Dashboard` external link to `https://knight-dashboard.vercel.app`, and `.cta-tear` `Download Knight` CTA) plus responsive mobile drawer.
   - `Ctrl+K` / `Cmd+K` opens an accessible command palette searching Knight Browser features (`Live Content Blurring`, `Zero Ads & Trackers`, `Website Blocked Screen`, `Moderate / Strict / Walled Garden Modes`, `Per-Website Time Limits`), download targets (`Windows`, `iOS`, `Android`), and `Parent Dashboard`.
4. **OS Detection & `.cta-tear` Conversion Flow:**
   - Client OS detector (`detectClientOS(userAgent)`): detects `windows` | `ios` | `android` | `other` (falls back to `windows` label on desktop non-Windows or offers explicit switcher links `Windows | iOS | Android` directly below primary Hero CTA).
   - Centralized `src/config/knight.ts` holds placeholder installer links (`https://knightbrowser.example.com/install/windows`, `.../ios`, `.../android` — clearly tagged `PLACEHOLDER`), `PARENT_DASHBOARD_URL = "https://knight-dashboard.vercel.app"`, and verifiable product metrics (`0` Ads & Trackers, `3` Security Modes, `6+` Filter Engines, `100%` Built-In).
   - `.cta-tear` button interaction:
     - Hover: SVG border rect `stroke-dashoffset` glow trace in `#38f9ff` + per-character `Intl.Segmenter` staggered vertical letter wave + animated `>>` arrow scramble.
     - Click: Spawns a crisp Canvas 2D ASCII/pixel matrix overlay (`01<>/\|:+#%=`) dissolving across the button for ~450ms, invokes the non-blocking background download trigger, and navigates to `/download/thank-you` (4-step install onboarding + live Knight Shield tilted card + `Open Parent Dashboard` CTA).
5. **Routes Included in Phase 1:**
   - `/` — Complete runnable app shell with `SmoothScroll` (Lenis), fixed Header + `Ctrl+K` Command Palette, OS-aware Hero tracer shell (previewing Knight Browser's SafeSearch + blur + zero-addon pitch with interactive Hero stage slot ready for Phase 2's full 3D WebGL cloud), clean section anchors (`#shield`, `#engine`, `#control`, `#modes`, `#timeline`, `#benefits`, `#stats`, `#faq`), and basic footer shell (upgraded to sticky 3D Shield footer in Phase 4).
   - `/download`, `/download/ios`, `/download/android` — Dedicated 3-step OS download pages (`1 Download Knight`, `2 Run Installer`, `3 Pair Parent Dashboard`) with platform switcher.
   - `/download/thank-you` — Post-click 4-step onboarding checklist with re-download trigger and `Parent Dashboard` link.
