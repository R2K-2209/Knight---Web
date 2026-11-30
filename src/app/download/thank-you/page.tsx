import { Suspense } from "react";
import type { Metadata } from "next";
import { ThankYouContent } from "@/components/ThankYouContent";

export const metadata: Metadata = {
  title: "Thanks for Downloading Knight Browser",
  description:
    "Follow the 4-step setup checklist to activate SafeSearch, live content blurring, and your Parent Dashboard connection.",
  alternates: {
    canonical: "/download/thank-you",
  },
  robots: {
    index: false,
    follow: true,
  },
};

function ThankYouFallback() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-obsidian px-6 pt-28 font-mono text-xs uppercase tracking-widest text-electric">
      Preparing Knight Browser Setup Checklist...
    </div>
  );
}

export default function DownloadThankYouPage() {
  return (
    <Suspense fallback={<ThankYouFallback />}>
      <ThankYouContent />
    </Suspense>
  );
}
