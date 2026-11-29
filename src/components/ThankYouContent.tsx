"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Circle, Download, ExternalLink, Shield } from "lucide-react";
import {
  BRAND_NAME,
  INSTALLERS,
  ONBOARDING_STEPS,
  PARENT_DASHBOARD_URL,
  isPrimaryOS,
  triggerNonBlockingDownload,
  type PrimaryOS,
} from "@/config/knight";
import { useClientOS } from "@/lib/use-client-os";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const PLATFORM_SWITCH: readonly PrimaryOS[] = ["windows", "ios", "android"];

export function ThankYouContent() {
  const searchParams = useSearchParams();
  const clientOs = useClientOS();
  const reducedMotion = useReducedMotion();

  const rawOs = searchParams.get("os");
  const resolvedOs: PrimaryOS = isPrimaryOS(rawOs) ? rawOs : clientOs;
  const installer = INSTALLERS[resolvedOs];

  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({
    "run-installer": true,
  });

  const completedCount = ONBOARDING_STEPS.filter((step) => completedSteps[step.id]).length;

  const toggleStep = (id: string) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="relative min-h-svh bg-obsidian px-6 pt-28 pb-20 text-white">
      <div
        aria-hidden="true"
        className="knight-crt-grid knight-radial-aura pointer-events-none absolute inset-0 opacity-55"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Confirmation Header Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-electric/35 bg-slate-surface/90 p-6 backdrop-blur-md">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-electric">
              Download Ready — {installer.label}
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl">
              Thanks for Downloading {BRAND_NAME}
            </h1>
            <p className="mt-2 font-mono text-xs text-zinc-400">
              {installer.version} · {installer.fileName} ({installer.fileSize})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => triggerNonBlockingDownload(resolvedOs)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-electric/45 bg-electric/15 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-electric transition-colors hover:bg-electric hover:text-obsidian"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Re-download Installer</span>
            </button>

            <div className="flex items-center gap-2 font-mono text-xs">
              {PLATFORM_SWITCH.map((osKey) => (
                <Link
                  key={osKey}
                  href={INSTALLERS[osKey].downloadRoute}
                  className={`rounded-md border px-2.5 py-1.5 uppercase transition-colors ${
                    osKey === resolvedOs
                      ? "border-electric text-electric"
                      : "border-white/15 text-zinc-400 hover:text-white"
                  }`}
                >
                  {INSTALLERS[osKey].shortLabel}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Main 4-Step Checklist + Tilted Knight Shield HUD */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <section
            aria-label="4-Step Post-Download Onboarding"
            className="rounded-3xl border border-white/10 bg-slate-surface/85 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl font-bold uppercase tracking-wide text-white sm:text-2xl">
                4-Step Quick Setup
              </h2>
              <span className="rounded-full border border-electric/40 bg-obsidian px-3 py-1 font-mono text-xs text-electric">
                {completedCount}/{ONBOARDING_STEPS.length} Ready
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {ONBOARDING_STEPS.map((item) => {
                const done = Boolean(completedSteps[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleStep(item.id)}
                    aria-pressed={done}
                    className={`flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-left transition-colors ${
                      done
                        ? "border-electric/45 bg-electric/10"
                        : "border-white/10 bg-card/70 hover:border-white/30"
                    }`}
                  >
                    <span className="mt-0.5 shrink-0" aria-hidden="true">
                      {done ? (
                        <CheckCircle2 className="h-5 w-5 text-electric" />
                      ) : (
                        <Circle className="h-5 w-5 text-zinc-500" />
                      )}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-electric">{item.step}</span>
                        <span className="font-display text-base font-bold uppercase tracking-wide text-white">
                          {item.title}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-zinc-300">{item.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
              <a
                href={PARENT_DASHBOARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-obsidian transition-colors hover:bg-electric"
              >
                <span>Open Parent Dashboard</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href="/"
                className="rounded-lg border border-white/20 px-5 py-3 font-mono text-xs uppercase tracking-wider text-zinc-300 transition-colors hover:border-white/50 hover:text-white"
              >
                Back to Home
              </Link>
            </div>
          </section>

          {/* Tilted 3D Knight Shield HUD Frame */}
          <aside className="flex items-center justify-center">
            <div
              style={
                reducedMotion
                  ? undefined
                  : { transform: "perspective(900px) rotateY(-8deg) rotateX(4deg)" }
              }
              className="relative w-full max-w-sm rounded-3xl border border-electric/35 bg-gradient-to-b from-card to-obsidian p-8 shadow-[0_24px_80px_rgba(56,249,255,0.12)]"
            >
              {/* Corner brackets */}
              <span
                aria-hidden="true"
                className="absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-electric"
              />
              <span
                aria-hidden="true"
                className="absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-electric"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-electric"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-electric"
              />

              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                <span>HUD // KNIGHT SHIELD</span>
                <span className="inline-flex items-center gap-1 text-safe">
                  <Shield className="h-3 w-3" aria-hidden="true" />
                  ACTIVE
                </span>
              </div>

              <div className="my-6 flex justify-center">
                <Image
                  src="/images/knight-logo.png"
                  alt={`${BRAND_NAME} Shield Emblem`}
                  width={398}
                  height={512}
                  className="h-52 w-auto drop-shadow-[0_0_30px_rgba(56,249,255,0.28)]"
                />
              </div>

              <div className="space-y-2 border-t border-white/10 pt-4 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">SafeSearch</span>
                  <span className="text-safe">ON</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Trackers &amp; Ads</span>
                  <span className="text-electric">0 ALLOWED</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Dashboard Link</span>
                  <span className="text-white">knight-dashboard.vercel.app</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
