import type { Metadata } from "next";
import { DownloadOsPage } from "@/components/DownloadOsPage";

export const metadata: Metadata = {
  title: "Download Knight Browser for Android",
  description:
    "Install Knight Browser on Android with built-in ad and tracker stripping, live blurring, and instant website blocking.",
};

export default function AndroidDownloadPage() {
  return <DownloadOsPage os="android" />;
}
