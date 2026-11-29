"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, Lock, ShieldAlert, ShieldCheck, Sliders } from "lucide-react";
import {
  CATEGORY_FILTERS,
  DEFAULT_DOMAIN_OVERRIDES,
  SECURITY_MODES,
  evaluateDomainPolicy,
  getModeCategoryPreset,
  type CategoryFilterId,
  type SecurityModeId,
} from "@/lib/phase3-showcase";

const SAMPLE_TEST_DOMAINS: readonly string[] = [
  "aviator-bet.com",
  "nordvpn-proxy.net",
  "bit.ly/free",
  "roblox.com",
  "tiktok.com",
  "khanacademy.org",
];

export function SecurityModesShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const [activeMode, setActiveMode] = useState<SecurityModeId>("strict");
  const [expandedMode, setExpandedMode] = useState<SecurityModeId>("strict");
  const [categories, setCategories] = useState<Record<CategoryFilterId, boolean>>(() =>
    getModeCategoryPreset("strict"),
  );
  const [testDomain, setTestDomain] = useState("aviator-bet.com");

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
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "modes" } }),
          );
        },
        onEnterBack: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "modes" } }),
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

  const handleSelectMode = (modeId: SecurityModeId) => {
    setActiveMode(modeId);
    setExpandedMode(modeId);
    setCategories(getModeCategoryPreset(modeId));
  };

  const toggleCategory = (catId: CategoryFilterId) => {
    setCategories((prev) => ({
      ...prev,
      [catId]: !prev[catId],
    }));
  };

  const baselineCategories = useMemo(
    () => getModeCategoryPreset(activeMode),
    [activeMode],
  );

  const isCustomModified = CATEGORY_FILTERS.some(
    (cat) => categories[cat.id] !== baselineCategories[cat.id],
  );

  const blockedCategoryCount = CATEGORY_FILTERS.filter((cat) => categories[cat.id]).length;

  const evaluation = useMemo(
    () => evaluateDomainPolicy(testDomain, activeMode, categories, DEFAULT_DOMAIN_OVERRIDES),
    [testDomain, activeMode, categories],
  );

  return (
    <section
      id="modes"
      ref={sectionRef}
      className="relative scroll-mt-20 py-24 sm:py-32"
    >
      {/* Unified #111111 backdrop slab behind KnightSparkleField (z-[18]) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-slate-surface"
      />

      <div className="relative z-[25] mx-auto max-w-[1380px] px-6 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-electric">
              05 / SECURITY LEVELS
            </span>
            <h2 className="mt-3 font-display text-4xl font-black uppercase tracking-[0.03em] text-white sm:text-5xl">
              MODERATE · STRICT · WALLED GARDEN
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-copy sm:text-base">
              Pick one of three parent presets—or fine-tune all six category engines including
              VPN &amp; Proxy anti-bypass protection—then test any domain live below.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-card/85 px-4 py-2 font-mono text-xs">
            <Sliders className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
            <span className="text-zinc-300">
              Active Shields: <strong className="text-electric">{blockedCategoryCount}/6</strong>
            </span>
            {isCustomModified ? (
              <span className="rounded bg-electric/15 px-2 py-0.5 text-[10px] uppercase text-electric">
                Custom
              </span>
            ) : null}
          </div>
        </div>

        {/* 3 Expandable Interactive Security Level Showcase Cards */}
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {SECURITY_MODES.map((mode) => {
            const isActive = activeMode === mode.id;
            const isExpanded = expandedMode === mode.id;
            return (
              <div
                key={mode.id}
                className={`rounded-2xl border transition-colors ${
                  isActive
                    ? "border-electric/55 bg-card/95 shadow-[0_20px_60px_rgba(176,248,55,0.08)]"
                    : "border-white/12 bg-card/70 hover:border-white/30"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-pressed={isActive}
                  onClick={() => handleSelectMode(mode.id)}
                  className="flex w-full cursor-pointer flex-col p-6 text-left"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`rounded border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        isActive
                          ? "border-electric/45 bg-electric/15 text-electric"
                          : "border-white/15 bg-obsidian/70 text-zinc-400"
                      }`}
                    >
                      {mode.badge}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                      <span>{mode.ageBand}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          isExpanded ? "rotate-180 text-electric" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-wide text-white">
                    {mode.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-copy">
                    {mode.summary}
                  </p>
                </button>

                {isExpanded ? (
                  <div className="space-y-3 border-t border-white/10 px-6 py-5 text-xs">
                    <div className="space-y-1.5 font-mono text-[11px]">
                      <div className="text-safe">{mode.safeSearchNote}</div>
                      <div className="text-zinc-300">{mode.blurNote}</div>
                      <div className="text-electric">{mode.antiBypassNote}</div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-safe">
                          Permitted
                        </div>
                        <ul className="mt-1 space-y-1 font-mono text-[11px] text-zinc-300">
                          {mode.sampleAllowed.map((entry) => (
                            <li key={entry} className="truncate">
                              + {entry}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-alert">
                          Blocked
                        </div>
                        <ul className="mt-1 space-y-1 font-mono text-[11px] text-zinc-400">
                          {mode.sampleBlocked.map((entry) => (
                            <li key={entry} className="truncate">
                              - {entry}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* 6 Working Category Filter Toggles + Live Rule Evaluator */}
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-2xl border border-white/12 bg-card/80 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                  6 Category Filter Engines
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                  Toggle shields below or switch presets above
                </p>
              </div>
              {isCustomModified ? (
                <button
                  type="button"
                  onClick={() => setCategories(getModeCategoryPreset(activeMode))}
                  className="cursor-pointer font-mono text-xs text-electric underline underline-offset-4 hover:text-white"
                >
                  Reset to {activeMode.toUpperCase()}
                </button>
              ) : null}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {CATEGORY_FILTERS.map((cat) => {
                const blocked = categories[cat.id];
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="switch"
                    aria-checked={blocked}
                    onClick={() => toggleCategory(cat.id)}
                    className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-4 text-left transition-colors ${
                      blocked
                        ? "border-electric/45 bg-obsidian/85"
                        : "border-white/10 bg-obsidian/45 hover:border-white/25"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-sans text-sm font-semibold text-white">
                          {cat.label}
                        </span>
                        {cat.antiBypass ? (
                          <span className="inline-flex items-center gap-1 rounded border border-electric-alt/35 bg-electric-alt/10 px-1.5 py-0.5 font-mono text-[9px] uppercase text-electric-alt">
                            <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                            Anti-Bypass
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-xs text-zinc-400">{cat.description}</p>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-1 inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 transition-colors ${
                        blocked
                          ? "border-electric bg-electric/25 justify-end"
                          : "border-white/20 bg-white/5 justify-start"
                      }`}
                    >
                      <span
                        className={`h-4 w-4 rounded-full ${
                          blocked ? "bg-electric" : "bg-zinc-500"
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Domain Policy Simulator */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#0d1016]/90 p-6">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-electric">
                Live Rule Tester
              </div>
              <h3 className="mt-2 font-display text-lg font-bold uppercase tracking-wide text-white">
                Check Any Domain
              </h3>

              <div className="mt-4">
                <label htmlFor="knight-domain-tester" className="sr-only">
                  Test website domain against active policy
                </label>
                <input
                  id="knight-domain-tester"
                  type="text"
                  value={testDomain}
                  onChange={(event) => setTestDomain(event.target.value)}
                  placeholder="Enter domain (e.g. aviator-bet.com)"
                  className="w-full rounded-lg border border-white/15 bg-obsidian px-3.5 py-2.5 font-mono text-xs text-white placeholder:text-zinc-500 focus:border-electric focus:outline-none"
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {SAMPLE_TEST_DOMAINS.map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => setTestDomain(sample)}
                    className={`cursor-pointer rounded border px-2 py-1 font-mono text-[10px] transition-colors ${
                      testDomain === sample
                        ? "border-electric bg-electric/15 text-electric"
                        : "border-white/10 bg-white/5 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>

            <div
              aria-live="polite"
              className={`mt-6 rounded-xl border p-4 ${
                evaluation.allowed
                  ? "border-safe/40 bg-safe/10"
                  : "border-alert/40 bg-alert/10"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider ${
                    evaluation.allowed ? "text-safe" : "text-alert"
                  }`}
                >
                  {evaluation.allowed ? (
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  )}
                  {evaluation.statusLabel}
                </span>
                <span className="font-mono text-[10px] uppercase text-zinc-300">
                  {evaluation.matchedRule}
                </span>
              </div>
              <p className="mt-2 font-sans text-xs leading-relaxed text-zinc-200">
                {evaluation.reason}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
