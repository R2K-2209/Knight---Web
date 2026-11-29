"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type EngineCategoryFilter = "gambling" | "vpn" | "shorteners";

interface EngineWaveformCanvasProps {
  activeCategories: Record<EngineCategoryFilter, boolean>;
  preset: "Moderate" | "Strict";
  blurActive: boolean;
}

/**
 * Transparent Canvas 2D multi-track oscilloscope drawn directly onto the floating holographic glass sheet
 * (matching Medal's transparent multitrack audio layer in #edit).
 */
export function EngineWaveformCanvas({
  activeCategories,
  preset,
  blurActive,
}: EngineWaveformCanvasProps) {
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

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (phase: number) => {
      ctx.clearRect(0, 0, width, height);

      const strictBoost = preset === "Strict" ? 1.3 : 0.9;
      const tracks = [
        {
          label: "DNS / URL   100%",
          yRatio: 0.22,
          color: "rgba(255, 255, 255, 0.88)",
          amp: (activeCategories.gambling ? 14 : 6) * strictBoost,
          freq: 0.045,
          speed: 1.0,
        },
        {
          label: blurActive ? "LIVE BLUR   100%" : "LIVE BLUR   OFF",
          yRatio: 0.52,
          color: blurActive ? "#b0f837" : "#ff4228",
          amp: (blurActive ? 15 : 22) * strictBoost,
          freq: blurActive ? 0.036 : 0.075,
          speed: blurActive ? 0.9 : 2.1,
        },
        {
          label: activeCategories.vpn ? "VPN GUARD   ACTIVE" : "VPN GUARD   IDLE",
          yRatio: 0.82,
          color: activeCategories.vpn ? "#38f9ff" : "rgba(255, 255, 255, 0.5)",
          amp: (activeCategories.vpn ? 13 : 4) * (activeCategories.shorteners ? 1.15 : 0.85),
          freq: 0.055,
          speed: 1.45,
        },
      ];

      ctx.font = '600 10px "IBM Plex Mono", monospace';

      for (const track of tracks) {
        const cy = height * track.yRatio;

        // Track horizontal axis baseline
        ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, cy);
        ctx.lineTo(width, cy);
        ctx.stroke();

        // Crisp vertical oscilloscope pulse bars (Medal multitrack style)
        ctx.strokeStyle = track.color;
        ctx.lineWidth = 1.5;
        for (let x = 6; x < width - 6; x += 6) {
          const wave =
            Math.sin(x * track.freq + phase * track.speed) *
            Math.cos(x * track.freq * 0.52 - phase * 0.7);
          const barH = Math.max(2, Math.abs(wave) * track.amp);
          ctx.beginPath();
          ctx.moveTo(x, cy - barH);
          ctx.lineTo(x, cy + barH);
          ctx.stroke();
        }

        ctx.fillStyle = track.color;
        ctx.fillText(track.label, 8, cy - 16);
      }
    };

    syncSize();
    drawFrame(0.8);

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
      if (reducedMotion) {
        drawFrame(0.8);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      if (reducedMotion) {
        return;
      }
      const elapsed = (now - startTime) / 1000;
      drawFrame(elapsed * 2.4);
      rafId = window.requestAnimationFrame(tick);
    };

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [activeCategories, preset, blurActive, reducedMotion]);

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}
