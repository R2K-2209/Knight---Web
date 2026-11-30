import type { Metadata } from "next";
import { DownloadOsPage } from "@/components/DownloadOsPage";
import { INSTALLERS } from "@/config/knight";
import {
  buildDownloadJsonLd,
  buildDownloadMetadata,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildDownloadMetadata(
  "android",
  INSTALLERS.android,
);

export default function AndroidDownloadPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            buildDownloadJsonLd("android", INSTALLERS.android),
          ),
        }}
      />
      <DownloadOsPage os="android" />
    </>
  );
}
