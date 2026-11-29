import type { Metadata } from "next";
import { DownloadOsPage } from "@/components/DownloadOsPage";

export const metadata: Metadata = {
  title: "Download Knight Browser for iOS",
  description:
    "Install Knight Browser on iPhone and iPad with native SafeSearch, automatic image and text blurring, and Parent Dashboard rules.",
};

export default function IosDownloadPage() {
  return <DownloadOsPage os="ios" />;
}
