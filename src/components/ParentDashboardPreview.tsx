"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Link2,
  Plus,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Video,
} from "lucide-react";
import { PARENT_DASHBOARD_URL } from "@/config/knight";
import {
  DEFAULT_DOMAIN_OVERRIDES,
  SCHEDULE_PRESETS,
  SECURITY_MODES,
  TIMELINE_EVENTS,
  TIME_LIMIT_CHIPS,
  applyTimeLimitChip,
  normalizeDomainInput,
  type AppTimeBudget,
  type DashboardTabId,
  type DomainOverrideEntry,
  type OverrideRule,
  type ScheduleId,
  type SecurityModeId,
} from "@/lib/phase3-showcase";
import { clamp01 } from "@/lib/scroll-math";
import { THREAT_VIDEO_SPECS } from "@/lib/threat-videos";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { ThreatVideoCanvas } from "@/components/ThreatVideoCanvas";

const CHILD_PROFILES = [
  { id: "aarav", label: "Aarav · Windows 11", status: "Connected" },
  { id: "maya", label: "Maya · iPhone 15", status: "Connected" },
] as const;

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

const DASHBOARD_TABS: readonly { id: DashboardTabId; label: string }[] = [
  { id: "controls", label: "Controls" },
  { id: "limits", label: "Time Limits" },
  { id: "activity", label: "Activity" },
  { id: "overrides", label: "Overrides" },
];

export function ParentDashboardPreview() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const [activeTab, setActiveTab] = useState<DashboardTabId>("controls");
  const [selectedChildId, setSelectedChildId] = useState<(typeof CHILD_PROFILES)[number]["id"]>("aarav");
  const [pairingCheckState, setPairingCheckState] = useState<"connected" | "synced">("connected");
  const [activeMode, setActiveMode] = useState<SecurityModeId>("strict");
  const [showLiveFeed, setShowLiveFeed] = useState(true);
  const [measuredFeedAspect, setMeasuredFeedAspect] = useState<number | null>(null);
  const [budgets, setBudgets] = useState<AppTimeBudget[]>(() => [...TIME_LIMIT_CHIPS]);
  const [activityFilter, setActivityFilter] = useState<"all" | "blocked" | "allowed">("all");
  const [schedule, setSchedule] = useState<ScheduleId>("weekdays");
  const [customDays, setCustomDays] = useState<Record<string, boolean>>({
    Mon: true,
    Tue: true,
    Wed: true,
    Thu: true,
    Fri: true,
    Sat: false,
    Sun: false,
  });
  const [overrides, setOverrides] = useState<DomainOverrideEntry[]>(() => [
    ...DEFAULT_DOMAIN_OVERRIDES,
  ]);
  const [newDomainInput, setNewDomainInput] = useState("");
  const [newRuleType, setNewRuleType] = useState<OverrideRule>("block");

  const parentControlSpec = useMemo(
    () =>
      THREAT_VIDEO_SPECS.find((item) => item.id === "parent-control") ??
      THREAT_VIDEO_SPECS[0],
    [],
  );

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 65%",
        end: "bottom 75%",
        onEnter: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "dashboard" } }),
          );
        },
        onEnterBack: () => {
          window.dispatchEvent(
            new CustomEvent("knight:telemetry-stage", { detail: { stage: "dashboard" } }),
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
        frame.style.setProperty("--dashboard-tilt", "0");
        return;
      }

      ScrollTrigger.create({
        trigger: section,
        start: "top 90%",
        end: "top 28%",
        scrub: true,
        onUpdate: (self) => {
          const p = clamp01(self.progress);
          const tilt = 1 - p * 0.72;
          frame.style.setProperty("--dashboard-tilt", tilt.toFixed(4));
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleChipClick = (siteId: string, incrementMinutes: number) => {
    setBudgets((prev) => applyTimeLimitChip(prev, siteId, incrementMinutes, 180));
  };

  const handleToggleOverrideRule = (domain: string) => {
    setOverrides((prev) =>
      prev.map((item) =>
        item.domain === domain
          ? {
              ...item,
              rule: item.rule === "block" ? "allow" : "block",
              note:
                item.rule === "block"
                  ? "Always Allow · Parent Override"
                  : "Always Block · Parent Override",
            }
          : item,
      ),
    );
  };

  const handleAddOverride = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = normalizeDomainInput(newDomainInput);
    if (!cleaned) return;
    setOverrides((prev) => {
      const filtered = prev.filter((item) => item.domain !== cleaned);
      return [
        {
          domain: cleaned,
          rule: newRuleType,
          note: newRuleType === "block" ? "Always Block · Custom" : "Always Allow · Custom",
        },
        ...filtered,
      ];
    });
    setNewDomainInput("");
  };

  const toggleCustomDay = (day: string) => {
    setCustomDays((prev) => ({
      ...prev,
      [day]: !prev[day],
    }));
  };

  const filteredActivity = useMemo(() => {
    if (activityFilter === "all") return TIMELINE_EVENTS;
    if (activityFilter === "blocked") {
      return TIMELINE_EVENTS.filter((e) => e.tone === "alert");
    }
    return TIMELINE_EVENTS.filter((e) => e.tone !== "alert");
  }, [activityFilter]);

  const activeChild =
    CHILD_PROFILES.find((c) => c.id === selectedChildId) ?? CHILD_PROFILES[0];

  return (
    <section
      id="dashboard"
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
              07 / PARENT SYNC
            </span>
            <h2 className="mt-3 font-display text-4xl font-black uppercase tracking-[0.03em] text-white sm:text-5xl">
              PAIRED PARENT DASHBOARD
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-copy sm:text-base">
              Manage every device from{" "}
              <span className="font-mono text-white">knight-dashboard.vercel.app</span>—switch
              security levels, boost per-app time limits in one tap, schedule weekdays, and sync
              Always Allow / Always Block overrides live.
            </p>
          </div>

          <a
            href={PARENT_DASHBOARD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-obsidian transition-colors hover:bg-electric"
          >
            <span>Open Parent Dashboard</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Tilted 3D Clickable Dashboard Preview Shell */}
        <div className="mt-10" style={{ perspective: "1350px" }}>
          <div
            ref={frameRef}
            style={
              reducedMotion
                ? undefined
                : {
                    transform:
                      "rotateY(calc(var(--dashboard-tilt, 1) * var(--tilt-mult, 1) * -6deg)) rotateX(calc(var(--dashboard-tilt, 1) * var(--tilt-mult, 1) * 3.5deg))",
                  }
            }
            className="overflow-hidden rounded-3xl border border-white/15 bg-[#0b0d13]/95 shadow-[0_36px_110px_rgba(0,0,0,0.9)] transition-transform duration-300 [--tilt-mult:1] hover:[--tilt-mult:0]"
          >
            {/* Dashboard Top Chrome + Child Pairing Pill */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#141720] px-5 py-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-alert/85" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
                  <span className="h-2.5 w-2.5 rounded-full bg-safe/85" />
                </div>
                <a
                  href={PARENT_DASHBOARD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-black/45 px-3 py-1 font-mono text-xs text-zinc-200 hover:text-electric"
                >
                  <Link2 className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                  <span>knight-dashboard.vercel.app</span>
                  <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
              </div>

              {/* Child Selector & Connected Pairing Pill */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center rounded-lg border border-white/10 bg-obsidian/70 p-0.5">
                  {CHILD_PROFILES.map((child) => (
                    <button
                      key={child.id}
                      type="button"
                      onClick={() => setSelectedChildId(child.id)}
                      className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        selectedChildId === child.id
                          ? "bg-card text-white"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {child.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setPairingCheckState((prev) =>
                      prev === "connected" ? "synced" : "connected",
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-safe/45 bg-safe/15 px-3.5 py-1 font-mono text-xs font-semibold text-safe transition-colors hover:bg-safe/25"
                >
                  <span
                    className={`h-2 w-2 rounded-full bg-safe ${
                      reducedMotion ? "" : "animate-pulse"
                    }`}
                  />
                  <span>
                    {pairingCheckState === "synced"
                      ? `Synced · ${activeChild.label.split(" ")[0]}`
                      : "Connected"}
                  </span>
                </button>
              </div>
            </div>

            {/* 4 Interactive Dashboard Filter Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#0e1118] px-5 py-3">
              <div role="tablist" aria-label="Parent Dashboard Views" className="flex flex-wrap gap-2">
                {DASHBOARD_TABS.map((tab) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(tab.id)}
                      className={`cursor-pointer rounded-lg border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                        selected
                          ? "border-electric bg-electric text-obsidian font-semibold"
                          : "border-white/15 bg-card/70 text-zinc-300 hover:border-white/35 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                aria-pressed={showLiveFeed}
                onClick={() => setShowLiveFeed((prev) => !prev)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  showLiveFeed
                    ? "border-electric/45 bg-electric/15 text-electric"
                    : "border-white/15 bg-obsidian text-zinc-400 hover:text-white"
                }`}
              >
                <Video className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showLiveFeed ? "Live Sync Feed: ON" : "Show Live Sync Feed"}</span>
              </button>
            </div>

            {/* Main Dashboard Body */}
            <div className="p-5 sm:p-7">
              {activeTab === "controls" ? (
                <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="inline-flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-white">
                        <Sliders className="h-4 w-4 text-electric" aria-hidden="true" />
                        Active Profile Controls
                      </h3>
                      <span className="font-mono text-[11px] text-safe">SafeSearch ON · 0 Ads</span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      {SECURITY_MODES.map((mode) => {
                        const selected = activeMode === mode.id;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setActiveMode(mode.id)}
                            className={`cursor-pointer rounded-xl border p-3.5 text-left transition-colors ${
                              selected
                                ? "border-electric bg-electric/15"
                                : "border-white/10 bg-card/75 hover:border-white/30"
                            }`}
                          >
                            <div className="font-display text-sm font-bold text-white">
                              {mode.title}
                            </div>
                            <div className="mt-1 font-mono text-[10px] text-zinc-400">
                              {mode.badge}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-white/10 bg-card/70 p-4">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                          Protection Engine
                        </div>
                        <div className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-safe">
                          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                          Image &amp; Keyword Blur Active
                        </div>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-card/70 p-4">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                          Active Schedule
                        </div>
                        <div className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-electric">
                          <Calendar className="h-4 w-4" aria-hidden="true" />
                          {SCHEDULE_PRESETS.find((s) => s.id === schedule)?.label ?? "Weekdays"}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Prepped "parent-control" Video/Canvas Sync Preview */}
                  <div className="rounded-2xl border border-white/12 bg-obsidian/90 p-3.5">
                    <div className="mb-2.5 flex items-center justify-between font-mono text-[11px]">
                      <span className="text-electric">
                        {parentControlSpec.badge}
                      </span>
                      <span className="text-zinc-400">{parentControlSpec.tag}</span>
                    </div>
                    {showLiveFeed ? (
                      <div
                        style={{
                          aspectRatio: String(
                            measuredFeedAspect ?? parentControlSpec.aspectRatio ?? 16 / 9,
                          ),
                        }}
                        className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b0d13]"
                      >
                        <ThreatVideoCanvas
                          spec={parentControlSpec}
                          active={showLiveFeed}
                          onAspectRatio={setMeasuredFeedAspect}
                        />
                      </div>
                    ) : (
                      <div
                        style={{
                          aspectRatio: String(
                            measuredFeedAspect ?? parentControlSpec.aspectRatio ?? 16 / 9,
                          ),
                        }}
                        className="flex w-full items-center justify-center rounded-xl border border-dashed border-white/15 font-mono text-xs text-zinc-400"
                      >
                        Live Sync Feed paused — toggle &ldquo;Show Live Sync Feed&rdquo; above
                      </div>
                    )}
                    <p className="mt-2.5 font-mono text-[11px] text-zinc-400">
                      {parentControlSpec.subtitle}
                    </p>
                  </div>
                </div>
              ) : null}

              {activeTab === "limits" ? (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="inline-flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-white">
                        <Clock className="h-4 w-4 text-electric" aria-hidden="true" />
                        Per-Website Time Limits &amp; Quick Chips
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                        Tap any chip below to add bonus minutes directly to {activeChild.label.split(" ")[0]}&apos;s browser
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBudgets([...TIME_LIMIT_CHIPS])}
                      className="cursor-pointer font-mono text-xs text-electric underline underline-offset-4 hover:text-white"
                    >
                      Reset Budgets
                    </button>
                  </div>

                  {/* All 7 Quick Time-Limit Chips */}
                  <div className="flex flex-wrap gap-2">
                    {TIME_LIMIT_CHIPS.map((chip) => (
                      <button
                        key={chip.siteId}
                        type="button"
                        onClick={() => handleChipClick(chip.siteId, chip.incrementMinutes)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-electric/40 bg-electric/12 px-3.5 py-1.5 font-mono text-xs font-semibold text-electric transition-colors hover:bg-electric hover:text-obsidian"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                        <span>{chip.chipLabel}</span>
                      </button>
                    ))}
                  </div>

                  {/* Live Usage Bars */}
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {budgets.map((item) => {
                      const pct = Math.min(
                        100,
                        Math.round((item.usedMinutes / Math.max(1, item.budgetMinutes)) * 100),
                      );
                      const atLimit = item.usedMinutes >= item.budgetMinutes;
                      return (
                        <div
                          key={item.siteId}
                          className="rounded-xl border border-white/10 bg-card/75 p-4"
                        >
                          <div className="flex items-center justify-between font-mono text-xs">
                            <span className="font-semibold text-white">{item.appName}</span>
                            <span className={atLimit ? "text-alert" : "text-electric"}>
                              {item.usedMinutes}m / {item.budgetMinutes}m
                            </span>
                          </div>
                          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                            <div
                              style={{ width: `${pct}%` }}
                              className={`h-full rounded-full transition-[width] duration-300 ${
                                atLimit ? "bg-alert" : "bg-electric"
                              }`}
                            />
                          </div>
                          <div className="mt-2 font-mono text-[10px] uppercase text-zinc-400">
                            {item.category}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {activeTab === "activity" ? (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="inline-flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-white">
                      <Activity className="h-4 w-4 text-electric" aria-hidden="true" />
                      Synced Activity Log
                    </h3>

                    <div className="flex gap-1.5 font-mono text-[11px]">
                      {(["all", "blocked", "allowed"] as const).map((filterKey) => (
                        <button
                          key={filterKey}
                          type="button"
                          onClick={() => setActivityFilter(filterKey)}
                          className={`cursor-pointer rounded-md border px-2.5 py-1 uppercase transition-colors ${
                            activityFilter === filterKey
                              ? "border-electric bg-electric/15 text-electric"
                              : "border-white/10 bg-card text-zinc-400 hover:text-white"
                          }`}
                        >
                          {filterKey}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {filteredActivity.map((entry) => (
                      <div
                        key={entry.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-card/70 px-4 py-3"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] text-zinc-400">
                              {entry.time}
                            </span>
                            <span className="font-sans text-sm font-semibold text-white">
                              {entry.title}
                            </span>
                          </div>
                          <div className="mt-0.5 truncate font-mono text-[11px] text-zinc-400">
                            {entry.domain} · {entry.category}
                          </div>
                        </div>
                        <span
                          className={`rounded border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                            entry.tone === "alert"
                              ? "border-alert/40 bg-alert/15 text-alert"
                              : entry.tone === "safe"
                                ? "border-safe/40 bg-safe/15 text-safe"
                                : "border-electric/40 bg-electric/15 text-electric"
                          }`}
                        >
                          {entry.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {activeTab === "overrides" ? (
                <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
                  {/* Schedules: Every Day / Weekdays / Weekends / Custom Days */}
                  <div className="space-y-4 rounded-2xl border border-white/10 bg-card/65 p-5">
                    <h3 className="inline-flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-white">
                      <Calendar className="h-4 w-4 text-electric" aria-hidden="true" />
                      Active Schedules
                    </h3>

                    <div className="grid grid-cols-2 gap-2.5">
                      {SCHEDULE_PRESETS.map((preset) => {
                        const active = schedule === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSchedule(preset.id)}
                            className={`cursor-pointer rounded-xl border p-3 text-left transition-colors ${
                              active
                                ? "border-electric bg-electric/15"
                                : "border-white/10 bg-obsidian/70 hover:border-white/30"
                            }`}
                          >
                            <div className="font-mono text-xs font-semibold text-white">
                              {preset.label}
                            </div>
                            <div className="mt-1 text-[11px] text-zinc-400">{preset.detail}</div>
                          </button>
                        );
                      })}
                    </div>

                    {schedule === "custom" ? (
                      <div className="border-t border-white/10 pt-3">
                        <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-electric">
                          Select Custom Active Days
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {WEEKDAYS.map((day) => {
                            const on = Boolean(customDays[day]);
                            return (
                              <button
                                key={day}
                                type="button"
                                aria-pressed={on}
                                onClick={() => toggleCustomDay(day)}
                                className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
                                  on
                                    ? "border-electric bg-electric text-obsidian font-semibold"
                                    : "border-white/15 bg-obsidian text-zinc-400 hover:text-white"
                                }`}
                              >
                                {day}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {/* Custom Overrides: Always Block / Always Allow */}
                  <div className="space-y-4 rounded-2xl border border-white/10 bg-card/65 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="inline-flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-white">
                        <Shield className="h-4 w-4 text-electric" aria-hidden="true" />
                        Always Block / Always Allow
                      </h3>
                      <span className="font-mono text-[11px] text-zinc-400">
                        {overrides.length} rules
                      </span>
                    </div>

                    <form onSubmit={handleAddOverride} className="flex flex-wrap gap-2">
                      <label htmlFor="knight-override-domain" className="sr-only">
                        Add custom domain override
                      </label>
                      <input
                        id="knight-override-domain"
                        type="text"
                        value={newDomainInput}
                        onChange={(e) => setNewDomainInput(e.target.value)}
                        placeholder="Add domain (e.g. reddit.com)"
                        className="min-w-[180px] flex-1 rounded-lg border border-white/15 bg-obsidian px-3 py-2 font-mono text-xs text-white placeholder:text-zinc-500 focus:border-electric focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setNewRuleType((prev) => (prev === "block" ? "allow" : "block"))
                        }
                        className={`cursor-pointer rounded-lg border px-3 py-2 font-mono text-[11px] uppercase ${
                          newRuleType === "block"
                            ? "border-alert/45 bg-alert/15 text-alert"
                            : "border-safe/45 bg-safe/15 text-safe"
                        }`}
                      >
                        {newRuleType === "block" ? "Always Block" : "Always Allow"}
                      </button>
                      <button
                        type="submit"
                        className="cursor-pointer rounded-lg bg-electric px-3.5 py-2 font-mono text-xs font-semibold uppercase text-obsidian hover:bg-white"
                      >
                        Add
                      </button>
                    </form>

                    <div className="space-y-2">
                      {overrides.map((entry) => (
                        <div
                          key={entry.domain}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-obsidian/80 px-3.5 py-2.5"
                        >
                          <div className="min-w-0">
                            <div className="font-mono text-xs font-semibold text-white">
                              {entry.domain}
                            </div>
                            <div className="font-mono text-[10px] text-zinc-400">{entry.note}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleToggleOverrideRule(entry.domain)}
                            className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase transition-colors ${
                              entry.rule === "block"
                                ? "border-alert/45 bg-alert/15 text-alert hover:bg-alert hover:text-white"
                                : "border-safe/45 bg-safe/15 text-safe hover:bg-safe hover:text-obsidian"
                            }`}
                          >
                            {entry.rule === "block" ? (
                              <>
                                <ShieldAlert className="h-3 w-3" aria-hidden="true" />
                                Always Block
                              </>
                            ) : (
                              <>
                                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                Always Allow
                              </>
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
