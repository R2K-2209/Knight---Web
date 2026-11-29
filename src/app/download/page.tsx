import type { Metadata } from "next";
import { DownloadOsPage } from "@/components/DownloadOsPage";

export const metadata: Metadata = {
  title: "Download Knight Browser for Windows",
  description:
    "Install Knight Browser on Windows 10 / 11 with built-in SafeSearch, live content blurring, zero trackers, and Parent Dashboard sync.",
};

export default function WindowsDownloadPage() {
  return <DownloadOsPage os="windows" />;
}
