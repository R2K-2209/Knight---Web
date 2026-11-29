"use client";

import { useEffect, useRef } from "react";
import { clamp01 } from "@/lib/scroll-math";
import { useReducedMotion } from "@/lib/use-reduced-motion";

interface AmbientMote {
  homeX: number;
  homeY: number;
  driftX: number;
  driftY: number;
  depth: number;
  size: number;
  phase: number;
  speed: number;
  alpha: number;
  tint: "cyan" | "white";
}

interface RibbonNode {
  x: number;
  y: number;
  bornAt: number;
}

interface ClickRipple {
  x: number;
  y: number;
  bornAt: number;
}

interface KnightSparkleFieldProps {
  className?: string;
}

function createSeededRandom(seedStart: number) {
  let seed = seedStart >>> 0;
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

/**
 * Shared seamless post-hero ambient canvas and buttery-smooth pointer ribbon animation.
 * Uses quadratic spline ribbons and lagged bioluminescent aura blooms that dissolve slowly
 * over ~1.25 seconds (no choppy discrete burst stars), layered over tranquil subtle dust motes.
 */
export function KnightSparkleField({ className = "" }: KnightSparkleFieldProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    let width = 1;
    let height = 1;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let motes: AmbientMote[] = [];

    const TRAIL_TTL_MS = 1250;
    const RIPPLE_TTL_MS = 1150;
    const trail: RibbonNode[] = [];
    const ripples: ClickRipple[] = [];

    const rand = createSeededRandom(20261129);

    const pointer = {
      inside: false,
      targetX: 0,
      targetY: 0,
      leadX: 0,
      leadY: 0,
      lagX: 0,
      lagY: 0,
      presence: 0,
      initialized: false,
    };

    const seedMotes = () => {
      const targetCount = width < 640 ? 24 : 40;
      motes = Array.from({ length: targetCount }, () => {
        const depth = 0.25 + rand() * 0.75;
        return {
          homeX: rand() * width,
          homeY: rand() * height,
          driftX: (rand() - 0.5) * (0.08 + depth * 0.12),
          driftY: -(0.04 + rand() * 0.1) * (0.5 + depth * 0.4),
          depth,
          size: 0.45 + depth * 0.48,
          phase: rand() * Math.PI * 2,
          speed: 0.9 + rand() * 1.4,
          alpha: 0.1 + depth * 0.2,
          tint: rand() > 0.35 ? "cyan" : "white",
        };
      });
    };

    const computeScrollVisibility = (): number => {
      const heroEl = document.getElementById("hero");
      if (!heroEl) return 0;
      const vh = window.innerHeight || 900;
      const rect = heroEl.getBoundingClientRect();
      // Reveal silky mist cursor layer seamlessly as Hero wave completes (-vh * 0.72)
      const heroFade = clamp01((-rect.top - vh * 0.52) / (vh * 0.22));
      const seamEl = document.getElementById("knight-curtain-seam");
      if (!seamEl) return heroFade;
      const seamTop = seamEl.getBoundingClientRect().top;
      // Fade cleanly out as the sticky bottom footer curtain reveals so footer Knight stays crisp
      const footerFade = clamp01((seamTop - vh * 0.25) / (vh * 0.45));
      return heroFade * footerFade;
    };

    const syncSize = () => {
      const nextWidth = Math.max(1, window.innerWidth || document.documentElement.clientWidth);
      const nextHeight = Math.max(1, window.innerHeight || document.documentElement.clientHeight);
      const resizedMeaningfully =
        Math.abs(nextWidth - width) > 40 ||
        Math.abs(nextHeight - height) > 40 ||
        motes.length === 0;

      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!pointer.initialized) {
        pointer.targetX = width * 0.5;
        pointer.targetY = height * 0.5;
        pointer.leadX = width * 0.5;
        pointer.leadY = height * 0.5;
        pointer.lagX = width * 0.5;
        pointer.lagY = height * 0.5;
        pointer.initialized = true;
      }

      if (resizedMeaningfully) {
        seedMotes();
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion) return;
      if (!pointer.inside) {
        pointer.leadX = event.clientX;
        pointer.leadY = event.clientY;
        pointer.lagX = event.clientX;
        pointer.lagY = event.clientY;
      }
      pointer.inside = true;
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (reducedMotion) return;
      pointer.inside = true;
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      ripples.push({
        x: event.clientX,
        y: event.clientY,
        bornAt: performance.now(),
      });
      if (ripples.length > 6) {
        ripples.shift();
      }
    };

    const onPointerLeave = () => {
      pointer.inside = false;
    };

    const renderFrame = (nowMs: number, dtSec: number, staticOnly = false) => {
      const fieldOpacity = computeScrollVisibility();
      container.style.opacity = fieldOpacity.toFixed(3);
      if (fieldOpacity <= 0.005) {
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const clampedDt = Math.min(0.04, Math.max(0.004, dtSec));
      const timeSec = nowMs / 1000;

      // Exponential smoothing for silky trajectory & lingering aura lag
      if (!staticOnly) {
        const leadEase = 1 - Math.exp(-18 * clampedDt);
        const lagEase = 1 - Math.exp(-4.5 * clampedDt);
        const fadeEase = 1 - Math.exp((pointer.inside ? -7.5 : -1.8) * clampedDt);

        pointer.leadX += (pointer.targetX - pointer.leadX) * leadEase;
        pointer.leadY += (pointer.targetY - pointer.leadY) * leadEase;
        pointer.lagX += (pointer.leadX - pointer.lagX) * lagEase;
        pointer.lagY += (pointer.leadY - pointer.lagY) * lagEase;
        pointer.presence += ((pointer.inside ? 1 : 0) - pointer.presence) * fadeEase;

        const lastNode = trail[trail.length - 1];
        const moveDist = lastNode
          ? Math.hypot(pointer.leadX - lastNode.x, pointer.leadY - lastNode.y)
          : 999;

        if (pointer.inside && moveDist >= 3) {
          trail.push({ x: pointer.leadX, y: pointer.leadY, bornAt: nowMs });
          if (trail.length > 44) {
            trail.shift();
          }
        }

        while (trail.length > 0 && nowMs - trail[0].bornAt > TRAIL_TTL_MS) {
          trail.shift();
        }
        while (ripples.length > 0 && nowMs - ripples[0].bornAt > RIPPLE_TTL_MS) {
          ripples.shift();
        }
      }

      // 1) Tranquil ultra-fine circular background dust with subtle depth parallax
      const normX = pointer.lagX / Math.max(width, 1) - 0.5;
      const normY = pointer.lagY / Math.max(height, 1) - 0.5;

      for (const m of motes) {
        if (!staticOnly) {
          m.homeX += m.driftX * clampedDt * 60;
          m.homeY += m.driftY * clampedDt * 60;
          if (m.homeX < -12) m.homeX = width + 12;
          else if (m.homeX > width + 12) m.homeX = -12;
          if (m.homeY < -12) m.homeY = height + 12;
          else if (m.homeY > height + 12) m.homeY = -12;
        }

        const parallaxX = staticOnly ? 0 : -normX * 26 * m.depth;
        const parallaxY = staticOnly ? 0 : -normY * 20 * m.depth;
        const x = m.homeX + parallaxX;
        const y = m.homeY + parallaxY;

        const shimmer = staticOnly
          ? 0.85
          : 0.6 + 0.4 * Math.sin(timeSec * m.speed + m.phase);
        const alpha = m.alpha * shimmer;

        ctx.fillStyle =
          m.tint === "white"
            ? `rgba(255, 255, 255, ${alpha.toFixed(3)})`
            : `rgba(176, 248, 55, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, m.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (staticOnly) {
        return;
      }

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // 2) Velvety lagged radial aura orb under cursor that lingers smoothly as you stop/exit
      if (pointer.presence > 0.015) {
        const outerOrb = ctx.createRadialGradient(
          pointer.lagX,
          pointer.lagY,
          0,
          pointer.lagX,
          pointer.lagY,
          240,
        );
        outerOrb.addColorStop(0, `rgba(176, 248, 55, ${(0.07 * pointer.presence).toFixed(3)})`);
        outerOrb.addColorStop(0.38, `rgba(56, 249, 255, ${(0.028 * pointer.presence).toFixed(3)})`);
        outerOrb.addColorStop(1, "rgba(176, 248, 55, 0)");
        ctx.fillStyle = outerOrb;
        ctx.fillRect(0, 0, width, height);

        const coreOrb = ctx.createRadialGradient(
          pointer.leadX,
          pointer.leadY,
          0,
          pointer.leadX,
          pointer.leadY,
          68,
        );
        coreOrb.addColorStop(0, `rgba(225, 255, 165, ${(0.1 * pointer.presence).toFixed(3)})`);
        coreOrb.addColorStop(0.55, `rgba(176, 248, 55, ${(0.03 * pointer.presence).toFixed(3)})`);
        coreOrb.addColorStop(1, "rgba(176, 248, 55, 0)");
        ctx.fillStyle = coreOrb;
        ctx.fillRect(0, 0, width, height);
      }

      // 3) Smoothly quadratic-interpolated luminous fluid pointer ribbon (disappears slowly over ~1.25s)
      if (trail.length >= 2) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        for (let i = 1; i < trail.length - 1; i += 1) {
          const prev = trail[i - 1];
          const curr = trail[i];
          const next = trail[i + 1];

          const p0x = (prev.x + curr.x) * 0.5;
          const p0y = (prev.y + curr.y) * 0.5;
          const p1x = (curr.x + next.x) * 0.5;
          const p1y = (curr.y + next.y) * 0.5;

          const ageRatio = clamp01((nowMs - curr.bornAt) / TRAIL_TTL_MS);
          const life = Math.pow(1 - ageRatio, 2.2);
          const posFactor = i / (trail.length - 1);
          const weight = life * Math.sin(posFactor * Math.PI * 0.5);
          if (weight <= 0.01) continue;

          // Wide ethereal mist layer
          ctx.beginPath();
          ctx.moveTo(p0x, p0y);
          ctx.quadraticCurveTo(curr.x, curr.y, p1x, p1y);
          ctx.strokeStyle = `rgba(176, 248, 55, ${(weight * 0.11).toFixed(3)})`;
          ctx.lineWidth = 2 + weight * 18;
          ctx.stroke();

          // Silky luminous ribbon core
          ctx.beginPath();
          ctx.moveTo(p0x, p0y);
          ctx.quadraticCurveTo(curr.x, curr.y, p1x, p1y);
          ctx.strokeStyle = `rgba(218, 255, 145, ${(weight * 0.34).toFixed(3)})`;
          ctx.lineWidth = 0.7 + weight * 3.0;
          ctx.stroke();
        }
      }

      // 4) Soft slow-fading circular aurora pulse on click (no stars)
      for (const ripple of ripples) {
        const progress = clamp01((nowMs - ripple.bornAt) / RIPPLE_TTL_MS);
        const eased = 1 - Math.pow(1 - progress, 3);
        const radius = 10 + eased * 135;
        const alpha = Math.pow(1 - progress, 2) * 0.16;
        if (alpha <= 0.005) continue;

        ctx.strokeStyle = `rgba(176, 248, 55, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 2.5 - eased * 1.5;
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();
    };

    syncSize();
    renderFrame(performance.now(), 0.016, reducedMotion);

    const onResizeOrScroll = () => {
      if (reducedMotion) {
        renderFrame(performance.now(), 0.016, true);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
      if (reducedMotion) {
        renderFrame(performance.now(), 0.016, true);
      }
    });
    resizeObserver.observe(document.documentElement);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("scroll", onResizeOrScroll, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    let rafId = 0;
    let lastNow = performance.now();

    const tick = (now: number) => {
      if (reducedMotion) {
        return;
      }
      const dt = (now - lastNow) / 1000;
      lastNow = now;
      renderFrame(now, dt, false);
      rafId = window.requestAnimationFrame(tick);
    };

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onResizeOrScroll);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className={`pointer-events-none fixed inset-0 z-[18] overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}
