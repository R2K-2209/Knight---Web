# Phase 1 Context: Foundation, Design Tokens & OS Download Funnel

## Locked Decisions
1. **Product Identity:** `Knight Browser` — child-safe browser software (`Windows`, `iOS`, `Android`), paired with `https://knight-dashboard.vercel.app`.
2. **Logo Asset:** `Logo.png` exists at repo root (`C:\Users\Ranjit Kadam\Documents\Knight-Web\Logo.png`, ~19MB PNG of metallic knight helmet inside beveled armor shield). Must be preserved/copied/optimized under `public/images/knight-logo.png` (and/or web-sized PNG/WebP + clean SVG silhouette for UI badges and shaders) without deleting root `Logo.png` unless moved intentionally—keep root `Logo.png` intact and copy/optimize into `public/`!
3. **Color & Typography:**
   - Obsidian `#08090b` primary canvas, Slate `#111111` surface, Card `#16181f`, Wireframe contrast `#f4f4f4` / `#0c0e12`, Electric Light Blue `#38f9ff` & `#00d9ff` primary glow/accent, Alert Red `#ff4228`, Safe Green `#22c55e`.
   - Google Fonts via `next/font/google`: `Chakra_Petch` or `Orbitron` (geometric techno display replacing `microgramma`), `Inter` (sans body/UI), `IBM_Plex_Mono` (mono labels/meta), `Silkscreen` (pixel display accents).
4. **OS Detection & Placeholder Installers:**
   - Client-side OS detection (`detectClientOS`) identifying `windows`, `ios`, `android`, and `other` fallback (`Windows` default on desktop).
   - Hero primary CTA dynamically renders `Download for Windows` / `Download for iOS` / `Download for Android`, with secondary links `Windows | iOS | Android` directly below.
   - Placeholder installer URLs stored cleanly in `src/config/knight.ts`.
5. **Medal-Style `.cta-tear` & Download Flow:**
   - Hovering primary CTA traces a `#38f9ff` glowing SVG border around the button, ripples characters vertically via Web Animations API / CSS stagger, and animates `>>` arrows.
   - Clicking triggers a Canvas 2D ASCII/pixel matrix dissolve (`01<>/\|:+#%=`) over ~450ms, triggers the background placeholder download link (via hidden anchor / non-blocking download handler so placeholder doesn't break navigation), and transitions to `/download/thank-you` showing a 4-step post-download onboarding checklist.
6. **Top Navigation & `Ctrl+K` Command Palette:**
   - Fixed `mix-blend-difference` header: Left nav (`Features`, `Safety`, `Platforms`, `FAQ`), Center Knight Logo + subtle electric-blue glitch canvas/effect, Right actions (`Ctrl+K` Search icon, `Parent Dashboard` external link to `https://knight-dashboard.vercel.app`, primary `.cta-tear` `Download Knight` button) + responsive mobile drawer.
   - `Ctrl+K` / `Cmd+K` opens an interactive Command Palette searching Knight features, safety rules, OS downloads, and dashboard links.
7. **Phase 1 Scope Fence:**
   - Phase 1 builds the complete runnable Next.js app shell, tokens, config, header/menu, `Ctrl+K` palette, `.cta-tear` button engine, OS-aware Hero tracer slice (clean hero shell ready for Phase 2's full 3D WebGL sphere), `/download`, `/download/ios`, `/download/android`, and `/download/thank-you` routes, plus clean placeholder section anchors so `/` works end-to-end immediately after Phase 1.
   - Heavy Three.js 3D sphere/plasma/shield canvases and GSAP ScrollTrigger timelines belong to Phases 2–4 (though Phase 1 prepares clean slots & smooth Lenis wrapper or placeholder hooks cleanly).
