"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCT_STATS, SECTION_ANCHORS } from "@/config/knight";
import { formatAnimatedStat } from "@/lib/phase4-trust";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * Oversized Silkscreen pixel-font capability counter band (#stats) sourced directly
 * from authoritative PRODUCT_STATS over non-stacking z-[5] bg-slate-surface + z-[25] foreground.
 */
export function PixelStatsBand() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const valueRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reducedMotion = useReducedMotion();

  const sectionMeta = SECTION_ANCHORS.find((item) => item.id === "stats");
  const sectionCode = sectionMeta?.code ?? "09 / VERIFIED SPECS";
  const sectionTitle = sectionMeta?.title ?? "Zero Ads · Three Modes · Six Shields";
  const sectionSummary =
    sectionMeta?.summary ?? "Transparent technical capability numbers for families and guardians.";

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    let countTween: gsap.core.Tween | null = null;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 65%",
        end: "bottom 72%",
        onEnter: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "stats" } }),
          );
        },
        onEnterBack: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "stats" } }),
          );
        },
        onLeave: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: null } }),
          );
        },
        onLeaveBack: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: null } }),
          );
        },
      });

      if (reducedMotion) {
        PRODUCT_STATS.forEach((stat, idx) => {
          const el = valueRefs.current[idx];
          if (el) {
            el.textContent = stat.value;
          }
        });
        return;
      }

      const proxy = { progress: 0 };
      ScrollTrigger.create({
        trigger: section,
        start: "top 82%",
        once: true,
        onEnter: () => {
          countTween?.kill();
          countTween = gsap.to(proxy, {
            progress: 1,
            duration: 1.1,
            ease: "power2.out",
            onUpdate: () => {
              PRODUCT_STATS.forEach((stat, idx) => {
                const el = valueRefs.current[idx];
                if (el) {
                  el.textContent = formatAnimatedStat(stat.value, proxy.progress);
                }
              });
            },
            onComplete: () => {
              PRODUCT_STATS.forEach((stat, idx) => {
                const el = valueRefs.current[idx];
                if (el) {
                  el.textContent = stat.value;
                }
              });
            },
          });
        },
      });
    }, sectionRef);

    return () => {
      countTween?.kill();
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="relative overflow-x-clip scroll-mt-24 py-20 sm:py-28"
    >
      {/* Non-stacking #111111 backdrop slab preserving fixed KnightSparkleField (z-[18]) continuity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-slate-surface"
      />

      <div className="relative z-[25] mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-14">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-electric">
              {sectionCode}
            </span>
            <h2 className="mt-3 font-display text-3xl font-black uppercase tracking-[0.02em] text-white sm:text-4xl lg:text-5xl">
              {sectionTitle}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-copy sm:text-base">
            {sectionSummary}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_STATS.map((stat, idx) => (
            <div
              key={stat.id}
              className="group relative flex flex-col justify-between rounded-xl border border-white/12 bg-card/85 p-6 backdrop-blur-sm transition-colors hover:border-electric/45 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  <span>SPEC // 0{idx + 1}</span>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${
                      idx % 2 === 0 ? "bg-electric" : "bg-electric-alt"
                    }`}
                  />
                </div>

                <div
                  ref={(el) => {
                    valueRefs.current[idx] = el;
                  }}
                  className="mt-5 font-pixel text-5xl leading-none tracking-tight text-electric sm:text-6xl lg:text-7xl"
                >
                  {stat.value}
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.06em] text-white sm:text-base">
                  {stat.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-copy sm:text-sm">
                  {stat.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
