"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { clamp01 } from "@/lib/scroll-math";
import { usePostPaintBoot } from "@/lib/use-post-paint-boot";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const PLASMA_VERT = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Outputs raw sRGB values directly matching Tailwind CSS tokens verbatim:
// #111111 = 17/255 = vec3(0.06667) at vUv.y = 1.0
// #f4f4f4 = 244/255 = vec3(0.95686) at vUv.y = 0.0
// #38f9ff = vec3(0.21961, 0.97647, 1.0)
// #b0f837 = vec3(0.69020, 0.97255, 0.21569)
const PLASMA_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform float uScrollVel;
  uniform float uPointerX;
  uniform float uPointerProx;
  uniform vec2 uResolution;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm3(vec2 p) {
    float val = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 3; i++) {
      val += amp * noise2(p);
      p = p * 2.04 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return val;
  }

  void main() {
    float x = vUv.x;
    float aspect = max(uResolution.x / max(uResolution.y, 1.0), 1.0);

    vec2 warpUv = vec2(x * 3.8 + uTime * 0.14, uTime * 0.22);
    float warp = (fbm3(warpUv) - 0.5) * 0.085;
    float harmonic = sin(x * 7.2 - uTime * 1.15 + warp * 5.0) * 0.055
      + cos(x * 13.4 + uTime * 1.65) * 0.025
      + sin(x * 9.0 - uTime * 2.4) * 0.032 * uScrollVel;

    float dx = (x - uPointerX) * (3.8 + min(aspect * 0.14, 1.8));
    float pointerPull = exp(-(dx * dx)) * 0.068 * uPointerProx;

    float ridge = clamp(0.50 + harmonic + warp * 0.55 + pointerPull, 0.22, 0.78);
    float d = vUv.y - ridge;
    float crest = smoothstep(-0.014, 0.014, d);

    vec3 slate = vec3(0.06667, 0.06667, 0.06667);
    vec3 blueprint = vec3(0.95686, 0.95686, 0.95686);
    vec3 cyan = vec3(0.21961, 0.97647, 1.0);
    vec3 cerulean = vec3(0.03137, 0.36863, 0.68627);
    vec3 lime = vec3(0.69020, 0.97255, 0.21569);

    float edgeMask = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.86, vUv.y);

    float filamentSample = fbm3(vec2(x * 7.5 - uTime * 0.45, (vUv.y - ridge) * 14.0 + uTime * 0.35));
    float upperGlow = exp(-max(d, 0.0) * 16.0) * step(-0.02, d);
    float ribbonBand = exp(-abs(d) * 32.0);
    float hotCore = exp(-abs(d) * 128.0);
    float limeFilament = exp(-abs(d - (filamentSample - 0.5) * 0.075) * 85.0) * smoothstep(0.35, 0.85, filamentSample);

    vec3 darkSide = slate
      + cerulean * (upperGlow * 0.85 * edgeMask)
      + cyan * (ribbonBand * 0.62 * edgeMask)
      + lime * (limeFilament * 0.46 * edgeMask);

    float lowerAura = exp(-abs(min(d, 0.0)) * 28.0) * edgeMask;
    vec3 lightSide = mix(blueprint, cerulean, lowerAura * 0.34);
    lightSide = mix(lightSide, cyan, exp(-abs(d) * 72.0) * 0.52 * edgeMask);

    vec3 col = mix(lightSide, darkSide, crest);
    col = mix(col, mix(cyan, lime, 0.32 + 0.24 * sin(x * 10.0 - uTime * 1.9)), hotCore * 0.92 * edgeMask);

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

/**
 * Interactive Three.js WebGL Electric-Blue Plasma wave divider seamlessly bridging
 * #dashboard (#111111) into #benefits (#f4f4f4) with inline SVG SSR/reduced-motion/context-loss fallback.
 */
export function PlasmaDividerCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const bootReady = usePostPaintBoot(220);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    if (!bootReady || reducedMotion) {
      canvas.style.opacity = "0";
      return;
    }

    if (!container) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: false,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      canvas.style.opacity = "0";
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.NoToneMapping;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quadGeo = new THREE.PlaneGeometry(2, 2);

    const uniforms = {
      uTime: { value: 0 },
      uScrollVel: { value: 0 },
      uPointerX: { value: 0.5 },
      uPointerProx: { value: 0 },
      uResolution: { value: new THREE.Vector2(1440, 144) },
    };

    const plasmaMat = new THREE.ShaderMaterial({
      vertexShader: PLASMA_VERT,
      fragmentShader: PLASMA_FRAG,
      uniforms,
      depthTest: false,
      depthWrite: false,
    });

    const quadMesh = new THREE.Mesh(quadGeo, plasmaMat);
    scene.add(quadMesh);

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width || container.clientWidth || 1));
      const height = Math.max(1, Math.round(rect.height || container.clientHeight || 1));
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      uniforms.uResolution.value.set(width, height);
    };

    syncSize();
    renderer.render(scene, camera);
    canvas.style.opacity = "1";

    let rafId = 0;
    let inView = false;
    let contextLost = false;
    let disposed = false;

    let scrollVelTarget = 0;
    let lastScrollY = window.scrollY;
    let lastScrollAt = performance.now();

    let pointerTargetX = 0.5;
    let pointerTargetProx = 0;

    const startTime = performance.now();
    let prevFrameAt = startTime;

    const tick = (now: number) => {
      if (disposed || contextLost || !inView) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - prevFrameAt) / 1000));
      prevFrameAt = now;

      scrollVelTarget *= Math.pow(0.88, dt * 60);
      uniforms.uTime.value = (now - startTime) / 1000;
      uniforms.uScrollVel.value += (scrollVelTarget - uniforms.uScrollVel.value) * Math.min(1, dt * 10);
      uniforms.uPointerX.value += (pointerTargetX - uniforms.uPointerX.value) * Math.min(1, dt * 12);
      uniforms.uPointerProx.value +=
        (pointerTargetProx - uniforms.uPointerProx.value) * Math.min(1, dt * 8);

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (disposed || contextLost || !inView || rafId !== 0) {
        return;
      }
      prevFrameAt = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      if (disposed || contextLost) return;
      syncSize();
      renderer.render(scene, camera);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting;
        if (inView) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: "220px 0px" },
    );
    intersectionObserver.observe(container);

    const onScroll = () => {
      const now = performance.now();
      const currentY = window.scrollY;
      const dy = Math.abs(currentY - lastScrollY);
      const dtMs = Math.max(8, now - lastScrollAt);
      lastScrollY = currentY;
      lastScrollAt = now;
      const velocity = clamp01((dy / dtMs) * 0.45);
      if (velocity > scrollVelTarget) {
        scrollVelTarget = velocity;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerTargetX = clamp01((event.clientX - rect.left) / rect.width);
      const centerY = rect.top + rect.height * 0.5;
      pointerTargetProx = clamp01(1 - Math.abs(event.clientY - centerY) / 240);
    };

    const onPointerLeave = () => {
      pointerTargetProx = 0;
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      stopLoop();
      canvas.style.opacity = "0";
    };

    const onContextRestored = () => {
      if (disposed) return;
      contextLost = false;
      syncSize();
      renderer.render(scene, camera);
      canvas.style.opacity = "1";
      if (inView) {
        startLoop();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    return () => {
      disposed = true;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      quadGeo.dispose();
      plasmaMat.dispose();
      renderer.dispose();
      canvas.style.opacity = "0";
    };
  }, [bootReady, reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative z-[23] h-28 w-full overflow-clip bg-slate-surface sm:h-36"
    >
      {/* Inline SVG electric-blue crest fallback for SSR, pre-boot FCP, reduced-motion, and WebGL loss */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none block h-full w-full"
        aria-hidden="true"
      >
        <rect width="1440" height="160" fill="#111111" />
        <path
          d="M0 84 C 240 42, 480 118, 720 76 C 960 36, 1200 112, 1440 72 L 1440 160 L 0 160 Z"
          fill="#f4f4f4"
        />
        <path
          d="M0 84 C 240 42, 480 118, 720 76 C 960 36, 1200 112, 1440 72"
          fill="none"
          stroke="#085eaf"
          strokeWidth="12"
          strokeOpacity="0.48"
        />
        <path
          d="M0 78 C 260 54, 500 108, 720 78 C 940 46, 1180 100, 1440 76"
          fill="none"
          stroke="#38f9ff"
          strokeWidth="2"
          strokeOpacity="0.45"
        />
        <path
          d="M0 84 C 240 42, 480 118, 720 76 C 960 36, 1200 112, 1440 72"
          fill="none"
          stroke="#38f9ff"
          strokeWidth="4.5"
          strokeOpacity="0.95"
        />
        <path
          d="M0 84 C 240 42, 480 118, 720 76 C 960 36, 1200 112, 1440 72"
          fill="none"
          stroke="#b0f837"
          strokeWidth="1.75"
          strokeOpacity="0.9"
        />
      </svg>

      <canvas
        ref={canvasRef}
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 block h-full w-full transition-opacity duration-300"
        aria-hidden="true"
      />
    </div>
  );
}
