import { BRAND_NAME, SECTION_ANCHORS } from "@/config/knight";
import { HeroTracerShell } from "@/components/HeroTracerShell";
import { ScrollLockShield } from "@/components/ScrollLockShield";
import { ExplodedEngineShowcase } from "@/components/ExplodedEngineShowcase";
import { ControlBlockShowcase } from "@/components/ControlBlockShowcase";
import { EcosystemFlipWall } from "@/components/EcosystemFlipWall";
import { SecurityModesShowcase } from "@/components/SecurityModesShowcase";
import { ActivityTimelineScrub } from "@/components/ActivityTimelineScrub";
import { ParentDashboardPreview } from "@/components/ParentDashboardPreview";
import { ScrollTelemetryHud } from "@/components/ScrollTelemetryHud";
import { KnightSparkleField } from "@/components/KnightSparkleField";

const PHASE_3_MOUNTED_IDS = new Set([
  "shield",
  "engine",
  "control",
  "ecosystem",
  "modes",
  "timeline",
  "dashboard",
]);

export default function HomePage() {
  const downstreamAnchors = SECTION_ANCHORS.filter(
    (section) => !PHASE_3_MOUNTED_IDS.has(section.id),
  );

  return (
    <div className="relative bg-slate-surface text-white">
      <HeroTracerShell />

      {/* Seamless unified interactive pointer mist across all post-hero #111111 sections */}
      <KnightSparkleField />

      <ScrollLockShield />
      <ExplodedEngineShowcase />
      <ControlBlockShowcase />
      <EcosystemFlipWall />
      <SecurityModesShowcase />
      <ActivityTimelineScrub />
      <ParentDashboardPreview />

      {/* Minimal Downstream Anchor Targets for Phase 4 */}
      <div className="relative z-[25] mx-auto max-w-6xl space-y-4 px-6 pt-24 pb-16">
        {downstreamAnchors.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-24 rounded-xl border border-white/10 bg-card/50 px-6 py-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-widest text-electric">
                {section.code}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {section.phase} Coming Next
              </span>
            </div>
            <h3 className="mt-1.5 font-display text-lg font-bold uppercase tracking-wide text-white">
              {section.title}
            </h3>
            <p className="mt-1 text-xs text-copy sm:text-sm">{section.summary}</p>
          </section>
        ))}
      </div>

      <ScrollTelemetryHud />

      <footer className="relative z-[25] border-t border-white/10 bg-slate-surface px-6 py-10 text-center font-mono text-xs uppercase tracking-widest text-muted">
        {BRAND_NAME} · Windows · iOS · Android
      </footer>
    </div>
  );
}
