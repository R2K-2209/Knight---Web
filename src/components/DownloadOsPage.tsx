"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";
import {
  BRAND_NAME,
  INSTALLERS,
  PARENT_DASHBOARD_URL,
  type PrimaryOS,
} from "@/config/knight";
import { CtaTearButton } from "@/components/CtaTearButton";

interface DownloadOsPageProps {
  os: PrimaryOS;
}

const PLATFORM_TABS: readonly PrimaryOS[] = ["windows", "ios", "android"];

export function DownloadOsPage({ os }: DownloadOsPageProps) {
  const installer = INSTALLERS[os];

  return (
    <div className="relative min-h-svh bg-obsidian px-6 pt-28 pb-20 text-white">
      <div
        aria-hidden="true"
        className="knight-crt-grid knight-radial-aura pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Platform Switcher */}
        <nav aria-label="Choose Platform" className="flex flex-wrap items-center gap-3">
          {PLATFORM_TABS.map((key) => {
            const item = INSTALLERS[key];
            const active = key === os;
            return (
              <Link
                key={key}
                href={item.downloadRoute}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                  active
                    ? "border-electric bg-electric/15 text-electric"
                    : "border-white/15 bg-slate-surface text-zinc-300 hover:border-white/40 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Primary Installer Card */}
        <div className="mt-8 grid gap-8 rounded-3xl border border-white/10 bg-slate-surface/90 p-8 backdrop-blur-md lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-electric/30 bg-obsidian px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-electric">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {BRAND_NAME} · {installer.label}
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold uppercase tracking-wide text-white sm:text-5xl">
              {installer.ctaLabel}
            </h1>

            <p className="mt-3 text-sm text-zinc-300 sm:text-base">
              {installer.requirementNote}. Built-in SafeSearch, live image and text blurring, zero
              trackers, and instant Parent Dashboard pairing—free with no extensions needed.
            </p>

            <div className="mt-5 flex flex-wrap gap-3 font-mono text-xs text-zinc-300">
              <span className="rounded-md border border-white/10 bg-obsidian px-3 py-1.5">
                Version: {installer.version}
              </span>
              <span className="rounded-md border border-white/10 bg-obsidian px-3 py-1.5">
                Package: {installer.fileName}
              </span>
              <span className="rounded-md border border-white/10 bg-obsidian px-3 py-1.5">
                Size: {installer.fileSize}
              </span>
              {installer.isPlaceholder ? (
                <span className="rounded-md border border-electric/30 bg-electric/10 px-3 py-1.5 text-electric">
                  Placeholder Build Manifest
                </span>
              ) : null}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <CtaTearButton
                label={installer.ctaLabel}
                downloadOs={os}
                href={`/download/thank-you?os=${os}`}
                size="lg"
              />

              <a
                href={PARENT_DASHBOARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-white transition-colors hover:border-electric hover:text-electric"
              >
                <span>Open Parent Dashboard</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center rounded-2xl border border-electric/20 bg-obsidian p-8">
            <Image
              src="/images/knight-logo.png"
              alt={`${BRAND_NAME} Shield`}
              width={398}
              height={512}
              priority
              className="h-44 w-auto drop-shadow-[0_0_24px_rgba(56,249,255,0.22)]"
            />
            <div className="mt-4 font-mono text-xs uppercase tracking-widest text-electric">
              SafeSearch ON · Zero Trackers
            </div>
          </div>
        </div>

        {/* 3-Step OS Install Guide */}
        <section aria-label={`${installer.label} Install Guide`} className="mt-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-electric">
            3-Step Setup on {installer.label}
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {installer.installSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-white/10 bg-card/85 p-6"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-electric/50 bg-electric/15 font-mono text-xs font-bold text-electric">
                  {step.step}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-wide text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-400">{step.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
