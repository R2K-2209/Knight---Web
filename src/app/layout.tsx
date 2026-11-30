import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Orbitron, Silkscreen } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_SEO, getSiteUrl } from "@/lib/seo";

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
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: SITE_SEO.defaultTitle,
    template: SITE_SEO.titleTemplate,
  },
  description: SITE_SEO.description,
  applicationName: SITE_SEO.brand,
  keywords: [...SITE_SEO.keywords],
  authors: [{ name: SITE_SEO.brand }],
  creator: SITE_SEO.brand,
  publisher: SITE_SEO.brand,
  category: "Technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_SEO.brand,
    title: SITE_SEO.defaultTitle,
    description: SITE_SEO.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_SEO.defaultTitle,
    description: SITE_SEO.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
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
