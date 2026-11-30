import type { Metadata } from "next";
import { DownloadOsPage } from "@/components/DownloadOsPage";
import { INSTALLERS } from "@/config/knight";
import {
  buildDownloadJsonLd,
  buildDownloadMetadata,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildDownloadMetadata(
  "windows",
  INSTALLERS.windows,
);

export default function WindowsDownloadPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            buildDownloadJsonLd("windows", INSTALLERS.windows),
          ),
        }}
      />
      <DownloadOsPage os="windows" />
    </>
  );
}
