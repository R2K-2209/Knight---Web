"use client";

import { useState } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

interface KnightEmblemSvgProps {
  className?: string;
}

/**
 * Vector silhouette matching the beveled metallic shield and angular knight visor of Logo.png.
 */
export function KnightEmblemSvg({ className = "h-7 w-6" }: KnightEmblemSvgProps) {
  return (
    <svg
      viewBox="0 0 64 78"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Outer beveled shield frame */}
      <path
        d="M32 3L60 13.5V34.5C60 54.5 47.8 68.5 32 75C16.2 68.5 4 54.5 4 34.5V13.5L32 3Z"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M32 9L54 17.5V34C54 50.5 44 62 32 67.5C20 62 10 50.5 10 34V17.5L32 9Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.45"
        strokeLinejoin="round"
      />
      {/* Inner Knight helm crown */}
      <path
        d="M32 21L46 27.5V44.5L32 54.5L18 44.5V27.5L32 21Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Medal-matched lime visor slit */}
      <path
        d="M21 31.5L32 36L43 31.5V36L32 40.5L21 36V31.5Z"
        fill="#b0f837"
      />
      {/* Breathing vents */}
      <path
        d="M23.5 41.5V48.5M28 43V51M36 43V51M40.5 41.5V48.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface KnightLogoMarkProps {
  showWordmark?: boolean;
  showGlitch?: boolean;
  className?: string;
}

export function KnightLogoMark({
  showWordmark = true,
  showGlitch = true,
  className = "",
}: KnightLogoMarkProps) {
  const [hovered, setHovered] = useState(false);
  const reducedMotion = useReducedMotion();

  const glitchActive = showGlitch && !reducedMotion;

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative inline-flex items-center gap-2.5 select-none ${className}`}
    >
      <span className="relative inline-flex items-center justify-center">
        <KnightEmblemSvg className="h-7 w-6 text-current" />
        {glitchActive ? (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 flex items-center justify-center text-electric ${
              hovered ? "translate-x-[1.5px] opacity-75" : "knight-logo-scan"
            }`}
          >
            <KnightEmblemSvg className="h-7 w-6" />
          </span>
        ) : null}
      </span>
      {showWordmark ? (
        <span className="relative inline-flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/wordmark-knight.png"
            alt="KNIGHT"
            className={`pointer-events-none block h-6 w-[74px] select-none object-fill transition-transform duration-200 sm:h-7 sm:w-[86px] ${
              glitchActive && hovered ? "scale-[1.03]" : ""
            }`}
          />
        </span>
      ) : null}
    </span>
  );
}
