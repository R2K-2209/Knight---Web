"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layers, Lock, ShieldCheck } from "lucide-react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { clamp01 } from "@/lib/scroll-math";
import { DEFAULT_THREAT_SPEC, type ThreatVideoSpec } from "@/lib/threat-videos";
import { ThreatVideoCanvas } from "@/components/ThreatVideoCanvas";

type PreviewMode = "auto" | "clear";

export function ScrollLockShield() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const leftColRef = useRef<HTMLDivElement | null>(null);
  const cardWrapRef = useRef<HTMLDivElement | null>(null);
  const shieldActiveRef = useRef(false);
  const reducedMotion = useReducedMotion();
  const [previewMode, setPreviewMode] = useState<PreviewMode>("auto");
  const [activeThreat, setActiveThreat] = useState<ThreatVideoSpec>(DEFAULT_THREAT_SPEC);
  const [measuredAspect, setMeasuredAspect] = useState<number | null>(null);
  const [shieldActive, setShieldActive] = useState(false);

  useEffect(() => {
    const onThreatSelected = (event: Event) => {
      const detail = (event as CustomEvent<ThreatVideoSpec>).detail;
      if (detail) {
        setActiveThreat(detail);
        setMeasuredAspect(null);
        setPreviewMode("auto");
      }
    };
    window.addEventListener("knight:selected-threat", onThreatSelected);
    return () => window.removeEventListener("knight:selected-threat", onThreatSelected);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const leftCol = leftColRef.current;
    const cardWrap = cardWrapRef.current;
    if (!section || !stage) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 18%",
        end: "bottom 75%",
        onEnter: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "shield" } }),
          );
        },
        onEnterBack: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "shield" } }),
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
        shieldActiveRef.current = true;
        setShieldActive(true);
        stage.style.opacity = "1";
        stage.style.pointerEvents = "auto";
        stage.style.setProperty("--shield-progress", "1");
        if (leftCol) {
          leftCol.style.opacity = "1";
          leftCol.style.transform = "none";
        }
        if (cardWrap) {
          cardWrap.style.opacity = "1";
          cardWrap.style.transform = "none";
        }
        return;
      }

      ScrollTrigger.create({
        trigger: section,
        start: "top 65%",
        end: "bottom 15%",
        onEnter: () => {
          if (!shieldActiveRef.current) {
            shieldActiveRef.current = true;
            setShieldActive(true);
          }
        },
        onEnterBack: () => {
          if (!shieldActiveRef.current) {
            shieldActiveRef.current = true;
            setShieldActive(true);
          }
        },
        onLeave: () => {
          if (shieldActiveRef.current) {
            shieldActiveRef.current = false;
            setShieldActive(false);
          }
        },
        onLeaveBack: () => {
          if (shieldActiveRef.current) {
            shieldActiveRef.current = false;
            setShieldActive(false);
          }
        },
      });

      // Reveal stage right when Hero wave finishes & handoff docks, then blur & smoothly recede before #engine
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = clamp01(self.progress);

          // Smooth S-curve blur sweeps cleanly over the docked Mac viewport
          const linearT = clamp01((p - 0.08) / 0.48);
          const blurFactor = linearT * linearT * (3 - 2 * linearT);
          stage.style.setProperty("--shield-progress", blurFactor.toFixed(4));

          // Left headline + trace glide in gracefully right after Hero wave clears
          if (leftCol) {
            const leftAlpha = clamp01(p / 0.18);
            const leftY = (1 - leftAlpha) * 20;
            leftCol.style.opacity = String(leftAlpha.toFixed(3));
            leftCol.style.transform = `translate3d(0, ${leftY.toFixed(1)}px, 0)`;
          }

          // Smooth exit dissolve into #engine (zero hard line or card collision)
          const exitFactor = clamp01((p - 0.74) / 0.26);
          const exitScale = 1 - exitFactor * 0.05;
          const exitY = -exitFactor * 36;
          const exitOpacity = 1 - exitFactor * 0.92;
          stage.style.opacity = String(exitOpacity.toFixed(3));
          stage.style.pointerEvents = exitFactor > 0.85 ? "none" : "auto";
          stage.style.transform = `translate3d(0, ${exitY.toFixed(1)}px, 0) scale(${exitScale.toFixed(4)})`;
        },
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  const canToggleBlur = Boolean(activeThreat.interactiveBlurToggle);
  const toggleInteractiveCard = () => {
    if (!canToggleBlur) return;
    setPreviewMode((prev) => (prev === "clear" ? "auto" : "clear"));
  };

  const isCompleteBlur = activeThreat.blurMode === "complete";
  const stageStyle =
    !canToggleBlur || previewMode === "auto"
      ? undefined
      : ({ "--shield-factor": "0" } as CSSProperties);

  return (
    <section
      id="shield"
      ref={sectionRef}
      className={reducedMotion ? "relative min-h-svh scroll-mt-0" : "relative -mt-[100svh] min-h-[182svh] scroll-mt-0"}
    >
      {/* Flat unified Medal #111111 backdrop (zero seam into #engine) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-slate-surface"
      />

      {/* Sticky UI Stage sitting cleanly above shared fixed pointer mist layer (z-[18]) */}
      <div
        id="shield-stage"
        ref={stageRef}
        style={stageStyle}
        className="sticky top-0 z-[25] flex min-h-svh items-start overflow-hidden px-6 pt-24 pb-24 will-change-transform sm:items-center sm:py-20 lg:px-14"
      >
        {/* Subtle left hairline PCB trace in Medal #b0f837 lime */}
        <svg
          viewBox="0 0 600 60"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute top-[26%] left-0 h-14 w-[420px] text-white/20"
        >
          <path d="M0 16H140L164 40H310" stroke="currentColor" strokeWidth="1" />
          <path
            d="M0 16H140L164 40H310"
            stroke="#b0f837"
            strokeWidth="1.5"
            className="knight-pcb-trace"
          />
          <rect x="310" y="37" width="6" height="6" stroke="#b0f837" strokeWidth="1.2" />
        </svg>

        <div className="mx-auto grid w-full max-w-[1380px] items-center gap-12 lg:grid-cols-[0.82fr_1.18fr]">
          {/* Left Column: Clean #111111 Void + Step Icons + Monumental Headline */}
          <div ref={leftColRef} className="relative z-10 text-left will-change-transform">
            <div className="mb-4 flex items-center gap-2.5 text-zinc-500">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-white text-obsidian">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs tracking-tighter text-white/50">&gt;&gt;</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-white/15 bg-white/5">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-white/15 bg-white/5">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            <h2 className="font-display text-4xl font-black uppercase tracking-[0.03em] text-white sm:text-5xl lg:text-6xl">
              SHIELD
            </h2>
            <p className="mt-3 max-w-md font-mono text-xs uppercase leading-relaxed tracking-[0.12em] text-copy">
              DANGEROUS DOMAINS BLOCKED FROM SEARCH &amp; URLS. UNWANTED MEDIA BLURRED LIVE.
            </p>
          </div>

          {/* Right Column: Huge Angled 3D Mac Frame Framed by Floating Corner Brackets */}
          <div ref={cardWrapRef} className="relative flex items-center justify-center will-change-transform">
            <div
              id="shield-card-anchor"
              role={canToggleBlur ? "button" : undefined}
              tabIndex={canToggleBlur ? 0 : undefined}
              onClick={canToggleBlur ? toggleInteractiveCard : undefined}
              onKeyDown={
                canToggleBlur
                  ? (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleInteractiveCard();
                      }
                    }
                  : undefined
              }
              aria-label={canToggleBlur ? "Toggle Knight blur preview" : undefined}
              style={{
                transform:
                  "perspective(1350px) rotateY(calc(-14deg + var(--shield-factor, var(--shield-progress, 0)) * 4deg)) rotateX(calc(5deg - var(--shield-factor, var(--shield-progress, 0)) * 2deg)) scale(calc(0.92 + var(--shield-factor, var(--shield-progress, 0)) * 0.08))",
              }}
              className={`group relative w-full max-w-[740px] select-none ${
                canToggleBlur ? "cursor-pointer" : "cursor-default"
              }`}
            >
              {/* Floating Corner Reticle Brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -left-4 h-7 w-7 border-t-2 border-l-2 border-white/50 transition-colors group-hover:border-electric"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -right-4 h-7 w-7 border-t-2 border-r-2 border-white/50 transition-colors group-hover:border-electric"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -left-4 h-7 w-7 border-b-2 border-l-2 border-white/50 transition-colors group-hover:border-electric"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -right-4 h-7 w-7 border-b-2 border-r-2 border-white/50 transition-colors group-hover:border-electric"
              />

              {/* Outer Mac Browser Window with Exact 16:9 Screen & Compact Bottom Reason Bar */}
              <div className="relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0b0d13] shadow-[0_30px_100px_rgba(0,0,0,0.85)]">
                <div className="flex h-[36px] shrink-0 items-center justify-between border-b border-white/10 bg-[#141720]/95 px-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-alert/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-safe/85" />
                  </div>
                  <div className="rounded-md bg-black/35 px-3 py-1 font-mono text-[11px] text-zinc-300/90">
                    {activeThreat.url}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-safe/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-safe/90">
                      SafeSearch ON
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2 bg-[#0b0d13] p-2.5">
                  <div
                    style={{
                      aspectRatio: String(measuredAspect ?? activeThreat.aspectRatio ?? 16 / 9),
                    }}
                    className="relative w-full overflow-hidden rounded-lg border border-white/10 bg-[#0b0d13]"
                  >
                    <div
                      style={
                        isCompleteBlur
                          ? {
                              filter:
                                "blur(calc(var(--shield-factor, var(--shield-progress, 0)) * 32px)) brightness(calc(1 - var(--shield-factor, var(--shield-progress, 0)) * 0.42))",
                              transform:
                                "scale(calc(1 + var(--shield-factor, var(--shield-progress, 0)) * 0.055))",
                              transitionProperty: "filter, transform",
                              transitionDuration: previewMode === "auto" ? "180ms" : "540ms",
                              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                            }
                          : undefined
                      }
                      className="h-full w-full transform-gpu will-change-[filter,transform]"
                    >
                      <ThreatVideoCanvas
                        spec={activeThreat}
                        active={shieldActive}
                        onAspectRatio={setMeasuredAspect}
                      />
                    </div>

                    {/* Minimalist frosted pill for completely blocked pages */}
                    {isCompleteBlur ? (
                      <div
                        style={{
                          opacity:
                            "clamp(0, calc((var(--shield-factor, var(--shield-progress, 0)) - 0.25) * 1.55), 1)",
                          transform:
                            "scale(calc(0.95 + clamp(0, var(--shield-factor, var(--shield-progress, 0)), 1) * 0.05))",
                          transitionProperty: "opacity, transform",
                          transitionDuration: previewMode === "auto" ? "200ms" : "420ms",
                          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-black/40"
                      >
                        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0b0d12]/72 px-4 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-electric/15 text-electric">
                            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="text-[13px] font-medium tracking-[-0.01em] text-white/95">
                            Blocked by Knight
                          </span>
                          <span className="h-3 w-px bg-white/15" aria-hidden="true" />
                          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-400">
                            {activeThreat.reasonLabel}
                          </span>
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {/* Compact integrated screen telemetry bar explaining protection action */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="truncate rounded-md border border-white/[0.06] bg-white/[0.04] px-2.5 py-1.5 font-mono text-[10px] text-zinc-300/90">
                      {activeThreat.footerLeft}
                    </div>
                    <div className="truncate rounded-md border border-white/[0.06] bg-white/[0.04] px-2.5 py-1.5 font-mono text-[10px] text-zinc-300/90">
                      {activeThreat.footerCenter}
                    </div>
                    <div className="truncate rounded-md border border-white/[0.06] bg-white/[0.04] px-2.5 py-1.5 font-mono text-[10px] text-zinc-300/90">
                      {activeThreat.footerRight}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
