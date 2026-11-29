"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Clock, Radio } from "lucide-react";
import {
  TIMELINE_EVENTS,
  computeTimelineTrackX,
  type TimelineEventItem,
} from "@/lib/phase3-showcase";
import { clamp01 } from "@/lib/scroll-math";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export function ActivityTimelineScrub() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinTargetRef = useRef<HTMLDivElement | null>(null);
  const trackViewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const pinWrap = pinTargetRef.current;
    const viewportEl = trackViewportRef.current;
    const track = trackRef.current;
    if (!section || !pinWrap || !viewportEl || !track) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    let refreshTimer = 0;
    const scheduleRefresh = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 65%",
        end: "bottom 72%",
        onEnter: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "timeline" } }),
          );
        },
        onEnterBack: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "timeline" } }),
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
        gsap.set(track, { clearProps: "transform" });
        pinWrap.style.setProperty("--timeline-progress", "1");
        return;
      }

      const getTravelDistance = () =>
        Math.max(0, track.scrollWidth - viewportEl.clientWidth);

      gsap.to(track, {
        x: () => computeTimelineTrackX(1, track.scrollWidth, viewportEl.clientWidth),
        ease: "none",
        scrollTrigger: {
          trigger: pinWrap,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: true,
          refreshPriority: 1,
          invalidateOnRefresh: true,
          start: "top top",
          end: () => `+=${Math.max(480, getTravelDistance())}`,
          onUpdate: (self) => {
            const p = clamp01(self.progress);
            pinWrap.style.setProperty("--timeline-progress", p.toFixed(4));
          },
        },
      });
    }, section);

    const resizeObserver = new ResizeObserver(() => {
      scheduleRefresh();
    });
    resizeObserver.observe(viewportEl);
    resizeObserver.observe(track);

    if (typeof document !== "undefined" && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        scheduleRefresh();
      });
    }

    return () => {
      window.clearTimeout(refreshTimer);
      resizeObserver.disconnect();
      ctx.revert();
    };
  }, [reducedMotion]);

  const handleStep = (delta: number) => {
    const nextIdx = Math.max(0, Math.min(TIMELINE_EVENTS.length - 1, selectedIndex + delta));
    setSelectedIndex(nextIdx);
    const viewport = trackViewportRef.current;
    if (reducedMotion && viewport) {
      const targetEl = viewport.querySelector<HTMLElement>(`[data-timeline-idx="${nextIdx}"]`);
      targetEl?.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
    }
  };

  const getToneClasses = (tone: TimelineEventItem["tone"]) => {
    if (tone === "safe") {
      return "border-safe/40 bg-safe/15 text-safe";
    }
    if (tone === "alert") {
      return "border-alert/40 bg-alert/15 text-alert";
    }
    return "border-electric/40 bg-electric/15 text-electric";
  };

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative scroll-mt-20"
    >
      {/* Unified #111111 backdrop slab behind KnightSparkleField (z-[18]) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-slate-surface"
      />

      {/* Dedicated non-conditional wrapper isolating GSAP .pin-spacer from React 19 */}
      <div className="relative">
        <div
          ref={pinTargetRef}
          className="relative z-[25] flex min-h-svh w-full flex-col justify-center overflow-x-clip py-20"
        >
          <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-14">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-electric">
                  06 / LIVE TIMELINE
                </span>
                <h2 className="mt-3 font-display text-4xl font-black uppercase tracking-[0.03em] text-white sm:text-5xl">
                  REAL-TIME PROTECTION FEED
                </h2>
                <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-copy sm:text-base">
                  Scrub across every SafeSearch blur, intercepted threat, proxy block, and time-limit
                  request flowing continuously from Knight Browser into the Parent Dashboard.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  disabled={selectedIndex === 0}
                  aria-label="Previous timeline event"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-card/85 text-white transition-colors hover:border-electric hover:text-electric disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="rounded-lg border border-white/10 bg-card/80 px-3 py-1.5 font-mono text-xs text-zinc-300">
                  {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                  {String(TIMELINE_EVENTS.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  disabled={selectedIndex === TIMELINE_EVENTS.length - 1}
                  aria-label="Next timeline event"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-card/85 text-white transition-colors hover:border-electric hover:text-electric disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* GPU-composited progress rail driven via --timeline-progress */}
            <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                style={{ transform: "scaleX(var(--timeline-progress, 0.16))" }}
                className="h-full w-full origin-left bg-electric"
              />
            </div>

            {/* Horizontal Scrub Track */}
            <div
              ref={trackViewportRef}
              className={`mt-8 ${reducedMotion ? "overflow-x-auto pb-4" : "overflow-x-clip"}`}
            >
              <div
                ref={trackRef}
                className="flex w-max flex-nowrap gap-5 will-change-transform"
              >
                {TIMELINE_EVENTS.map((event, idx) => {
                  const selected = idx === selectedIndex;
                  return (
                    <button
                      key={event.id}
                      type="button"
                      data-timeline-idx={idx}
                      aria-pressed={selected}
                      onClick={() => setSelectedIndex(idx)}
                      className={`group flex w-[300px] shrink-0 cursor-pointer flex-col justify-between rounded-2xl border p-6 text-left transition-colors sm:w-[360px] ${
                        selected
                          ? "border-electric/60 bg-card/95 shadow-[0_20px_50px_rgba(176,248,55,0.1)]"
                          : "border-white/12 bg-card/75 hover:border-white/30"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                            <Clock className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                            {event.time}
                          </span>
                          <span
                            className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${getToneClasses(event.tone)}`}
                          >
                            {event.status}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-wide text-white">
                          {event.title}
                        </h3>
                        <p className="mt-2 font-sans text-xs leading-relaxed text-copy sm:text-sm">
                          {event.detail}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px]">
                        <span className="truncate text-zinc-300">{event.domain}</span>
                        <span className="shrink-0 text-electric">{event.category}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Morph Conduit Handoff into #dashboard */}
            <div className="mt-10 flex flex-col items-center justify-center text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-electric/35 bg-card/90 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-electric">
                <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LIVE CARRIER HANDOFF &gt;&gt; 07 PARENT SYNC</span>
              </div>
              <div
                aria-hidden="true"
                className="relative mt-2 h-14 w-px overflow-hidden bg-white/15"
              >
                <span className="knight-carrier-beam absolute inset-x-0 top-0 h-8 w-px bg-electric shadow-[0_0_12px_#b0f837]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
