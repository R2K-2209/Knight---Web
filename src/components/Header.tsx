"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { NAV_LINKS, PARENT_DASHBOARD_URL } from "@/config/knight";
import { useClientOS } from "@/lib/use-client-os";
import { KnightLogoMark } from "@/components/KnightLogoMark";
import { CtaTearButton } from "@/components/CtaTearButton";
import { CommandPalette } from "@/components/CommandPalette";

const TOP_VISIBLE_THRESHOLD_PX = 72;
const HIDE_SCROLL_DELTA_PX = 14;
const SHOW_SCROLL_DELTA_PX = 10;

export function Header() {
  const detectedOs = useClientOS();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [chromeHidden, setChromeHidden] = useState(false);

  const lastScrollYRef = useRef(0);
  const directionAccumRef = useRef(0);
  const lastDirRef = useRef<1 | -1 | 0>(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollYRef.current;
      lastScrollYRef.current = currentY;

      if (currentY <= TOP_VISIBLE_THRESHOLD_PX) {
        directionAccumRef.current = 0;
        lastDirRef.current = 0;
        setChromeHidden(false);
        return;
      }

      if (Math.abs(delta) < 1) {
        return;
      }

      const dir: 1 | -1 = delta > 0 ? 1 : -1;
      if (dir !== lastDirRef.current) {
        lastDirRef.current = dir;
        directionAccumRef.current = Math.abs(delta);
      } else {
        directionAccumRef.current += Math.abs(delta);
      }

      if (dir === 1 && directionAccumRef.current >= HIDE_SCROLL_DELTA_PX) {
        setChromeHidden(true);
      } else if (dir === -1 && directionAccumRef.current >= SHOW_SCROLL_DELTA_PX) {
        setChromeHidden(false);
      }
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isHeaderHidden = chromeHidden && !mobileOpen && !paletteOpen;
  const sideChromeTransition =
    "transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]";
  const sideChromeState = isHeaderHidden
    ? "pointer-events-none -translate-y-4 opacity-0"
    : "pointer-events-auto translate-y-0 opacity-100";

  return (
    <>
      <header
        onFocusCapture={() => setChromeHidden(false)}
        className="pointer-events-none fixed inset-x-0 top-0 z-50"
      >
        {/* Top gradient scrim fades cleanly while scrolling down so section titles breathe */}
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-x-0 top-0 z-20 h-32 bg-gradient-to-b from-[#08090b]/75 via-[#08090b]/25 to-transparent transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isHeaderHidden ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* Ultra-clean Medal-style mix-blend-difference nav/brand + true-color CTA */}
        <div className="relative z-30 mx-auto flex h-16 max-w-[1480px] items-center justify-between px-5 text-white sm:px-8 lg:h-[83px] lg:px-12">
          <nav
            aria-label="Primary"
            className={`hidden items-center gap-7 mix-blend-difference md:flex ${sideChromeTransition} ${sideChromeState}`}
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-sans text-[15px] font-normal text-white/90 transition-opacity hover:opacity-65"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Centered Knight Logo stays pinned & visible on both scroll down and scroll up */}
          <Link
            href="/"
            aria-label="Knight Browser Home"
            className="pointer-events-auto absolute left-1/2 inline-flex -translate-x-1/2 items-center text-white mix-blend-difference transition-opacity duration-200 hover:opacity-85"
          >
            <KnightLogoMark showWordmark showGlitch />
          </Link>

          <div className={`hidden items-center gap-6 md:flex ${sideChromeTransition} ${sideChromeState}`}>
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Search Knight Browser (Ctrl+K)"
              className="inline-flex cursor-pointer items-center text-white/90 mix-blend-difference transition-opacity hover:opacity-65"
            >
              <Search className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            <a
              href={PARENT_DASHBOARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-[15px] font-medium text-white mix-blend-difference transition-opacity hover:opacity-70"
            >
              Parent Dashboard
            </a>

            <CtaTearButton
              label="Download Knight"
              downloadOs={detectedOs}
              href={`/download/thank-you?os=${detectedOs}`}
              size="sm"
            />
          </div>

          <div
            className={`ml-auto flex items-center gap-3 md:hidden ${sideChromeTransition} ${sideChromeState}`}
          >
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Search Knight Browser"
              className="p-2 text-white"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="knight-mobile-drawer"
              aria-label="Toggle navigation menu"
              className="p-2 text-white"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer outside mix-blend-difference */}
      {mobileOpen ? (
        <div
          id="knight-mobile-drawer"
          className="fixed inset-x-0 top-16 z-40 border-b border-white/15 bg-[#08090b]/95 px-6 py-6 backdrop-blur-lg md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-sans text-base text-white hover:text-electric"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setPaletteOpen(true);
              }}
              className="flex items-center justify-between rounded-lg border border-white/15 px-4 py-2.5 font-sans text-sm text-zinc-200"
            >
              <span>Search</span>
              <span className="font-mono text-xs text-electric">Ctrl+K</span>
            </button>
            <a
              href={PARENT_DASHBOARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border border-white/15 px-4 py-2.5 text-center font-sans text-sm text-white hover:border-electric hover:text-electric"
            >
              Parent Dashboard
            </a>
            <CtaTearButton
              label="Download Knight"
              downloadOs={detectedOs}
              href={`/download/thank-you?os=${detectedOs}`}
              onClick={() => setMobileOpen(false)}
              size="md"
              className="w-full"
            />
          </nav>
        </div>
      ) : null}

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onToggle={() => setPaletteOpen((prev) => !prev)}
      />
    </>
  );
}
