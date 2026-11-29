import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Orbitron, Silkscreen } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SpeedInsights } from "@vercel/speed-insights/next";

const orbitron = Orbitron({
  weight: ["700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-orbitron",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
});

const silkscreen = Silkscreen({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-silkscreen",
});

export const metadata: Metadata = {
  title: "Knight Browser — Child-Safe Browser With Built-In Protection",
  description:
    "Browse without fear. Knight Browser ships with SafeSearch ON, automatic image and text blurring, zero ads or trackers, and live Parent Dashboard sync.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${inter.variable} ${ibmPlexMono.variable} ${silkscreen.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-obsidian text-white font-sans selection:bg-electric selection:text-obsidian">
        <SmoothScroll>
          <Header />
          <main className="flex-1">{children}</main>
        </SmoothScroll>
        <SpeedInsights />
      </body>
    </html>
  );
}
