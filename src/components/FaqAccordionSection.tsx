"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus } from "lucide-react";
import { SECTION_ANCHORS } from "@/config/knight";
import {
  FAQ_ITEMS,
  FAQ_TABS,
  resolveNextTabIndex,
  type FaqTabId,
} from "@/lib/phase4-trust";
import { useReducedMotion } from "@/lib/use-reduced-motion";

function buildInitialOpenItems(): Record<string, boolean> {
  const initial: Record<string, boolean> = {};
  for (const tab of FAQ_TABS) {
    const first = FAQ_ITEMS.find((item) => item.tabId === tab.id);
    if (first) {
      initial[first.id] = true;
    }
  }
  return initial;
}

/**
 * Accessible WAI-ARIA tabbed FAQ section (#faq) with PARENTS | TECHNICAL category switching,
 * ArrowLeft/ArrowRight/Home/End keyboard navigation, aria-expanded accordions, and ScrollTrigger
 * telemetry dispatch matching ScrollTelemetryHud's 0.48 bottom footer hide threshold.
 */
export function FaqAccordionSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reducedMotion = useReducedMotion();

  const [activeTab, setActiveTab] = useState<FaqTabId>("parents");
  const [openItems, setOpenItems] = useState<Record<string, boolean>>(buildInitialOpenItems);

  const sectionMeta = SECTION_ANCHORS.find((item) => item.id === "faq");
  const sectionCode = sectionMeta?.code ?? "10 / FAQ";
  const sectionTitle = sectionMeta?.title ?? "Parent & Technical Answers";
  const sectionSummary =
    sectionMeta?.summary ??
    "Everything you need to know about installing Knight Browser and pairing devices.";

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    let lastStage: "faq" | null = null;

    const dispatchStage = (stage: "faq" | null) => {
      if (lastStage === stage) {
        return;
      }
      lastStage = stage;
      window.dispatchEvent(
        new CustomEvent("knight:telemetry-stage", { detail: { stage } }),
      );
    };

    const isBelowFooterHideThreshold = () => {
      const vh = window.innerHeight || 900;
      return section.getBoundingClientRect().bottom <= vh * 0.48;
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 65%",
        end: "bottom 48%",
        onEnter: () => {
          dispatchStage(isBelowFooterHideThreshold() ? null : "faq");
        },
        onEnterBack: () => {
          dispatchStage(isBelowFooterHideThreshold() ? null : "faq");
        },
        onUpdate: (self) => {
          if (isBelowFooterHideThreshold()) {
            dispatchStage(null);
          } else if (self.isActive) {
            dispatchStage("faq");
          }
        },
        onLeave: () => {
          dispatchStage(null);
        },
        onLeaveBack: () => {
          dispatchStage(null);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const nextIdx = resolveNextTabIndex(idx, event.key, FAQ_TABS.length);
    if (nextIdx === null) {
      return;
    }
    event.preventDefault();
    const nextTab = FAQ_TABS[nextIdx];
    if (!nextTab) {
      return;
    }
    setActiveTab(nextTab.id);
    tabButtonRefs.current[nextIdx]?.focus();
  };

  const toggleItem = (itemId: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative overflow-x-clip scroll-mt-24 pt-16 pb-28 sm:pt-24 sm:pb-36"
    >
      {/* Non-stacking #111111 backdrop slab preserving fixed KnightSparkleField (z-[18]) continuity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-slate-surface"
      />

      <div className="relative z-[25] mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-electric">
              {sectionCode}
            </span>
            <h2 className="mt-3 font-display text-3xl font-black uppercase tracking-[0.02em] text-white sm:text-4xl lg:text-5xl">
              {sectionTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-copy sm:text-base">
              {sectionSummary}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Knight Browser FAQ categories"
            className="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-xl border border-white/12 bg-card/85 p-1.5"
          >
            {FAQ_TABS.map((tab, idx) => {
              const isSelected = activeTab === tab.id;
              const tabId = `faq-tab-${tab.id}`;
              const panelId = `faq-panel-${tab.id}`;

              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabButtonRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={tabId}
                  aria-selected={isSelected}
                  aria-controls={panelId}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, idx)}
                  className={`relative rounded-lg px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                    isSelected
                      ? "bg-slate-surface text-white"
                      : "text-copy hover:text-white"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-3 bottom-1 h-0.5 rounded-full transition-opacity ${
                      isSelected
                        ? "bg-gradient-to-r from-electric-alt to-electric opacity-100"
                        : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Keep both PARENTS and TECHNICAL tabpanels mounted with hidden so aria-controls targets always resolve */}
        {FAQ_TABS.map((tab) => {
          const tabId = `faq-tab-${tab.id}`;
          const panelId = `faq-panel-${tab.id}`;
          const tabItems = FAQ_ITEMS.filter((item) => item.tabId === tab.id);

          return (
            <div
              key={tab.id}
              role="tabpanel"
              id={panelId}
              aria-labelledby={tabId}
              hidden={activeTab !== tab.id}
              className="mt-8"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-card/55 px-4 py-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-electric-alt">
                  {tab.eyebrow}
                </span>
                <span className="text-xs text-copy sm:text-sm">{tab.summary}</span>
              </div>

              <div className="space-y-3">
                {tabItems.map((item) => {
                  const isOpen = Boolean(openItems[item.id]);
                  const triggerId = `faq-trigger-${item.id}`;
                  const contentId = `faq-content-${item.id}`;

                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl border transition-colors ${
                        isOpen
                          ? "border-electric-alt/40 bg-card/90"
                          : "border-white/10 bg-card/60 hover:border-white/25"
                      }`}
                    >
                      <h3 className="m-0">
                        <button
                          type="button"
                          id={triggerId}
                          aria-expanded={isOpen}
                          aria-controls={contentId}
                          onClick={() => toggleItem(item.id)}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                        >
                          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3.5">
                            <span className="w-fit rounded border border-white/15 bg-slate-surface px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-electric">
                              {item.tag}
                            </span>
                            <span className="font-display text-sm font-bold tracking-[0.02em] text-white sm:text-base">
                              {item.question}
                            </span>
                          </div>

                          <Plus
                            aria-hidden="true"
                            className={`h-5 w-5 shrink-0 text-electric-alt ${
                              reducedMotion ? "" : "transition-transform duration-200"
                            } ${isOpen ? "rotate-45 text-electric" : "rotate-0"}`}
                          />
                        </button>
                      </h3>

                      <div
                        id={contentId}
                        role="region"
                        aria-labelledby={triggerId}
                        hidden={!isOpen}
                        className="border-t border-white/10 px-5 pt-3.5 pb-5 text-sm leading-relaxed text-copy sm:px-6"
                      >
                        {item.answer}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
