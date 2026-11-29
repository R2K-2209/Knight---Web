"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronsRight,
  ExternalLink,
  Monitor,
  ShieldCheck,
  Smartphone,
  Volume2,
  VolumeX,
} from "lucide-react";
import { BRAND_NAME, INSTALLERS, PARENT_DASHBOARD_URL } from "@/config/knight";
import {
  SHIELD_ARMOR_SKINS,
  shouldEnableCurtainSticky,
  type ArmorSkinId,
} from "@/lib/phase4-trust";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { KnightShieldCoreCanvas } from "@/components/KnightShieldCoreCanvas";

const FOOTER_LINK_COLUMNS = [
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about", external: false },
      { label: "Careers", href: "/careers", external: false },
      { label: "Blog", href: "/blog", external: false },
      { label: "Press Kit", href: "/press", external: false },
    ],
  },
  {
    heading: "Product",
    links: [
      { label: "Features", href: "#shield", external: false },
      { label: "Knight Browser", href: "/download", external: false },
      { label: "Mobile App", href: "/download/ios", external: false },
      { label: "Download Windows", href: INSTALLERS.windows.downloadRoute || "/download", external: false },
      { label: "Download iOS", href: INSTALLERS.ios.downloadRoute || "/download/ios", external: false },
      { label: "Download Android", href: INSTALLERS.android.downloadRoute || "/download/android", external: false },
      { label: "Install Guide", href: "/download", external: false },
      { label: "Knight Premium", href: "/premium", external: false },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Compare Browsers", href: "/compare", external: false },
      { label: "Learn", href: "/learn", external: false },
      { label: "What's New", href: "/changelog", external: false },
      { label: "Best Child Browsers", href: "/guides/child-browsers", external: false },
      { label: "Parental Controls Guide", href: "/guides/parental-controls", external: false },
      { label: "Knight vs Chrome", href: "/compare/chrome", external: false },
      { label: "Parent Dashboard", href: PARENT_DASHBOARD_URL, external: true },
      { label: "Developer SDK", href: "/sdk", external: false },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help Center", href: "/help", external: false },
      { label: "Contact", href: "/contact", external: false },
      { label: "Status", href: "/status", external: false },
      { label: "Terms", href: "/terms", external: false },
      { label: "Privacy", href: "/privacy", external: false },
      { label: "Security", href: "/security", external: false },
      { label: "Takedown Policy", href: "/takedown", external: false },
      { label: "Cookie Policy", href: "/cookies", external: false },
    ],
  },
] as const;

const TOP_RULER_DOTS = [0, 1, 2, 3, 4, 5, 6] as const;

const KNIGHT_BUST_MODELS = [
  { id: "varkhen", name: "Varkhen", url: "/models/knight-bust.glb" },
  { id: "aurencast", name: "Aurencast", url: "/models/knight-ivory-bust.glb" },
  { id: "haldreon", name: "Haldreon", url: "/models/knight-halo-bust.glb" },
] as const;

const KNIGHT_MODEL_URLS = KNIGHT_BUST_MODELS.map((m) => m.url);

/**
 * Sticky curtain-reveal <footer> (`TRST-03`) styled to the exact Medal.tv composition:
 * pure #111111 -> #1b1b1b -> #202020 backdrop, 4 clean columns & CTA on top (~70%),
 * monumental full-width #ebebeb KNIGHT display wordmark at bottom (~30%), centered open
 * rotating 3D Knight bust (clicking cycles Varkhen -> Aurencast -> Haldreon), and © 2026 seal.
 */
export function KnightCurtainFooter() {
  const footerRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  const [canStick, setCanStick] = useState(false);
  const [activeSkin, setActiveSkin] = useState<ArmorSkinId>("obsidian-chrome");
  const [modelIndex, setModelIndex] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const activeKnightModel = KNIGHT_BUST_MODELS[modelIndex] ?? KNIGHT_BUST_MODELS[0];
  const handleCycleKnight = () => {
    setModelIndex((prev) => (prev + 1) % KNIGHT_BUST_MODELS.length);
  };

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) {
      return;
    }

    const syncStickySafety = () => {
      const uncappedHeight = Math.max(
        footer.getBoundingClientRect().height,
        footer.scrollHeight,
      );
      const vh = window.innerHeight || 900;
      const vw = window.innerWidth || 1440;
      const next = shouldEnableCurtainSticky(uncappedHeight, vh, vw, reducedMotion);
      setCanStick((prev) => (prev === next ? prev : next));
    };

    const resizeObserver = new ResizeObserver(() => {
      syncStickySafety();
    });
    resizeObserver.observe(footer);
    window.addEventListener("resize", syncStickySafety, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", syncStickySafety);
    };
  }, [reducedMotion]);

  const handleFocusCapture = () => {
    if (!canStick) {
      return;
    }

    const maxScrollY = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    if (Math.abs(window.scrollY - maxScrollY) <= 4) {
      return;
    }

    const lenis = (
      window as unknown as {
        __knightLenis?: { scrollTo: (y: number) => void };
      }
    ).__knightLenis;

    if (lenis && typeof lenis.scrollTo === "function") {
      lenis.scrollTo(maxScrollY);
    } else {
      window.scrollTo({
        top: maxScrollY,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <footer
      ref={footerRef}
      onFocusCapture={handleFocusCapture}
      style={{
        backgroundColor: "#111111",
        backgroundImage:
          "radial-gradient(50% 44% at 50% 62%, rgba(62, 65, 72, 0.44) 0%, rgba(36, 38, 43, 0.24) 46%, rgba(17, 17, 17, 0) 78%), linear-gradient(180deg, #111111 0%, #111111 32%, #161616 48%, #1b1b1b 60%, #202020 75%, #181818 100%)",
      }}
      className={`${
        canStick ? "sticky bottom-0 z-[10] min-h-[91svh]" : "relative z-[25] min-h-[94svh]"
      } flex flex-col justify-between overflow-x-clip border-t border-white/[0.08] bg-[#111111] text-white`}
    >
      {/* Subtle Top Ruler Micro-Dots & Right Chevron Strip */}
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 pt-4 sm:px-8 lg:px-12">
        <div className="flex flex-1 items-center justify-between pr-6">
          {TOP_RULER_DOTS.map((idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className={`h-1 w-1 rounded-[1px] bg-zinc-300/80 ${idx % 2 === 1 ? "hidden sm:inline-block" : ""}`}
            />
          ))}
        </div>
        <Link
          href="#hero"
          aria-label="Back to top of Knight Browser"
          className="inline-flex items-center text-zinc-300 transition-colors hover:text-white"
        >
          <ChevronsRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Upper 70%: Matte #111111 -> #161616 Conversion Block & 4 Clean Navigation Columns */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-6 pb-4 sm:px-8 lg:px-12 lg:pt-8 lg:pb-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Top-Left CTA Stack */}
          <div className="flex flex-col items-start gap-5 lg:col-span-4">
            <h2 className="font-mono text-base font-medium uppercase leading-snug tracking-[0.06em] text-zinc-100 sm:text-lg">
              READY TO BROWSE SAFELY?
              <br />
              IT&apos;S FREE.
            </h2>

            <Link
              href="/download"
              className="inline-flex items-center gap-2 rounded-xl bg-[#d9d9d9] px-5 py-2.5 text-xs font-semibold text-[#111111] shadow-sm transition hover:bg-[#ebebeb] sm:text-sm"
            >
              <span>Download {BRAND_NAME}</span>
              <span aria-hidden="true" className="font-mono text-xs">
                &gt;&gt;
              </span>
            </Link>

            {/* Minimal Icon Row + Subtle Sound / Armor Finish Controls */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1 text-zinc-400">
              <Link href="/download" aria-label="Windows Installer" className="hover:text-white">
                <Monitor className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/download/ios" aria-label="iOS App" className="hover:text-white">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={PARENT_DASHBOARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Parent Dashboard"
                className="hover:text-white"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </a>

              <span aria-hidden="true" className="text-zinc-700">
                |
              </span>

              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                {SHIELD_ARMOR_SKINS.map((skin) => {
                  const selected = activeSkin === skin.id;
                  return (
                    <button
                      key={skin.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveSkin(skin.id)}
                      className={`cursor-pointer transition-colors ${
                        selected ? "text-white font-semibold" : "text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      {skin.badge}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                aria-pressed={soundEnabled}
                aria-label={soundEnabled ? "Mute Knight pulse sound" : "Enable Knight pulse sound"}
                onClick={() => setSoundEnabled((prev) => !prev)}
                className="cursor-pointer text-zinc-400 transition-colors hover:text-white"
              >
                {soundEnabled ? (
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Subtle 3-Knight Switcher (click statue or label to swap) */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
              <span>Knight:</span>
              {KNIGHT_BUST_MODELS.map((model, idx) => {
                const selected = idx === modelIndex;
                return (
                  <button
                    key={model.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setModelIndex(idx)}
                    className={`cursor-pointer transition-colors ${
                      selected ? "font-semibold text-zinc-100" : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {model.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 4 Clean Navigation Columns */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_LINK_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-200">
                  {col.heading}
                </h3>
                <ul className="mt-3 space-y-1.5 text-xs text-zinc-400 sm:text-[13px]">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 transition-colors hover:text-white"
                        >
                          <span>{item.label}</span>
                          <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                        </a>
                      ) : item.href.startsWith("/") ? (
                        <Link href={item.href} className="transition-colors hover:text-white">
                          {item.label}
                        </Link>
                      ) : (
                        <a href={item.href} className="transition-colors hover:text-white">
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom ~30%: Monumental Light-Grey Edge-to-Edge KNIGHT Wordmark + Centered Open 3D Knight + Dotted © Seal */}
      <div className="relative mt-auto w-full pt-10 sm:pt-14">
        {/* Centered Open 3D Knight Bust standing cleanly over the light-grey KNIGHT letters (click to switch) */}
        <div className="pointer-events-auto relative z-20 mx-auto -mb-20 flex justify-center sm:-mb-28 md:absolute md:bottom-0 md:left-1/2 md:mb-0 md:-translate-x-1/2">
          <KnightShieldCoreCanvas
            activeSkinId={activeSkin}
            soundEnabled={soundEnabled}
            modelUrl={activeKnightModel.url}
            preloadUrls={KNIGHT_MODEL_URLS}
            onModelClick={handleCycleKnight}
            curtainSeamId="knight-curtain-seam"
            className="h-[260px] w-[300px] sm:h-[310px] sm:w-[360px] lg:h-[350px] lg:w-[430px] xl:h-[390px] xl:w-[480px]"
          />
        </div>

        {/* Full-Width KNIGHT — hand-crafted geometric SVG letterforms, no font used */}
        <div className="relative z-10 w-full px-1 sm:px-3">
          <svg
            viewBox="0 0 1200 210"
            aria-hidden="true"
            className="pointer-events-none block h-[clamp(86px,17.5vw,240px)] w-full select-none overflow-visible"
          >
            <g fill="#ebebeb">

              {/* ═══ K  (x 20 – 168) ═══
                  Left stem + upper diagonal arm + lower diagonal arm           */}
              <rect x="20"  y="10" width="36" height="180" />
              {/* upper arm: parallelogram from stem-mid up to top-right */}
              <polygon points="56,76  56,106  165,10  165,40" />
              {/* lower arm: parallelogram from stem-mid down to bottom-right */}
              <polygon points="56,106  56,136  165,190  165,162" />

              {/* ═══ N  (x 243 – 388) ═══
                  Two vertical stems + a 36-px-wide diagonal band drawn first
                  so stems render on top and cover the overlap cleanly          */}
              <polygon points="279,10  315,10  352,190  316,190" />
              <rect x="243" y="10" width="36" height="180" />
              <rect x="352" y="10" width="36" height="180" />

              {/* ═══ I  (x 466 – 521) ═══
                  Sword-point hexagon — top & bottom are pointed like a dagger.
                  Unique to Knight; no other letter in KNIGHT has this shape.   */}
              <polygon points="466,46  493,10  521,46  521,154  493,190  466,154" />

              {/* ═══ G  (x 599 – 749) ═══
                  C-frame + crossbar in the lower-right quadrant                */}
              {/* left vertical */}
              <rect x="599" y="10"  width="36" height="180" />
              {/* top horizontal */}
              <rect x="635" y="10"  width="114" height="36" />
              {/* bottom horizontal */}
              <rect x="635" y="154" width="114" height="36" />
              {/* right lower vertical (y 100 → bottom-horiz) */}
              <rect x="713" y="100" width="36"  height="54" />
              {/* crossbar (the distinctive G bar pointing inward) */}
              <rect x="669" y="100" width="80"  height="36" />

              {/* ═══ H  (x 827 – 972) ═══
                  Two stems + centred crossbar                                  */}
              <rect x="827" y="10"  width="36" height="180" />
              <rect x="936" y="10"  width="36" height="180" />
              {/* crossbar vertically centred at y 82–118 */}
              <rect x="863" y="82"  width="73" height="36" />

              {/* ═══ T  (x 1050 – 1180) ═══
                  Full-width top bar + centred vertical stem                    */}
              <rect x="1050" y="10" width="130" height="36" />
              {/* stem centred: 1050 + (130-36)/2 = 1097 */}
              <rect x="1097" y="10" width="36"  height="180" />

            </g>

            {/* hairline baseline anchor — binds all letters to a single ground plane */}
            <line x1="14" y1="198" x2="1186" y2="198" stroke="#ebebeb" strokeWidth="1" opacity="0.18" />
          </svg>
        </div>

        {/* Bottom-Right Dotted Oval Copyright Seal matching Medal © 2026 stamp */}
        <div className="pointer-events-none absolute right-5 bottom-4 z-30 hidden sm:block md:right-10 md:bottom-7">
          <div className="rounded-full border-2 border-dotted border-zinc-500/80 bg-[#ebebeb]/55 px-6 py-2.5 backdrop-blur-[1px]">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-zinc-700 md:text-sm">
              &copy; 2026 KNIGHT
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
