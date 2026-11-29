"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type TelemetryStage =
  | "shield"
  | "engine"
  | "control"
  | "ecosystem"
  | "modes"
  | "timeline"
  | "dashboard"
  | "benefits"
  | "stats"
  | "faq"
  | null;

type ActiveTelemetryStage = Exclude<TelemetryStage, null>;

const ORDERED_STAGES: readonly ActiveTelemetryStage[] = [
  "shield",
  "engine",
  "control",
  "ecosystem",
  "modes",
  "timeline",
  "dashboard",
  "benefits",
  "stats",
  "faq",
];

const STAGE_LABELS: Record<ActiveTelemetryStage, string> = {
  shield: "01 SHIELD",
  engine: "02 ENGINE",
  control: "03 CONTROL",
  ecosystem: "04 ECOSYSTEM",
  modes: "05 MODES",
  timeline: "06 TIMELINE",
  dashboard: "07 DASHBOARD",
  benefits: "08 BENEFITS",
  stats: "09 STATS",
  faq: "10 FAQ",
};

const BINARY_TARGET = "01001011 01001110";
const CHEVRON_INDICES = [0, 1, 2, 3, 4, 5, 6, 7];

function isTelemetryStageId(id: string): id is ActiveTelemetryStage {
  return (ORDERED_STAGES as readonly string[]).includes(id);
}

/**
 * Fixed bottom HUD readout visible across #shield ("01 SHIELD") through #faq ("10 FAQ")
 * with animated lime chevrons, bit-by-bit binary KN scanner, and automatic footer hide guard.
 */
export function ScrollTelemetryHud() {
  const reducedMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState<TelemetryStage>(null);
  const binaryRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const visibleRatios: Record<ActiveTelemetryStage, number> = {
      shield: 0,
      engine: 0,
      control: 0,
      ecosystem: 0,
      modes: 0,
      timeline: 0,
      dashboard: 0,
      benefits: 0,
      stats: 0,
      faq: 0,
    };

    const isShieldUncovered = () => {
      const shieldEl = document.getElementById("shield");
      if (!shieldEl) return false;
      const vh = window.innerHeight || 900;
      const rect = shieldEl.getBoundingClientRect();
      return rect.top <= vh * 0.22 && rect.bottom >= vh * 0.25;
    };

    const isCurtainOverFooter = (vh: number): boolean => {
      const faqEl = document.getElementById("faq");
      if (faqEl && faqEl.getBoundingClientRect().bottom <= vh * 0.48) {
        return true;
      }
      const seamEl = document.getElementById("knight-curtain-seam");
      if (seamEl && seamEl.getBoundingClientRect().top <= vh * 0.52) {
        return true;
      }
      return false;
    };

    const resolveFallbackStageFromDom = (): TelemetryStage => {
      const vh = window.innerHeight || 900;
      if (isCurtainOverFooter(vh)) {
        return null;
      }

      let bestStage: TelemetryStage = null;
      let bestOverlap = 0;

      for (const stageId of ORDERED_STAGES) {
        const el = document.getElementById(stageId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (stageId === "shield" && rect.top > vh * 0.22) {
          continue;
        }
        const bandTop = vh * 0.18;
        const bandBottom = vh * 0.82;
        const overlap = Math.min(rect.bottom, bandBottom) - Math.max(rect.top, bandTop);
        if (overlap > bestOverlap) {
          bestOverlap = overlap;
          bestStage = stageId;
        }
      }

      return bestOverlap > 40 ? bestStage : null;
    };

    const pickHighestVisibleStage = (): TelemetryStage => {
      const vh = window.innerHeight || 900;
      if (isCurtainOverFooter(vh)) {
        return null;
      }

      let bestStage: TelemetryStage = null;
      let bestRatio = 0.16;
      for (const stageId of ORDERED_STAGES) {
        if (stageId === "shield" && !isShieldUncovered()) {
          continue;
        }
        const ratio = visibleRatios[stageId];
        if (ratio >= bestRatio) {
          bestRatio = ratio;
          bestStage = stageId;
        }
      }
      return bestStage;
    };

    let wasOverFooter = isCurtainOverFooter(window.innerHeight || 900);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (isTelemetryStageId(id)) {
            visibleRatios[id] = entry.isIntersecting ? entry.intersectionRatio : 0;
          }
        }
        const vh = window.innerHeight || 900;
        const overFooter = isCurtainOverFooter(vh);
        wasOverFooter = overFooter;
        if (overFooter) {
          setActiveStage((prev) => (prev === null ? prev : null));
          return;
        }
        const nextStage = pickHighestVisibleStage();
        const resolved = nextStage !== null ? nextStage : resolveFallbackStageFromDom();
        setActiveStage((prev) => (prev === resolved ? prev : resolved));
      },
      { threshold: [0, 0.16, 0.35, 0.6] },
    );

    const observedElements = new Set<Element>();

    const bindTargets = () => {
      for (const stageId of ORDERED_STAGES) {
        const el = document.getElementById(stageId);
        if (el && !observedElements.has(el)) {
          observedElements.add(el);
          observer.observe(el);
        }
      }
    };

    bindTargets();

    const mutationObserver = new MutationObserver(() => {
      bindTargets();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const onStageEvent = (event: Event) => {
      const custom = event as CustomEvent<{ stage: TelemetryStage }>;
      if (custom.detail && "stage" in custom.detail) {
        const vh = window.innerHeight || 900;
        const overFooter = isCurtainOverFooter(vh);
        wasOverFooter = overFooter;
        if (overFooter) {
          setActiveStage((prev) => (prev === null ? prev : null));
          return;
        }
        if (custom.detail.stage === null) {
          const resolved = resolveFallbackStageFromDom();
          setActiveStage((prev) => (prev === resolved ? prev : resolved));
        } else {
          const next = custom.detail.stage;
          setActiveStage((prev) => (prev === next ? prev : next));
        }
      }
    };

    const onScroll = () => {
      const vh = window.innerHeight || 900;
      const overFooter = isCurtainOverFooter(vh);
      if (overFooter === wasOverFooter) {
        return;
      }
      wasOverFooter = overFooter;
      if (overFooter) {
        setActiveStage((prev) => (prev === null ? prev : null));
      } else {
        const nextStage = pickHighestVisibleStage();
        const resolved = nextStage !== null ? nextStage : resolveFallbackStageFromDom();
        setActiveStage((prev) => (prev === resolved ? prev : resolved));
      }
    };

    window.addEventListener("knight:telemetry-stage", onStageEvent);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("knight:telemetry-stage", onStageEvent);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const target = binaryRef.current;
    if (!target) {
      return;
    }

    if (activeStage === null || reducedMotion) {
      target.textContent = BINARY_TARGET;
      return;
    }

    let step = 0;
    const intervalId = window.setInterval(() => {
      step = (step + 1) % (BINARY_TARGET.length + 6);
      if (!binaryRef.current) {
        return;
      }
      if (step >= BINARY_TARGET.length) {
        binaryRef.current.textContent = BINARY_TARGET;
        return;
      }
      const revealed = BINARY_TARGET.slice(0, step);
      const tail = BINARY_TARGET.slice(step)
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          return (step + idx) % 2 === 0 ? "1" : "0";
        })
        .join("");
      binaryRef.current.textContent = `${revealed}${tail}`;
    }, 110);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [activeStage, reducedMotion]);

  const stageLabel = activeStage ? STAGE_LABELS[activeStage] : "01 SHIELD";
  const visible = activeStage !== null;

  return (
    <div
      aria-hidden={!visible}
      className={`pointer-events-none fixed bottom-4 left-1/2 z-40 -translate-x-1/2 transition-[transform,opacity] duration-300 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <div className="flex items-center gap-4 rounded-full border border-electric/35 bg-[#111111]/88 px-4 py-2 backdrop-blur-md shadow-[0_10px_30px_rgba(176,248,55,0.12)]">
        <div className="flex items-center font-mono text-xs font-bold text-electric" aria-hidden="true">
          {CHEVRON_INDICES.map((idx) => {
            const style = { "--chevron-index": idx } as CSSProperties;
            return (
              <span
                key={idx}
                style={style}
                className={`knight-telemetry-chevron ${idx === 6 ? "ml-1" : ""}`}
              >
                &gt;
              </span>
            );
          })}
        </div>

        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-electric">
          {stageLabel}
        </span>

        <span
          ref={binaryRef}
          className="hidden font-mono text-[11px] tracking-[0.14em] text-zinc-300 sm:inline"
        >
          {BINARY_TARGET}
        </span>
      </div>
    </div>
  );
}
