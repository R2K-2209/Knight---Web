"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { Monitor, Smartphone } from "lucide-react";
import { INSTALLERS, type PrimaryOS } from "@/config/knight";
import { clamp01 } from "@/lib/scroll-math";
import { DEFAULT_THREAT_SPEC, type ThreatVideoSpec } from "@/lib/threat-videos";
import { useClientOS } from "@/lib/use-client-os";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { CtaTearButton } from "@/components/CtaTearButton";
import { ThreatVideoCanvas } from "@/components/ThreatVideoCanvas";
import {
  KnightUniverseCanvas,
  type HeroWaveMetrics,
} from "@/components/KnightUniverseCanvas";

const PLATFORM_ORDER: readonly PrimaryOS[] = ["windows", "ios", "android"];
const WIPE_BLOCKS = Array.from({ length: 24 }, (_, idx) => idx);

export function HeroTracerShell() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const foregroundRef = useRef<HTMLDivElement | null>(null);
  const flyCardRef = useRef<HTMLDivElement | null>(null);
  const isFlyVisibleRef = useRef(false);
  const detectedOs = useClientOS();
  const reducedMotion = useReducedMotion();
  const activeInstaller = INSTALLERS[detectedOs];
  const [selectedThreat, setSelectedThreat] = useState<ThreatVideoSpec>(DEFAULT_THREAT_SPEC);
  const [measuredAspect, setMeasuredAspect] = useState<number | null>(null);
  const [flyActive, setFlyActive] = useState(false);

  useEffect(() => {
    const onThreatSelected = (event: Event) => {
      const detail = (event as CustomEvent<ThreatVideoSpec>).detail;
      if (detail) {
        setSelectedThreat(detail);
        setMeasuredAspect(null);
      }
    };
    window.addEventListener("knight:selected-threat", onThreatSelected);
    return () => window.removeEventListener("knight:selected-threat", onThreatSelected);
  }, []);

  useEffect(() => {
    if (!reducedMotion) return;
    const sticky = stickyRef.current;
    if (sticky) {
      sticky.style.opacity = "1";
    }
  }, [reducedMotion]);

  const handleWaveMetrics = useCallback(
    ({ waveProgress, lockOrigin }: HeroWaveMetrics) => {
      if (reducedMotion) return;
      const sticky = stickyRef.current;
      const foreground = foregroundRef.current;
      const flyCard = flyCardRef.current;
      if (!sticky || !foreground) return;

      const dimProgress = clamp01(waveProgress * 1.45);
      const blurPx = dimProgress * 5.5;
      foreground.style.opacity = String(Math.max(0.18, 1 - dimProgress * 0.82).toFixed(3));
      foreground.style.filter = blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : "none";
      foreground.style.transform = `translate3d(0, ${(-dimProgress * 16).toFixed(1)}px, 0) scale(${(1 - dimProgress * 0.05).toFixed(4)})`;

      // Seamlessly fly whichever Hero video was active on screen directly into #shield-card-anchor
      if (flyCard) {
        const cardT = clamp01((waveProgress - 0.01) / 0.96);
        const shouldBeActive = cardT > 0.005 && waveProgress < 0.995;
        if (shouldBeActive !== isFlyVisibleRef.current) {
          isFlyVisibleRef.current = shouldBeActive;
          setFlyActive(shouldBeActive);
        }

        if (!shouldBeActive) {
          flyCard.style.opacity = "0";
        } else {
          const ease = cardT * cardT * (3 - 2 * cardT);
          const vh = window.innerHeight || 900;
          const anchor = document.getElementById("shield-card-anchor");
          const shieldStage = document.getElementById("shield-stage");

          let targetDx = 0;
          let targetDy = 0;
          let targetScale = 0.92;

          if (anchor && shieldStage) {
            const ar = anchor.getBoundingClientRect();
            const sr = shieldStage.getBoundingClientRect();
            const cardRect = flyCard.getBoundingClientRect();
            if (ar.width > 40 && cardRect.width > 40) {
              const anchorCx = ar.left + ar.width * 0.5;
              const anchorLockedCy = ar.top - sr.top + ar.height * 0.5;
              const baseCx = (window.innerWidth || 1440) * 0.5;
              const baseCy = vh * 0.5;
              targetDx = anchorCx - baseCx;
              targetDy = anchorLockedCy - baseCy;
              targetScale = (ar.width / 740) * 0.92;
            }
          }

          const startDx = lockOrigin.dx;
          const startDy = lockOrigin.dy;
          const startScale = lockOrigin.scale;

          const curDx = startDx + (targetDx - startDx) * ease;
          const curDy = startDy + (targetDy - startDy) * ease;
          const curScale = startScale + (targetScale - startScale) * ease;
          const rotY = -14 * ease;
          const rotX = 5 * ease;
          const fadeIn = clamp01(cardT / 0.12);

          flyCard.style.opacity = String(fadeIn.toFixed(3));
          flyCard.style.transform = `translate3d(${curDx.toFixed(1)}px, ${curDy.toFixed(1)}px, 0) perspective(1350px) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) scale(${curScale.toFixed(4)})`;
        }
      }

      if (waveProgress >= 0.995) {
        sticky.style.opacity = "0";
        sticky.style.visibility = "hidden";
        sticky.style.pointerEvents = "none";
        sticky.style.zIndex = "0";
      } else {
        sticky.style.opacity = "1";
        sticky.style.visibility = "visible";
        sticky.style.pointerEvents = "auto";
        sticky.style.zIndex = "28";
      }
    },
    [reducedMotion],
  );

  const osIcon =
    detectedOs === "windows" ? (
      <Monitor className="h-4 w-4" aria-hidden="true" />
    ) : (
      <Smartphone className="h-4 w-4" aria-hidden="true" />
    );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={reducedMotion ? "relative min-h-svh text-center" : "relative h-[172svh] text-center"}
    >
      <div
        ref={stickyRef}
        className="sticky top-0 z-[28] flex h-svh flex-col items-center justify-center overflow-hidden bg-obsidian px-6"
      >
        <div
          id="hero-stage"
          data-hero-stage="phase-2-sphere-slot"
          className="absolute inset-0"
        >
          <KnightUniverseCanvas onWaveMetrics={handleWaveMetrics} />
        </div>

        <div
          ref={foregroundRef}
          className="pointer-events-none relative z-[5] mx-auto flex max-w-5xl flex-col items-center will-change-transform"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-16 -inset-y-10 -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(8,9,11,0.44)_0%,rgba(8,9,11,0.18)_48%,transparent_76%)] blur-xl"
          />
          <div className="relative inline-block px-2 py-1">
            <h1
              className={`font-display text-[clamp(34px,5.4vw,78px)] font-black uppercase leading-[1.06] tracking-[0.025em] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.9)] ${
                reducedMotion ? "" : "knight-headline-chromatic"
              }`}
            >
              <span className="block">Every Search</span>
              <span className="block">Shielded Instantly</span>
            </h1>

            {!reducedMotion ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 grid grid-cols-12 grid-rows-2 gap-0.5"
              >
                {WIPE_BLOCKS.map((idx) => {
                  const style = { "--block-index": idx } as CSSProperties;
                  return (
                    <span
                      key={idx}
                      style={style}
                      className={`knight-pixel-wipe-block block h-full w-full ${
                        idx % 5 === 0 ? "bg-electric" : "bg-obsidian"
                      }`}
                    />
                  );
                })}
              </div>
            ) : null}
          </div>

          <div className="pointer-events-auto mt-8 flex flex-col items-center gap-4">
            <CtaTearButton
              label={activeInstaller.ctaLabel}
              leadingIcon={osIcon}
              downloadOs={detectedOs}
              href={`/download/thank-you?os=${detectedOs}`}
              size="lg"
            />

            <div
              aria-label="Supported Platforms"
              className="flex items-center justify-center gap-5 font-sans text-xs font-medium text-muted"
            >
              {PLATFORM_ORDER.map((osKey) => {
                const item = INSTALLERS[osKey];
                const isActive = osKey === detectedOs;
                return (
                  <Link
                    key={osKey}
                    href={item.downloadRoute}
                    className={`inline-flex items-center gap-1.5 transition-colors ${
                      isActive ? "text-white" : "text-muted hover:text-white"
                    }`}
                  >
                    {osKey === "windows" ? (
                      <Monitor className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                    ) : (
                      <Smartphone className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                    )}
                    <span>{item.shortLabel}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamically chosen Hero hazard video gliding into #shield monitor */}
        <div
          ref={flyCardRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none fixed top-1/2 left-1/2 z-[14] w-[740px] max-w-[90vw] -translate-x-1/2 -translate-y-1/2 will-change-transform"
        >
          <div className="relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0b0d13] shadow-[0_30px_100px_rgba(0,0,0,0.88)]">
            <div className="flex h-[36px] shrink-0 items-center justify-between border-b border-white/10 bg-[#141720]/95 px-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-alert/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-safe/85" />
              </div>
              <div className="rounded-md bg-black/35 px-3 py-1 font-mono text-[11px] text-zinc-300/90">
                {selectedThreat.url}
              </div>
              <span className="rounded-full bg-safe/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-safe/90">
                SafeSearch ON
              </span>
            </div>

            <div className="flex flex-col gap-2 bg-[#0b0d13] p-2.5">
              <div
                style={{
                  aspectRatio: String(measuredAspect ?? selectedThreat.aspectRatio ?? 16 / 9),
                }}
                className="relative w-full overflow-hidden rounded-lg border border-white/10 bg-[#0b0d13]"
              >
                <ThreatVideoCanvas
                  spec={selectedThreat}
                  active={flyActive}
                  onAspectRatio={setMeasuredAspect}
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="truncate rounded-md border border-white/[0.06] bg-white/[0.04] px-2.5 py-1.5 text-left font-mono text-[10px] text-zinc-300/90">
                  {selectedThreat.footerLeft}
                </div>
                <div className="truncate rounded-md border border-white/[0.06] bg-white/[0.04] px-2.5 py-1.5 text-left font-mono text-[10px] text-zinc-300/90">
                  {selectedThreat.footerCenter}
                </div>
                <div className="truncate rounded-md border border-white/[0.06] bg-white/[0.04] px-2.5 py-1.5 text-left font-mono text-[10px] text-zinc-300/90">
                  {selectedThreat.footerRight}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
