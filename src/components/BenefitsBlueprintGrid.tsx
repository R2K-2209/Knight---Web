"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SECTION_ANCHORS } from "@/config/knight";
import { BENEFIT_SPECS, getLedPulseDelayMs } from "@/lib/phase4-trust";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * Opaque #f4f4f4 architectural CAD blueprint specification grid (#benefits) isolating
 * fixed z-[18] KnightSparkleField with 6 dashed wireframe cards, deterministic 5x5 LED
 * dot-matrix icons, and a clean stepped transition back to #111111.
 */
export function BenefitsBlueprintGrid() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  const sectionMeta = SECTION_ANCHORS.find((item) => item.id === "benefits");
  const sectionCode = sectionMeta?.code ?? "08 / SPECIFICATIONS";
  const sectionTitle = sectionMeta?.title ?? "Built From the Kernel Up for Safety";
  const sectionSummary =
    sectionMeta?.summary ??
    "Extension-free protection that cannot be disabled inside browser settings.";

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 65%",
        end: "bottom 72%",
        onEnter: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "benefits" } }),
          );
        },
        onEnterBack: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "benefits" } }),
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="benefits"
      ref={sectionRef}
      className="knight-blueprint-grid relative z-[23] scroll-mt-20 bg-blueprint text-blueprint-ink"
    >
      <div className="mx-auto max-w-[1380px] px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-14">
        {/* CAD Drafting Header */}
        <div className="flex flex-col gap-5 border-b border-dashed border-blueprint-ink/25 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center bg-blueprint-ink px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-electric-alt">
                {sectionCode}
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-700">
                ARCH-SPEC // ZERO-ADDON CORE
              </span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-black uppercase tracking-[0.02em] text-blueprint-ink sm:text-4xl lg:text-5xl">
              {sectionTitle}
            </h2>

            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
              {sectionSummary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-blueprint-ink">
            <span className="border border-dashed border-blueprint-ink/35 bg-white/80 px-2.5 py-1.5">
              GRID 28PX · 140PX
            </span>
            <span className="bg-blueprint-ink px-2.5 py-1.5 text-electric">
              TAMPER-LOCKED CORE
            </span>
          </div>
        </div>

        {/* 6 Wireframe Specification Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BENEFIT_SPECS.map((spec, cardIdx) => (
            <article
              key={spec.id}
              className="group relative rounded-none border border-dashed border-blueprint-ink/30 bg-white/75 p-6 transition-colors hover:border-blueprint-ink/70 focus-within:border-blueprint-ink"
            >
              {/* Corner CAD Crosshair L-Brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-blueprint-ink/50"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 border-blueprint-ink/50"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-blueprint-ink/50"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-blueprint-ink/50"
              />

              {/* Top Telemetry & 5x5 LED Dot-Matrix Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col items-start gap-2">
                  <span className="inline-block bg-blueprint-ink px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-electric-alt">
                    {spec.id}
                  </span>
                  <span className="inline-block border border-blueprint-ink/25 bg-blueprint px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-blueprint-ink">
                    {spec.metricTag}
                  </span>
                </div>

                {/* 5x5 Deterministic LED Dot-Matrix Icon */}
                <div
                  role="img"
                  aria-label={spec.ledLabel}
                  className="grid shrink-0 grid-cols-5 gap-1 border border-blueprint-ink/25 bg-blueprint-ink p-1.5"
                >
                  {spec.ledMatrix.map((bit, cellIdx) => {
                    if (bit === 1) {
                      const delayMs = getLedPulseDelayMs(cellIdx, cardIdx);
                      const ledStyle: CSSProperties = reducedMotion
                        ? { animation: "none" }
                        : ({ "--led-delay": `${delayMs}ms` } as CSSProperties);

                      return (
                        <span
                          key={cellIdx}
                          style={ledStyle}
                          className="knight-led-dot h-1.5 w-1.5 rounded-[1px] bg-electric-alt"
                        />
                      );
                    }

                    return (
                      <span
                        key={cellIdx}
                        className="h-1.5 w-1.5 rounded-[1px] bg-white/15"
                      />
                    );
                  })}
                </div>
              </div>

              <h3 className="mt-5 font-display text-lg font-extrabold uppercase tracking-[0.03em] text-blueprint-ink">
                {spec.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                {spec.description}
              </p>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-dashed border-blueprint-ink/20 pt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-700">
                <span>{spec.badge}</span>
                <span aria-hidden="true" className="text-blueprint-ink">
                  SPEC 0{cardIdx + 1}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Architectural Step Transition back from #f4f4f4 Blueprint into #111111 Slate Surface */}
      <div aria-hidden="true" className="relative w-full bg-blueprint">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-12 w-full sm:h-16"
        >
          <path
            d="M0 18 L 160 18 L 196 42 L 1244 42 L 1280 18 L 1440 18 L 1440 72 L 0 72 Z"
            fill="#111111"
          />
          <path
            d="M0 18 L 160 18 L 196 42 L 1244 42 L 1280 18 L 1440 18"
            fill="none"
            stroke="#0c0e12"
            strokeOpacity="0.28"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <path
            d="M210 42 L 420 42"
            fill="none"
            stroke="#38f9ff"
            strokeWidth="2"
            strokeOpacity="0.85"
          />
          <path
            d="M1020 42 L 1230 42"
            fill="none"
            stroke="#b0f837"
            strokeWidth="2"
            strokeOpacity="0.85"
          />
        </svg>
        <div className="h-2 w-full bg-slate-surface" />
      </div>
    </section>
  );
}
