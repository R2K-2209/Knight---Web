"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { triggerNonBlockingDownload, type PrimaryOS } from "@/config/knight";

const MATRIX_GLYPHS = "01<>/\\|:+#%=";
const DISSOLVE_DURATION_MS = 450;

export interface CtaTearButtonProps {
  label: string;
  href?: string;
  downloadOs?: PrimaryOS;
  onClick?: () => void;
  leadingIcon?: ReactNode;
  variant?: "primary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
}

function segmentGraphemes(text: string): string[] {
  if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
    const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (entry) => entry.segment);
  }
  return Array.from(text);
}

/**
 * Medal-inspired .cta-tear conversion button:
 * - Clean solid white pill in rest state
 * - Hover: #38f9ff SVG perimeter stroke trace + staggered Intl.Segmenter character flip + >> chevrons
 * - Click: 450ms Canvas 2D ASCII/pixel dissolve -> non-blocking download trigger -> route push
 */
export function CtaTearButton({
  label,
  href = "/download/thank-you",
  downloadOs,
  onClick,
  leadingIcon,
  variant = "primary",
  size = "md",
  className = "",
}: CtaTearButtonProps) {
  const router = useRouter();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const isMountedRef = useRef(true);
  const [isDissolving, setIsDissolving] = useState(false);

  const graphemes = useMemo(() => segmentGraphemes(label), [label]);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const completeAction = () => {
    if (!isMountedRef.current) {
      return;
    }
    if (downloadOs) {
      triggerNonBlockingDownload(downloadOs);
    }
    onClick?.();
    setIsDissolving(false);
    router.push(href);
  };

  const handleClick = () => {
    if (isDissolving) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const button = buttonRef.current;
    const canvas = canvasRef.current;

    if (reducedMotion || !button || !canvas) {
      completeAction();
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      completeAction();
      return;
    }

    const rect = button.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    setIsDissolving(true);

    const cell = 8;
    const cols = Math.ceil(width / cell);
    const rows = Math.ceil(height / cell);
    const startTime = performance.now();

    const drawFrame = (now: number) => {
      if (!isMountedRef.current) {
        return;
      }

      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / DISSOLVE_DURATION_MS);

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(8, 9, 11, 0.86)";
      ctx.fillRect(0, 0, width, height);

      ctx.font = '700 9px "IBM Plex Mono", monospace';
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const xNorm = cols <= 1 ? 0 : c / (cols - 1);
          const sweep = progress * 1.45 - xNorm * 0.45;
          if (sweep <= 0 || sweep >= 1) {
            continue;
          }

          const seed = (c * 31 + r * 17 + Math.floor(elapsed / 42)) % MATRIX_GLYPHS.length;
          const glyph = MATRIX_GLYPHS[seed];
          const isCyan = (c + r) % 3 !== 0;

          ctx.fillStyle = isCyan ? "#b0f837" : "#ffffff";
          ctx.globalAlpha = 1 - Math.abs(sweep - 0.5) * 1.3;
          ctx.fillText(glyph, c * cell + cell * 0.5, r * cell + cell * 0.5);
        }
      }
      ctx.globalAlpha = 1;

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(drawFrame);
      } else {
        rafRef.current = null;
        ctx.clearRect(0, 0, width, height);
        completeAction();
      }
    };

    rafRef.current = window.requestAnimationFrame(drawFrame);
  };

  const sizeClasses =
    size === "sm"
      ? "px-4 py-2 text-[13px]"
      : size === "lg"
        ? "px-7 py-3.5 text-[15px]"
        : "px-5 py-2.5 text-sm";

  const variantClasses =
    variant === "outline"
      ? "border border-electric/50 bg-[#111111]/85 text-white hover:border-transparent hover:bg-[#08090b] hover:text-white"
      : "border border-white/15 bg-white text-obsidian hover:border-transparent hover:bg-[#08090b] hover:text-white";

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={label}
      onClick={handleClick}
      disabled={isDissolving}
      aria-busy={isDissolving}
      className={`cta-tear inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg font-sans font-semibold tracking-tight disabled:cursor-wait ${sizeClasses} ${variantClasses} ${className}`}
    >
      <span aria-hidden="true" className="cta-tear-orbit">
        <span className="cta-tear-orbit-spinner" />
        <span className="cta-tear-orbit-mask" />
      </span>

      {leadingIcon ? (
        <span className={`relative z-10 inline-flex shrink-0 ${isDissolving ? "opacity-0" : "opacity-100"}`}>
          {leadingIcon}
        </span>
      ) : null}

      <span
        aria-hidden="true"
        className={`relative z-10 inline-flex items-center ${isDissolving ? "opacity-0" : "opacity-100"}`}
      >
        {graphemes.map((char, idx) => {
          const displayChar = char === " " ? "\u00A0" : char;
          const style = { "--char-index": idx } as CSSProperties;
          return (
            <span key={`${idx}-${char}`} className="cta-tear-char" style={style}>
              <span className="cta-tear-char-inner">{displayChar}</span>
              <span className="cta-tear-char-clone" aria-hidden="true">
                {displayChar}
              </span>
            </span>
          );
        })}
      </span>

      <span
        aria-hidden="true"
        className={`cta-tear-chevrons relative z-10 font-mono text-[0.85em] font-bold ${
          variant === "outline" ? "text-electric" : "text-obsidian"
        } ${isDissolving ? "opacity-0" : "opacity-100"}`}
      >
        &gt;&gt;
      </span>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 h-full w-full ${
          isDissolving ? "opacity-100" : "opacity-0"
        }`}
      />
    </button>
  );
}
