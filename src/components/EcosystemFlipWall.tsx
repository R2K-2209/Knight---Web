"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RotateCw, ShieldCheck } from "lucide-react";
import { EcosystemAppLogo } from "@/components/EcosystemLogos";
import {
  ECOSYSTEM_ROWS,
  computeEcosystemRowOffset,
  type EcosystemCardItem,
  type ShowcaseTone,
} from "@/lib/phase3-showcase";
import { clamp01 } from "@/lib/scroll-math";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const MARQUEE_COPIES = [0, 1, 2] as const;
const ROW_DURATIONS_SEC = [66, 72, 76, 64] as const;
const ROW_PAUSE_DELAY_MS = 90;
const HOVER_DWELL_MS = 500;

interface TileFocusTarget {
  key: string;
  rowIndex: number;
}

export function EcosystemFlipWall() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wallRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pauseTimerRef = useRef<number | null>(null);
  const dwellTimerRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [chargingTile, setChargingTile] = useState<TileFocusTarget | null>(null);
  const [pausedRowIndex, setPausedRowIndex] = useState<number | null>(null);
  const [activeHeroTile, setActiveHeroTile] = useState<TileFocusTarget | null>(null);

  const allCardIds = useMemo(
    () => ECOSYSTEM_ROWS.flatMap((row) => row.map((item) => item.id)),
    [],
  );

  const flippedCount = allCardIds.filter((id) => Boolean(flippedIds[id])).length;
  const allFlipped = flippedCount === allCardIds.length;

  const clearHoverTimers = useCallback(() => {
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
    if (dwellTimerRef.current !== null) {
      window.clearTimeout(dwellTimerRef.current);
      dwellTimerRef.current = null;
    }
  }, []);

  const resetHoverState = useCallback(() => {
    clearHoverTimers();
    setChargingTile(null);
    setPausedRowIndex(null);
    setActiveHeroTile(null);
  }, [clearHoverTimers]);

  const handleTileMouseEnter = useCallback(
    (key: string, rowIndex: number) => {
      clearHoverTimers();
      setChargingTile({ key, rowIndex });

      pauseTimerRef.current = window.setTimeout(() => {
        setPausedRowIndex(rowIndex);
      }, ROW_PAUSE_DELAY_MS);

      dwellTimerRef.current = window.setTimeout(() => {
        setPausedRowIndex(rowIndex);
        setActiveHeroTile({ key, rowIndex });
      }, HOVER_DWELL_MS);
    },
    [clearHoverTimers],
  );

  const handleTileFocus = useCallback(
    (key: string, rowIndex: number) => {
      clearHoverTimers();
      setChargingTile(null);
      setPausedRowIndex(rowIndex);
      setActiveHeroTile({ key, rowIndex });
    },
    [clearHoverTimers],
  );

  useEffect(() => {
    return () => clearHoverTimers();
  }, [clearHoverTimers]);

  useEffect(() => {
    if (!chargingTile && !activeHeroTile) return;

    const handleScrollAbort = () => {
      resetHoverState();
    };

    window.addEventListener("wheel", handleScrollAbort, { passive: true });
    window.addEventListener("touchmove", handleScrollAbort, { passive: true });
    return () => {
      window.removeEventListener("wheel", handleScrollAbort);
      window.removeEventListener("touchmove", handleScrollAbort);
    };
  }, [chargingTile, activeHeroTile, resetHoverState]);

  useEffect(() => {
    const section = sectionRef.current;
    const wall = wallRef.current;
    if (!section || !wall) return;

    gsap.registerPlugin(ScrollTrigger);

    const supportsViewTimeline =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline", "view()");

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 62%",
        end: "bottom 38%",
        onEnter: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "ecosystem" } }),
          );
        },
        onEnterBack: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "ecosystem" } }),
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

      if (reducedMotion || supportsViewTimeline) {
        return;
      }

      gsap.fromTo(
        wall,
        { opacity: 0.16, rotateY: 180, scale: 0.94, transformPerspective: 1400 },
        {
          opacity: 1,
          rotateY: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 90%",
            end: "top 34%",
            scrub: true,
          },
        },
      );

      ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          const p = clamp01(self.progress);
          rowRefs.current.forEach((rowEl, rowIdx) => {
            if (!rowEl) return;
            const shiftPx = computeEcosystemRowOffset(rowIdx, p, 36);
            rowEl.style.setProperty("--eco-shift", `${shiftPx}px`);
          });
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleAllCards = () => {
    if (allFlipped) {
      setFlippedIds({});
      return;
    }
    const next: Record<string, boolean> = {};
    for (const id of allCardIds) {
      next[id] = true;
    }
    setFlippedIds(next);
  };

  const getToneBadgeClasses = (tone: EcosystemCardItem["tone"]) => {
    if (tone === "safe") {
      return "border-safe/35 bg-safe/15 text-safe";
    }
    if (tone === "alert") {
      return "border-alert/35 bg-alert/15 text-alert";
    }
    return "border-electric/35 bg-electric/15 text-electric";
  };

  const getHeroAuraClasses = (tone: ShowcaseTone) => {
    if (tone === "alert") {
      return {
        outer:
          "bg-[radial-gradient(circle,rgba(255,66,40,0.48)_0%,rgba(255,66,40,0.16)_52%,transparent_76%)]",
        borderGlow: "border-alert/75 shadow-[0_24px_64px_rgba(255,66,40,0.34)]",
        accentText: "text-alert",
        dwellBar: "bg-alert",
      };
    }
    if (tone === "safe") {
      return {
        outer:
          "bg-[radial-gradient(circle,rgba(34,197,94,0.44)_0%,rgba(176,248,55,0.18)_52%,transparent_76%)]",
        borderGlow: "border-safe/75 shadow-[0_24px_64px_rgba(34,197,94,0.32)]",
        accentText: "text-safe",
        dwellBar: "bg-safe",
      };
    }
    return {
      outer:
        "bg-[radial-gradient(circle,rgba(176,248,55,0.52)_0%,rgba(176,248,55,0.20)_52%,transparent_76%)]",
      borderGlow: "border-electric/75 shadow-[0_24px_68px_rgba(176,248,55,0.38)]",
      accentText: "text-electric",
      dwellBar: "bg-electric",
    };
  };

  const hasHeroActive = activeHeroTile !== null;

  return (
    <section
      id="ecosystem"
      ref={sectionRef}
      className="relative scroll-mt-0 overflow-x-clip pt-24 pb-24 sm:pt-28 sm:pb-28"
    >
      {/* Unified #111111 slab behind KnightSparkleField (z-[18]) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-slate-surface"
      />

      {/* Ambient focus dim overlay when any Hero tile finishes 0.5s dwell or receives click/focus */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[22] bg-obsidian/45 backdrop-blur-[2px] transition-opacity duration-300 ${
          hasHeroActive ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="relative z-[25] w-full">
        {/* Spacious Header cleanly positioned below fixed top navbar */}
        <div
          className={`mx-auto flex w-full max-w-[1440px] flex-wrap items-end justify-between gap-6 px-6 transition-[filter,opacity] duration-300 ease-out lg:px-14 ${
            hasHeroActive ? "opacity-40 blur-[2.5px]" : "opacity-100 blur-0"
          }`}
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-electric">
              04 / ECOSYSTEM
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-black uppercase tracking-[0.03em] text-white sm:text-4xl">
              CURATED &amp; MANAGED WEB APPS
            </h2>
            <p className="mt-2 font-sans text-sm leading-relaxed text-copy sm:text-[15px]">
              Search, coding, streaming, and messaging apps run under Knight&apos;s built-in
              SafeSearch, ad-stripping, and time-budget rules. Hold pointer ~0.5s or click any
              tile to flip 180°.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAllCards}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-electric/40 bg-card/85 px-4 py-2 font-mono text-xs uppercase tracking-wider text-electric transition-colors hover:bg-electric hover:text-obsidian"
          >
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{allFlipped ? "Reset Flip Wall" : "Flip All Rules (180°)"}</span>
          </button>
        </div>

        {/* Unified 4-row Marquee Wall with identical spacing between all rows */}
        <div
          ref={wallRef}
          className={`mt-7 flex flex-col gap-4 sm:mt-8 sm:gap-5 ${
            reducedMotion ? "" : "knight-view-flip-enter"
          }`}
        >
          {ECOSYSTEM_ROWS.map((rowItems, rowIndex) => {
            const isRowPaused = pausedRowIndex === rowIndex || activeHeroTile?.rowIndex === rowIndex;
            const isRowHero = activeHeroTile?.rowIndex === rowIndex;
            const driftClass =
              reducedMotion
                ? ""
                : rowIndex % 2 === 0
                  ? "knight-eco-row-left"
                  : "knight-eco-row-right";
            const marqueeClass =
              reducedMotion
                ? "flex flex-wrap justify-center gap-y-5"
                : rowIndex % 2 === 0
                  ? "knight-marquee-track-left flex w-max flex-nowrap"
                  : "knight-marquee-track-right flex w-max flex-nowrap";

            const copiesToRender = reducedMotion ? ([0] as const) : MARQUEE_COPIES;

            return (
              <div
                key={rowIndex}
                className={`relative transition-[z-index] ${isRowHero ? "z-40" : "z-10"}`}
              >
                <div
                  ref={(el) => {
                    rowRefs.current[rowIndex] = el;
                  }}
                  className={`knight-eco-row-fallback will-change-transform ${driftClass}`}
                >
                  <div
                    style={
                      {
                        "--marquee-duration": `${ROW_DURATIONS_SEC[rowIndex % ROW_DURATIONS_SEC.length]}s`,
                        animationPlayState: isRowPaused ? "paused" : "running",
                      } as CSSProperties
                    }
                    className={marqueeClass}
                  >
                    {copiesToRender.map((copyIdx) =>
                      rowItems.map((item) => {
                        const tileKey = `${rowIndex}-${copyIdx}-${item.id}`;
                        const isHeroTile = activeHeroTile?.key === tileKey;
                        const isChargingTile = chargingTile?.key === tileKey && !isHeroTile;
                        const isDimmed = hasHeroActive && !isHeroTile;
                        const isFlipped = isHeroTile || Boolean(flippedIds[item.id]);
                        const aura = getHeroAuraClasses(item.tone);

                        return (
                          <div
                            key={tileKey}
                            onMouseEnter={() => handleTileMouseEnter(tileKey, rowIndex)}
                            onMouseLeave={resetHoverState}
                            className={`knight-flip-scene relative shrink-0 pr-5 transition-[filter,opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:pr-6 ${
                              isHeroTile
                                ? "z-50 -translate-y-1 scale-[1.08] opacity-100 blur-0"
                                : isDimmed
                                  ? "z-0 scale-[0.98] opacity-40 blur-[2.5px]"
                                  : "z-10 scale-100 opacity-100 blur-0"
                            }`}
                          >
                            {/* Large radial background glow illuminating only the activated Hero tile */}
                            <span
                              aria-hidden="true"
                              className={`pointer-events-none absolute -inset-8 -z-10 rounded-[32px] blur-2xl transition-[opacity,transform] duration-300 ease-out ${
                                aura.outer
                              } ${isHeroTile ? "scale-105 opacity-95" : "scale-75 opacity-0"}`}
                            />

                            <button
                              type="button"
                              aria-pressed={isFlipped}
                              onFocus={() => handleTileFocus(tileKey, rowIndex)}
                              onBlur={resetHoverState}
                              onClick={() => toggleCard(item.id)}
                              className={`knight-flip-card relative h-[136px] w-[280px] cursor-pointer rounded-2xl text-left sm:h-[144px] sm:w-[308px] ${
                                isFlipped ? "is-flipped" : ""
                              }`}
                            >
                              {/* Front Face */}
                              <span
                                className={`knight-flip-face absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border bg-card/90 px-4 py-3.5 backdrop-blur-sm transition-colors duration-200 ${
                                  isChargingTile ? "border-white/30 bg-card" : "border-white/12"
                                }`}
                              >
                                <span className="flex items-center justify-between gap-2">
                                  <span className="truncate font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                                    {item.category}
                                  </span>
                                  <span
                                    className={`shrink-0 rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${getToneBadgeClasses(item.tone)}`}
                                  >
                                    {item.statusLabel}
                                  </span>
                                </span>

                                <span className="flex items-center gap-4">
                                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] sm:h-16 sm:w-16">
                                    <EcosystemAppLogo
                                      id={item.id}
                                      className="h-10 w-10 sm:h-11 sm:w-11"
                                    />
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="block truncate font-display text-base font-bold uppercase tracking-wide text-white sm:text-[17px]">
                                      {item.name}
                                    </span>
                                    <span className="mt-0.5 block truncate font-mono text-[11px] text-zinc-400">
                                      {item.domain}
                                    </span>
                                  </span>
                                </span>

                                {/* 0.5s hover dwell indicator preventing accidental flips */}
                                {isChargingTile ? (
                                  <span
                                    key={`dwell-${tileKey}`}
                                    aria-hidden="true"
                                    style={
                                      { "--dwell-duration": `${HOVER_DWELL_MS}ms` } as CSSProperties
                                    }
                                    className={`knight-dwell-bar pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] opacity-85 ${aura.dwellBar}`}
                                  />
                                ) : null}
                              </span>

                              {/* Back Face (Smooth 180° Flipped Policy View) */}
                              <span
                                className={`knight-flip-face knight-flip-face-back absolute inset-0 flex flex-col justify-between rounded-2xl border bg-[#0f140d]/95 px-4 py-3.5 backdrop-blur-md ${
                                  isHeroTile
                                    ? aura.borderGlow
                                    : "border-electric/45 shadow-[0_12px_36px_rgba(176,248,55,0.14)]"
                                }`}
                              >
                                <span className="flex items-center justify-between gap-2">
                                  <span className="inline-flex min-w-0 items-center gap-2 font-mono text-[10.5px] uppercase tracking-wider text-zinc-100">
                                    <EcosystemAppLogo id={item.id} className="h-6 w-6 shrink-0" />
                                    <span className="truncate font-semibold">{item.name}</span>
                                  </span>
                                  <span
                                    className={`inline-flex shrink-0 items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[9.5px] uppercase ${getToneBadgeClasses(item.tone)}`}
                                  >
                                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                                    {item.statusLabel}
                                  </span>
                                </span>

                                <span className="line-clamp-3 font-sans text-xs leading-relaxed text-zinc-100">
                                  {item.backRule}
                                </span>

                                <span
                                  className={`flex items-center justify-between font-mono text-[9.5px] uppercase tracking-wider ${
                                    isHeroTile ? aura.accentText : "text-electric/80"
                                  }`}
                                >
                                  <span className="truncate">{item.domain}</span>
                                  <span className="shrink-0">KNIGHT RULE</span>
                                </span>
                              </span>
                            </button>
                          </div>
                        );
                      }),
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
