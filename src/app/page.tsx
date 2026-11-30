import type { Metadata } from "next";
import { HeroTracerShell } from "@/components/HeroTracerShell";
import { KnightSparkleField } from "@/components/KnightSparkleField";
import { ScrollLockShield } from "@/components/ScrollLockShield";
import { ExplodedEngineShowcase } from "@/components/ExplodedEngineShowcase";
import { ControlBlockShowcase } from "@/components/ControlBlockShowcase";
import { EcosystemFlipWall } from "@/components/EcosystemFlipWall";
import { SecurityModesShowcase } from "@/components/SecurityModesShowcase";
import { ActivityTimelineScrub } from "@/components/ActivityTimelineScrub";
import { ParentDashboardPreview } from "@/components/ParentDashboardPreview";
import { PlasmaDividerCanvas } from "@/components/PlasmaDividerCanvas";
import { BenefitsBlueprintGrid } from "@/components/BenefitsBlueprintGrid";
import { PixelStatsBand } from "@/components/PixelStatsBand";
import { FaqAccordionSection } from "@/components/FaqAccordionSection";
import { KnightCurtainFooter } from "@/components/KnightCurtainFooter";
import { ScrollTelemetryHud } from "@/components/ScrollTelemetryHud";
import { FAQ_ITEMS } from "@/lib/phase4-trust";
import { buildHomeJsonLd, serializeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="knight-curtain-root relative bg-slate-surface text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildHomeJsonLd(FAQ_ITEMS)),
        }}
      />
      {/* Upper foreground curtain (no overflow clipping so sticky sections & view() timelines stay intact) */}
      <div className="knight-curtain-shadow relative z-[25] bg-slate-surface">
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

        {/* Phase 4: WebGL Plasma Rim -> #f4f4f4 Blueprint Grid -> #111111 Pixel Stats & Tabbed FAQ */}
        <PlasmaDividerCanvas />
        <BenefitsBlueprintGrid />
        <PixelStatsBand />
        <FaqAccordionSection />

        <div
          id="knight-curtain-seam"
          aria-hidden="true"
          className="h-px w-full bg-transparent"
        />
      </div>

      <KnightCurtainFooter />
      <ScrollTelemetryHud />
    </div>
  );
}
