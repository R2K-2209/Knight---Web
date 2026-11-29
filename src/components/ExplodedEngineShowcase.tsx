"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layers, Lock, ShieldCheck } from "lucide-react";
import { PARENT_DASHBOARD_URL } from "@/config/knight";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import {
  clamp01,
  computeExplodedLayerTransform,
  placeNonOverlappingStamp,
  type StampPlacement,
} from "@/lib/scroll-math";
import {
  EngineWaveformCanvas,
  type EngineCategoryFilter,
} from "@/components/EngineWaveformCanvas";

type StackMode = "auto" | "exploded" | "collapsed";

interface StampItem extends StampPlacement {
  readonly label: string;
  readonly tone: "cyan" | "red" | "green";
}

const STAMP_DECK: readonly { label: string; tone: "cyan" | "red" | "green" }[] = [
  { label: "TRACKER STRIPPED", tone: "cyan" },
  { label: "IMAGE BLURRED", tone: "cyan" },
  { label: "PROXY BLOCKED", tone: "red" },
  { label: "AD REMOVED", tone: "green" },
  { label: "URL CLEANSED", tone: "cyan" },
  { label: "SAFE LOCKED", tone: "red" },
];

export function ExplodedEngineShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const layer0Ref = useRef<HTMLDivElement | null>(null);
  const layer1Ref = useRef<HTMLDivElement | null>(null);
  const layer2Ref = useRef<HTMLDivElement | null>(null);
  const layer3Ref = useRef<HTMLDivElement | null>(null);
  const peelTimersRef = useRef<number[]>([]);
  const isMountedRef = useRef(true);

  const reducedMotion = useReducedMotion();
  const [stackMode, setStackMode] = useState<StackMode>("auto");
  const [scrollExploded, setScrollExploded] = useState(false);
  const [blurActive, setBlurActive] = useState(true);
  const [preset, setPreset] = useState<"Moderate" | "Strict">("Strict");
  const [activeCategories, setActiveCategories] = useState<Record<EngineCategoryFilter, boolean>>({
    gambling: true,
    vpn: true,
    shorteners: true,
  });

  const [stamps, setStamps] = useState<StampItem[]>([]);
  const [peelingIds, setPeelingIds] = useState<Record<string, boolean>>({});

  const clearPeelTimers = useCallback(() => {
    for (const timer of peelTimersRef.current) {
      window.clearTimeout(timer);
    }
    peelTimersRef.current = [];
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      clearPeelTimers();
    };
  }, [clearPeelTimers]);

  const applyStackProgress = useCallback((progress: number) => {
    const clamped = clamp01(progress);
    stageRef.current?.style.setProperty("--engine-progress", clamped.toFixed(4));
    // Layer 3 is back browser base -> Layer 0 is frontmost holographic overlay
    const orderedRefs = [layer3Ref.current, layer2Ref.current, layer1Ref.current, layer0Ref.current];
    for (let idx = 0; idx < orderedRefs.length; idx += 1) {
      const el = orderedRefs[idx];
      if (!el) continue;
      const t = computeExplodedLayerTransform(idx, 4, clamped);
      el.style.transform = t.matrix3d;
      el.style.opacity = String(t.opacity);
    }
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) {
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
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "engine" } }),
          );
        },
        onEnterBack: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "engine" } }),
          );
        },
        onLeaveBack: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "shield" } }),
          );
        },
        onLeave: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: null } }),
          );
        },
      });

      if (reducedMotion) {
        stage.style.opacity = "1";
        stage.style.transform = "none";
      } else {
        ScrollTrigger.create({
          trigger: section,
          start: "top 88%",
          end: "top 14%",
          scrub: true,
          onUpdate: (self) => {
            const enter = clamp01(self.progress);
            const ease = 1 - (1 - enter) * (1 - enter);
            const opacity = 0.04 + ease * 0.96;
            const y = (1 - ease) * 44;
            const scale = 0.94 + ease * 0.06;
            stage.style.opacity = String(opacity.toFixed(3));
            stage.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
          },
        });
      }

      if (stackMode === "exploded") {
        applyStackProgress(1);
        return;
      }

      if (stackMode === "collapsed") {
        applyStackProgress(0);
        return;
      }

      if (reducedMotion) {
        applyStackProgress(0.95);
        return;
      }

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = clamp01(self.progress);
          applyStackProgress(p);
          const overHalf = p >= 0.35;
          setScrollExploded((prev) => (prev === overHalf ? prev : overHalf));
        },
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, [stackMode, reducedMotion, applyStackProgress]);

  const toggleCategory = (key: EngineCategoryFilter) => {
    setActiveCategories((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const triggerPeelClear = useCallback(() => {
    if (stamps.length === 0) {
      return;
    }
    clearPeelTimers();

    if (reducedMotion) {
      setStamps([]);
      setPeelingIds({});
      return;
    }

    const reverseOrder = [...stamps].reverse();
    reverseOrder.forEach((stamp, reverseIdx) => {
      const tStart = window.setTimeout(() => {
        if (!isMountedRef.current) return;
        setPeelingIds((prev) => ({ ...prev, [stamp.id]: true }));
      }, reverseIdx * 55);
      peelTimersRef.current.push(tStart);
    });

    const totalDelay = reverseOrder.length * 55 + 220;
    const tDone = window.setTimeout(() => {
      if (!isMountedRef.current) return;
      setStamps([]);
      setPeelingIds({});
    }, totalDelay);
    peelTimersRef.current.push(tDone);
  }, [stamps, reducedMotion, clearPeelTimers]);

  const handleDropThreat = () => {
    if (Object.keys(peelingIds).length > 0) {
      return;
    }
    if (stamps.length >= STAMP_DECK.length) {
      triggerPeelClear();
      return;
    }

    const index = stamps.length;
    const deckEntry = STAMP_DECK[index];
    const placement = placeNonOverlappingStamp(index, stamps, {
      minX: 16,
      maxX: 84,
      minY: 18,
      maxY: 82,
      minDist: 18,
    });
    const nextStamp: StampItem = {
      ...placement,
      label: deckEntry.label,
      tone: deckEntry.tone,
    };

    setStamps((prev) => [...prev, nextStamp]);
  };

  const handleStageClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (!target) {
      return;
    }
    if (target.closest("button, a")) {
      return;
    }
    handleDropThreat();
  };

  const activeCategoryCount =
    Number(activeCategories.gambling) +
    Number(activeCategories.vpn) +
    Number(activeCategories.shorteners);

  const isExpanded = stackMode === "exploded" || (stackMode === "auto" && scrollExploded);

  return (
    <section
      id="engine"
      ref={sectionRef}
      className="relative min-h-[155svh] scroll-mt-20"
    >
      {/* Seamless flat #111111 backdrop slab matching #shield above (zero seam cut) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-slate-surface"
      />

      <div
        ref={stageRef}
        data-stack-mode={stackMode}
        className="sticky top-0 z-[25] flex min-h-svh items-start overflow-hidden px-4 pt-20 pb-24 will-change-transform sm:items-center sm:px-6 sm:pt-20 sm:pb-16 lg:px-14"
      >
        <div className="mx-auto grid w-full max-w-[1400px] items-center gap-10 lg:grid-cols-[1.32fr_0.68fr] lg:gap-12">
          {/* Left 70%: Medal.tv #edit Style Overlapping Translucent 3D Glass Sheets */}
          <div
            onClick={handleStageClick}
            className="knight-engine-viewport relative flex cursor-pointer items-center justify-center py-6 sm:py-8"
          >
            <div className="knight-engine-stage pointer-events-none relative aspect-[16/10] w-[86%] max-w-[660px] origin-center scale-[0.75] sm:w-full sm:scale-100">
              {/* SHEET 01 (Deepest Back): Rich Dark Knight Browser Core Window */}
              <div
                ref={layer0Ref}
                className="knight-engine-layer pointer-events-none absolute inset-0 rounded-xl border border-white/25 bg-[#0d111a]/95 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
              >
                <span className="absolute -top-6 left-2 whitespace-nowrap rounded bg-electric px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-obsidian sm:text-[10px]">
                  01 CORE
                </span>

                {/* Browser Top Bar */}
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-300">
                    <span className="h-2.5 w-2.5 rounded-full bg-safe" />
                    <span>knight-browser://safe-session</span>
                  </div>
                  <span className="rounded bg-safe/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-safe">
                    SafeSearch ON
                  </span>
                </div>

                {/* Inner Browser Cosmic Preview + Activity Filmstrip */}
                <div className="relative h-[calc(100%-42px)] overflow-hidden p-4">
                  <div className="grid h-[74%] grid-cols-3 gap-3">
                    <div
                      className={`col-span-2 flex flex-col justify-between rounded-lg bg-gradient-to-br from-sky-500/25 via-slate-900 to-obsidian p-4 transition-[filter] duration-200 ${
                        blurActive ? "blur-[8px]" : "blur-none"
                      }`}
                    >
                      <span className="w-fit rounded bg-alert/80 px-2 py-0.5 font-mono text-[9px] uppercase text-white">
                        UNFILTERED MEDIA
                      </span>
                      <p className="font-mono text-xs text-zinc-200">
                        {blurActive
                          ? "Sensitive imagery & keywords obfuscated automatically"
                          : "Unfiltered imagery visible while blur preview paused"}
                      </p>
                    </div>
                    <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.04] p-3">
                      <span className="font-mono text-[10px] text-electric">ZERO ADD-ONS</span>
                      <div className="font-pixel text-2xl text-white">0</div>
                      <span className="font-mono text-[10px] text-zinc-400">
                        Ads · Trackers
                      </span>
                    </div>
                  </div>

                  {/* Bottom Filmstrip Timeline Bar (like Medal's #edit filmstrip) */}
                  <div className="mt-3 flex h-12 items-center gap-1 rounded-md border border-white/15 bg-obsidian/90 px-2">
                    {Array.from({ length: 8 }).map((_, idx) => (
                      <div
                        key={idx}
                        className={`h-8 flex-1 rounded-sm ${
                          idx === 3 || idx === 4
                            ? "border border-electric bg-electric/20"
                            : "bg-white/[0.06]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* SHEET 02 (Floating Translucent Glass): Live Transparent Oscilloscope + Toggles */}
              <div
                ref={layer1Ref}
                className="knight-engine-layer pointer-events-none absolute inset-0 rounded-xl border border-white/25 bg-white/[0.025] backdrop-blur-[1px]"
              >
                <span className="absolute -top-6 left-[78px] whitespace-nowrap font-mono text-[9px] uppercase tracking-widest text-zinc-300 sm:left-[90px] sm:text-[10px]">
                  02 SHIELD
                </span>

                {/* Clickable Filter Pills Floating Inside Transparent Sheet */}
                <div className="pointer-events-auto absolute top-3.5 right-3.5 z-20 flex flex-wrap gap-1.5 sm:top-4 sm:right-4">
                  {(
                    [
                      ["gambling", "Gambling"],
                      ["vpn", "VPN & Proxy"],
                      ["shorteners", "URL Shorteners"],
                    ] as const
                  ).map(([key, label]) => {
                    const active = activeCategories[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={active}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCategory(key);
                        }}
                        className={`pointer-events-auto cursor-pointer rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                          active
                            ? "border-electric bg-electric/20 text-electric"
                            : "border-white/20 bg-obsidian/70 text-zinc-400 hover:text-white"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                {/* Live Transparent 3-Channel Waveform Drawn Across the Glass */}
                <div className="pointer-events-none absolute inset-x-4 top-12 bottom-10">
                  <EngineWaveformCanvas
                    activeCategories={activeCategories}
                    preset={preset}
                    blurActive={blurActive}
                  />
                </div>
              </div>

              {/* SHEET 03 (Floating Translucent Glass): Interactive Blur Reticle & Clickable Stamps */}
              <div
                ref={layer2Ref}
                className="knight-engine-layer pointer-events-none absolute inset-0 rounded-xl border border-white/25 bg-white/[0.015]"
              >
                <span className="absolute -top-6 left-[156px] whitespace-nowrap font-mono text-[9px] uppercase tracking-widest text-zinc-300 sm:left-[186px] sm:text-[10px]">
                  03 LIVE BLUR
                </span>

                {/* Interactive Bounding-Box Blur Control Floating Like Medal's Sticker Box */}
                <button
                  type="button"
                  aria-pressed={blurActive}
                  onClick={(e) => {
                    e.stopPropagation();
                    setBlurActive((prev) => !prev);
                  }}
                  className="pointer-events-auto absolute top-[34%] left-[12%] z-20 cursor-pointer border border-white/75 bg-obsidian/45 px-4 py-2.5 text-left backdrop-blur-sm transition-colors hover:border-electric"
                >
                  <span className="absolute -top-1 -left-1 h-2 w-2 bg-white" />
                  <span className="absolute -top-1 -right-1 h-2 w-2 bg-white" />
                  <span className="absolute -bottom-1 -left-1 h-2 w-2 bg-white" />
                  <span className="absolute -bottom-1 -right-1 h-2 w-2 bg-white" />
                  <div className="font-mono text-[10px] uppercase tracking-widest text-electric">
                    {blurActive ? "CONTENT BLURRED" : "BLUR PAUSED"}
                  </div>
                  <div className="mt-0.5 font-sans text-xs font-semibold text-white">
                    Click to toggle live blur
                  </div>
                </button>

                {/* Collision-Safe Threat Stamps Dropped on Click */}
                <div aria-live="polite" className="pointer-events-none absolute inset-0">
                  {stamps.map((stamp) => {
                    const isPeeling = Boolean(peelingIds[stamp.id]);
                    const toneClasses =
                      stamp.tone === "red"
                        ? "border-alert bg-obsidian/95 text-alert shadow-[0_0_24px_rgba(255,66,40,0.45)]"
                        : stamp.tone === "green"
                          ? "border-safe bg-obsidian/95 text-safe shadow-[0_0_24px_rgba(34,197,94,0.4)]"
                          : "border-electric bg-obsidian/95 text-electric shadow-[0_0_24px_rgba(56,249,255,0.45)]";

                    const animClass = reducedMotion
                      ? ""
                      : isPeeling
                        ? "knight-stamp-peel"
                        : "knight-stamp-in";

                    return (
                      <div
                        key={stamp.id}
                        style={{
                          left: `${stamp.xPct}%`,
                          top: `${stamp.yPct}%`,
                          transform: `translate(-50%, -50%) rotate(${stamp.rotateDeg}deg)`,
                        }}
                        className="pointer-events-none absolute z-30"
                      >
                        <span
                          className={`inline-block rounded border-2 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] whitespace-nowrap ${toneClasses} ${animClass}`}
                        >
                          {stamp.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SHEET 04 (Front-Most Translucent Glass): Parent Sync + Policy Preset */}
              <div
                ref={layer3Ref}
                className="knight-engine-layer pointer-events-none absolute inset-0 rounded-xl border border-white/30 bg-white/[0.02]"
              >
                <span className="absolute -top-6 left-[246px] whitespace-nowrap font-mono text-[9px] uppercase tracking-widest text-zinc-200 sm:left-[294px] sm:text-[10px]">
                  04 PARENT SYNC
                </span>

                {/* Bottom-Right Floating Telemetry & Interactive Preset Switch */}
                <div className="pointer-events-auto absolute right-3 bottom-4 z-20 flex flex-col items-end gap-2 sm:right-5 sm:bottom-6">
                  <div className="font-display text-sm font-bold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-2xl">
                    {activeCategoryCount === 3 ? "always protected..." : "custom shield..."}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <a
                      href={PARENT_DASHBOARD_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="pointer-events-auto rounded border border-white/20 bg-obsidian/80 px-2.5 py-1 font-mono text-[10px] text-safe hover:border-electric hover:text-electric"
                    >
                      Sync: Live
                    </a>
                    {(["Moderate", "Strict"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        aria-pressed={preset === mode}
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreset(mode);
                        }}
                        className={`pointer-events-auto cursor-pointer rounded border px-2.5 py-1 font-mono text-[10px] uppercase transition-colors ${
                          preset === mode
                            ? "border-electric bg-electric text-obsidian font-semibold"
                            : "border-white/25 bg-obsidian/80 text-zinc-300 hover:text-white"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                <span className="absolute bottom-3 left-4 font-mono text-[9px] tracking-widest text-zinc-400 sm:left-5">
                  X 0.81 · Y 0.46 · SAFE 1.00
                </span>
              </div>
            </div>
          </div>

          {/* Right 30%: Pure Minimal Copy Column Matching Medal.tv #edit */}
          <div className="relative z-10 text-left">
            <div className="mb-4 flex items-center gap-2.5 text-zinc-500">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-white/15 bg-white/5">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs tracking-tighter text-white/50">&gt;&gt;</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-white text-obsidian">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-white/15 bg-white/5">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            <h2 className="font-display text-4xl font-black uppercase tracking-[0.03em] text-white sm:text-5xl lg:text-6xl">
              ENGINE
            </h2>
            <p className="mt-3 max-w-sm font-mono text-xs uppercase leading-relaxed tracking-[0.12em] text-zinc-400">
              BUILT-IN SHIELD. STRIP TRACKERS, BLUR PAGES, AND BLOCK THREATS WITH ZERO ADD-ONS.
            </p>

            {/* Quiet Inline Interactive Actions (No Heavy Toolbar!) */}
            <div className="mt-6 flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setStackMode(isExpanded ? "collapsed" : "exploded");
                }}
                className="cursor-pointer text-electric underline decoration-electric/40 underline-offset-4 hover:decoration-electric"
              >
                {isExpanded ? "Collapse Layers" : "Explode Layers"}
              </button>
              <span aria-hidden="true" className="text-zinc-700">
                /
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDropThreat();
                }}
                className="cursor-pointer text-zinc-300 underline decoration-white/25 underline-offset-4 hover:text-white"
              >
                {stamps.length >= 6 ? "Peel Stamps" : `Test Threat (${stamps.length}/6)`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
