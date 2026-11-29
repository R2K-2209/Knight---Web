"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, CornerDownLeft, Search, X } from "lucide-react";
import { COMMAND_PALETTE_ITEMS, type CommandPaletteItem } from "@/config/knight";
import { filterCommandItems } from "@/lib/command-palette";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
}

export function CommandPalette({ isOpen, onClose, onToggle }: CommandPaletteProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const results = useMemo(
    () => filterCommandItems(query, COMMAND_PALETTE_ITEMS),
    [query],
  );

  const clampedIndex = results.length === 0 ? -1 : Math.min(selectedIndex, results.length - 1);

  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setQuery("");
        setSelectedIndex(0);
        onToggle();
        return;
      }

      if (event.key === "Escape" && isOpen) {
        event.preventDefault();
        setQuery("");
        setSelectedIndex(0);
        onClose();
      }
    };

    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, [isOpen, onClose, onToggle]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  const closeAndReset = () => {
    setQuery("");
    setSelectedIndex(0);
    onClose();
  };

  const activateItem = (item: CommandPaletteItem) => {
    closeAndReset();
    if (item.isExternal) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }
    router.push(item.href);
  };

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (event.key === "Enter" && clampedIndex >= 0) {
      event.preventDefault();
      activateItem(results[clampedIndex]);
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#08090b]/80 px-4 pt-20 backdrop-blur-md sm:pt-28"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeAndReset();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search Knight Browser"
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-electric/30 bg-slate-surface shadow-[0_0_50px_rgba(56,249,255,0.12)]"
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search features, Live Blur, Windows / iOS / Android, Parent Dashboard..."
            aria-label="Search Knight Browser commands and features"
            className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={closeAndReset}
            aria-label="Close search palette"
            className="rounded-md border border-white/10 p-1.5 text-zinc-400 transition-colors hover:border-electric/50 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center font-mono text-xs uppercase tracking-wider text-zinc-400">
              No Knight features or routes matched &ldquo;{query}&rdquo;
            </div>
          ) : (
            <ul role="listbox" aria-label="Knight Browser search results" className="space-y-1">
              {results.map((item, idx) => {
                const isSelected = idx === clampedIndex;
                return (
                  <li key={item.id} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => activateItem(item)}
                      className={`flex w-full items-start justify-between gap-4 rounded-xl px-4 py-3 text-left transition-colors ${
                        isSelected
                          ? "border border-electric/40 bg-electric/10"
                          : "border border-transparent hover:bg-white/5"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-sm font-semibold text-white">
                            {item.title}
                          </span>
                          <span className="rounded border border-electric/30 bg-obsidian/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-electric">
                            {item.category}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-xs text-zinc-400">{item.description}</p>
                      </div>
                      <span className="mt-0.5 shrink-0 text-zinc-400" aria-hidden="true">
                        {item.isExternal ? (
                          <ArrowUpRight className="h-4 w-4 text-electric" />
                        ) : (
                          <CornerDownLeft className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-obsidian/70 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
          <span>↑↓ Navigate · Enter Open</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
