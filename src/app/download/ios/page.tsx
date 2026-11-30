import type { Metadata } from "next";
import { DownloadOsPage } from "@/components/DownloadOsPage";
import { INSTALLERS } from "@/config/knight";
import {
  buildDownloadJsonLd,
  buildDownloadMetadata,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildDownloadMetadata("ios", INSTALLERS.ios);

export default function IosDownloadPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildDownloadJsonLd("ios", INSTALLERS.ios)),
        }}
      />
      <DownloadOsPage os="ios" />
    </>
  );
}
