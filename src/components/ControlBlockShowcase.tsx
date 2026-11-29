"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  RotateCcw,
  Send,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { PARENT_DASHBOARD_URL } from "@/config/knight";
import {
  CONTROL_BLOCK_PRESETS,
  computeParticleBurstVectors,
} from "@/lib/phase3-showcase";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { KnightEmblemSvg } from "@/components/KnightLogoMark";

type ScreenViewState = "blocked" | "safe";
type PermissionRequestState = "idle" | "sending" | "sent" | "approved" | "denied";

const BURST_VECTORS = computeParticleBurstVectors(14, 76);

export function ControlBlockShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const reducedMotion = useReducedMotion();

  const [presetIndex, setPresetIndex] = useState(0);
  const [screenState, setScreenState] = useState<ScreenViewState>("blocked");
  const [requestState, setRequestState] = useState<PermissionRequestState>("idle");
  const [burstRunId, setBurstRunId] = useState(0);

  const preset = CONTROL_BLOCK_PRESETS[presetIndex] ?? CONTROL_BLOCK_PRESETS[0];

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 65%",
        end: "bottom 72%",
        onEnter: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "control" } }),
          );
        },
        onEnterBack: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "control" } }),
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
    }, section);

    return () => ctx.revert();
  }, []);

  const particleElements = useMemo(() => BURST_VECTORS, []);

  const triggerBurst = () => {
    if (reducedMotion) return;
    setBurstRunId((prev) => prev + 1);
  };

  const handleSelectPreset = (index: number) => {
    clearTimers();
    setPresetIndex(index);
    setScreenState("blocked");
    setRequestState("idle");
  };

  const handleBackToSafety = () => {
    clearTimers();
    triggerBurst();
    setScreenState("safe");
    setRequestState("idle");
  };

  const handleAskParent = () => {
    clearTimers();
    triggerBurst();
    setScreenState("blocked");

    if (reducedMotion) {
      setRequestState("sent");
      return;
    }

    setRequestState("sending");
    const timer = window.setTimeout(() => {
      setRequestState("sent");
    }, 520);
    timersRef.current.push(timer);
  };

  const handleResetDemo = () => {
    clearTimers();
    setScreenState("blocked");
    setRequestState("idle");
  };

  const browserAddress =
    screenState === "safe"
      ? preset.safeRedirectUrl
      : requestState === "approved"
        ? `https://${preset.domain} · 15m Parent Pass`
        : `https://${preset.domain}`;

  return (
    <section
      id="control"
      ref={sectionRef}
      className="relative scroll-mt-20 py-24 sm:py-32"
    >
      {/* Seamless flat #111111 backdrop slab behind KnightSparkleField (z-[18]) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-slate-surface"
      />

      <div className="relative z-[25] mx-auto max-w-[1380px] px-6 lg:px-14">
        <div className="grid items-center gap-12 lg:grid-cols-[0.86fr_1.14fr]">
          {/* Left Column: Editorial Headline + Threat Domain Switcher */}
          <div className="text-left">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-electric">
              03 / WEBSITE BLOCKED
            </span>
            <h2 className="mt-3 font-display text-4xl font-black uppercase tracking-[0.03em] text-white sm:text-5xl">
              INSTANT BLOCK &amp; PERMISSION
            </h2>
            <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-copy sm:text-base">
              When a child hits a restricted site or proxy bypass, Knight halts the page before
              paint and offers two clear choices: return safely or request parent approval in one click.
            </p>

            {/* Selectable Threat Scenarios */}
            <div className="mt-7">
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                Test Intercepted Domains
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {CONTROL_BLOCK_PRESETS.map((item, idx) => {
                  const active = idx === presetIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSelectPreset(idx)}
                      className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                        active
                          ? "border-electric bg-electric/15 text-electric"
                          : "border-white/15 bg-card/80 text-zinc-300 hover:border-white/35 hover:text-white"
                      }`}
                    >
                      {item.domain}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Policy Rule Metadata */}
            <div className="mt-6 rounded-xl border border-white/10 bg-card/75 p-4">
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
                <span className="text-zinc-400">Active Policy Rule</span>
                <span className="text-safe">Extension-Free</span>
              </div>
              <div className="mt-1.5 font-mono text-xs text-white">{preset.policyRule}</div>
            </div>
          </div>

          {/* Right Column: Interactive "Website Blocked — Knight" Browser Screen */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0b0d13] shadow-[0_30px_100px_rgba(0,0,0,0.85)]">
              {/* Browser Top Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#141720]/95 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-alert/85" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
                  <span className="h-2.5 w-2.5 rounded-full bg-safe/85" />
                </div>
                <div className="max-w-full truncate rounded-md bg-black/40 px-3 py-1 font-mono text-[11px] text-zinc-300">
                  {browserAddress}
                </div>
                <span className="rounded-full bg-safe/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-safe">
                  SafeSearch ON
                </span>
              </div>

              {/* Simulated Viewport Content */}
              <div className="relative flex min-h-[390px] flex-col items-center justify-center px-6 py-10 text-center sm:px-10">
                <div
                  aria-hidden="true"
                  className="knight-crt-grid pointer-events-none absolute inset-0 opacity-35"
                />

                {screenState === "safe" ? (
                  <div className="relative z-10 flex max-w-md flex-col items-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-safe/45 bg-safe/15 text-safe">
                      <ShieldCheck className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <span className="mt-4 rounded-full border border-safe/35 bg-safe/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-widest text-safe">
                      SAFE SESSION RESTORED
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-wide text-white">
                      Back on Safe Ground
                    </h3>
                    <p className="mt-2 text-sm text-copy">
                      Redirected away from <span className="font-mono text-white">{preset.domain}</span>{" "}
                      to your approved safe launchpad: <span className="text-electric">{preset.safeRedirectTitle}</span>.
                    </p>

                    <button
                      type="button"
                      onClick={handleResetDemo}
                      className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs uppercase tracking-wider text-white transition-colors hover:border-electric hover:text-electric"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Return to Block Screen</span>
                    </button>
                  </div>
                ) : (
                  <div className="relative z-10 flex max-w-lg flex-col items-center">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-alert/40 bg-alert/10 text-white shadow-[0_0_32px_rgba(255,66,40,0.2)]">
                      <KnightEmblemSvg className="h-9 w-8" />
                    </div>

                    <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-alert/40 bg-alert/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-alert">
                      <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      {preset.categoryLabel}
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-black uppercase tracking-wide text-white sm:text-3xl">
                      Website Blocked — Knight
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {preset.reason}
                    </p>

                    {/* Action Buttons + Radial Particle Burst Container */}
                    <div className="relative mt-7 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={handleBackToSafety}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-white px-5 py-2.5 font-sans text-xs font-semibold text-obsidian transition-colors hover:bg-electric sm:text-sm"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>Back to safety</span>
                      </button>

                      <div className="relative inline-flex">
                        <button
                          type="button"
                          onClick={handleAskParent}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-electric/50 bg-electric/15 px-5 py-2.5 font-sans text-xs font-semibold text-electric transition-colors hover:bg-electric hover:text-obsidian sm:text-sm"
                        >
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Ask parent for permission</span>
                        </button>

                        {/* Deterministic Particle Burst Layer */}
                        {burstRunId > 0 && !reducedMotion ? (
                          <span
                            key={burstRunId}
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 left-1/2"
                          >
                            {particleElements.map((p) => {
                              const style = {
                                "--burst-x": `${p.xPx}px`,
                                "--burst-y": `${p.yPx}px`,
                                width: `${p.sizePx}px`,
                                height: `${p.sizePx}px`,
                                animationDelay: `${p.delayMs}ms`,
                              } as CSSProperties;
                              const colorClass =
                                p.tone === "electric"
                                  ? "bg-electric"
                                  : p.tone === "safe"
                                    ? "bg-safe"
                                    : "bg-white";
                              return (
                                <span
                                  key={p.index}
                                  style={style}
                                  className={`knight-particle-dot absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${colorClass}`}
                                />
                              );
                            })}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    {/* Live Request Status & Simulated Parent Response */}
                    <div aria-live="polite" className="mt-6 w-full max-w-md">
                      {requestState === "sending" ? (
                        <div className="rounded-xl border border-electric/35 bg-obsidian/90 px-4 py-2.5 font-mono text-xs text-electric">
                          Sending request for {preset.domain} to knight-dashboard.vercel.app...
                        </div>
                      ) : null}

                      {requestState === "sent" ? (
                        <div className="rounded-xl border border-electric/45 bg-obsidian/95 p-3.5 text-left">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-electric">
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              Request Sent · Pending Approval
                            </span>
                            <a
                              href={PARENT_DASHBOARD_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-400 hover:text-electric"
                            >
                              <span>Dashboard</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </div>
                          <div className="mt-2.5 flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                              Simulate Parent:
                            </span>
                            <button
                              type="button"
                              onClick={() => setRequestState("approved")}
                              className="cursor-pointer rounded border border-safe/45 bg-safe/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-safe hover:bg-safe hover:text-obsidian"
                            >
                              Approve 15m
                            </button>
                            <button
                              type="button"
                              onClick={() => setRequestState("denied")}
                              className="cursor-pointer rounded border border-alert/45 bg-alert/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-alert hover:bg-alert hover:text-white"
                            >
                              Keep Blocked
                            </button>
                          </div>
                        </div>
                      ) : null}

                      {requestState === "approved" ? (
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-safe/45 bg-safe/10 px-4 py-2.5 font-mono text-xs text-safe">
                          <span>Parent granted 15m temporary pass for {preset.domain}</span>
                          <button
                            type="button"
                            onClick={handleResetDemo}
                            className="cursor-pointer underline underline-offset-4 hover:text-white"
                          >
                            Reset
                          </button>
                        </div>
                      ) : null}

                      {requestState === "denied" ? (
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-alert/45 bg-alert/10 px-4 py-2.5 font-mono text-xs text-alert">
                          <span>Parent kept {preset.domain} blocked under {preset.categoryLabel}</span>
                          <button
                            type="button"
                            onClick={handleResetDemo}
                            className="cursor-pointer underline underline-offset-4 hover:text-white"
                          >
                            Reset
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
