import type { Metadata, MetadataRoute } from "next";

export const FALLBACK_SITE_URL = "https://knightbrowser.app";
export const LAST_MODIFIED_ISO = "2026-11-30";
export const PARENT_DASHBOARD_URL = "https://knight-dashboard.vercel.app";

export type SeoPrimaryOS = "windows" | "ios" | "android";

export interface SeoFaqItem {
  readonly id: string;
  readonly tabId: string;
  readonly question: string;
  readonly answer: string;
  readonly tag: string;
}

export interface SeoInstallStep {
  readonly step: string;
  readonly title: string;
  readonly detail: string;
}

export interface SeoInstallerConfig {
  readonly os: SeoPrimaryOS;
  readonly label: string;
  readonly shortLabel: string;
  readonly ctaLabel: string;
  readonly version: string;
  readonly fileName: string;
  readonly fileSize: string;
  readonly url: string;
  readonly isPlaceholder: boolean;
  readonly downloadRoute: string;
  readonly requirementNote: string;
  readonly installSteps: readonly SeoInstallStep[];
}

export const SITE_SEO = {
  brand: "Knight Browser",
  defaultTitle: "Knight Browser — Child-Safe Browser With Built-In Protection",
  titleTemplate: "%s | Knight Browser",
  description:
    "Browse without fear. Knight Browser is a free child-safe browser with SafeSearch locked ON, automatic on-device image and text blurring, anti-bypass VPN/proxy defense, zero ads or trackers, and live Parent Dashboard sync.",
  keywords: [
    "child-safe browser",
    "kids safe browser",
    "parental control browser",
    "SafeSearch browser",
    "anti-bypass family browser",
    "safe browser for kids",
    "content filtering browser",
    "ad-free kids browser",
    "Knight Browser",
    "Windows parental control browser",
    "iOS kids browser",
    "Android safe browser",
  ],
} as const;

export const AI_CRAWLER_AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
] as const;

function normalizeSiteUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return FALLBACK_SITE_URL;
  }

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  return withProtocol.replace(/\/+$/, "");
}

export function getSiteUrl(): string {
  const candidate =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    FALLBACK_SITE_URL;

  return normalizeSiteUrl(candidate);
}

export function absoluteUrl(path: string, baseUrl?: string): string {
  const siteUrl = baseUrl ? normalizeSiteUrl(baseUrl) : getSiteUrl();
  const trimmedPath = path.trim();
  if (!trimmedPath || trimmedPath === "/") {
    return `${siteUrl}/`;
  }
  const normalizedPath = trimmedPath.startsWith("/")
    ? trimmedPath
    : `/${trimmedPath}`;
  return `${siteUrl}${normalizedPath}`;
}

export function buildRobotsConfig(baseUrl?: string): MetadataRoute.Robots {
  const siteUrl = baseUrl ? normalizeSiteUrl(baseUrl) : getSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
      ...AI_CRAWLER_AGENTS.map((agent) => ({
        userAgent: agent,
        allow: "/",
        disallow: ["/api/", "/_next/"],
      })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}

export function buildSitemapEntries(baseUrl?: string): MetadataRoute.Sitemap {
  const siteUrl = baseUrl ? normalizeSiteUrl(baseUrl) : getSiteUrl();

  return [
    {
      url: absoluteUrl("/", siteUrl),
      lastModified: LAST_MODIFIED_ISO,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/download", siteUrl),
      lastModified: LAST_MODIFIED_ISO,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/download/ios", siteUrl),
      lastModified: LAST_MODIFIED_ISO,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/download/android", siteUrl),
      lastModified: LAST_MODIFIED_ISO,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];
}

export function buildHomeJsonLd(
  faqItems: readonly SeoFaqItem[],
  baseUrl?: string,
) {
  const siteUrl = baseUrl ? normalizeSiteUrl(baseUrl) : getSiteUrl();
  const orgId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;
  const softwareId = `${siteUrl}/#software`;
  const faqId = `${siteUrl}/#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: SITE_SEO.brand,
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/icon.png", siteUrl),
        },
        sameAs: [PARENT_DASHBOARD_URL],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: SITE_SEO.brand,
        description: SITE_SEO.description,
        publisher: {
          "@id": orgId,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": softwareId,
        name: SITE_SEO.brand,
        description: SITE_SEO.description,
        applicationCategory: "BrowserApplication",
        operatingSystem: "Windows 10, Windows 11, iOS 16+, Android 10+",
        softwareVersion: "v2.4.0",
        url: siteUrl,
        downloadUrl: absoluteUrl("/download", siteUrl),
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        publisher: {
          "@id": orgId,
        },
        featureList: [
          "SafeSearch strictly locked ON at the network and engine boundary",
          "On-device real-time image and keyword blurring",
          "Anti-bypass VPN, web proxy, and disguised URL shortener defense",
          "Zero ads and zero third-party trackers",
          "Extension-free built-in core that cannot be removed in Settings",
          "Three security modes: Moderate, Strict, and Walled Garden",
          "Live Parent Dashboard sync with per-website time limits",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

const OS_SYSTEM_LABELS: Record<SeoPrimaryOS, string> = {
  windows: "Windows 10, Windows 11 (64-bit)",
  ios: "iOS 16.0+",
  android: "Android 10+",
};

export function buildDownloadJsonLd(
  os: SeoPrimaryOS,
  installer: SeoInstallerConfig,
  baseUrl?: string,
) {
  const siteUrl = baseUrl ? normalizeSiteUrl(baseUrl) : getSiteUrl();
  const canonicalUrl = absoluteUrl(installer.downloadRoute, siteUrl);
  const safeDownloadUrl = installer.isPlaceholder
    ? canonicalUrl
    : installer.url;
  const orgId = `${siteUrl}/#organization`;

  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: absoluteUrl("/", siteUrl),
    },
    ...(os === "windows"
      ? [
          {
            "@type": "ListItem",
            position: 2,
            name: `Download for ${installer.label}`,
            item: canonicalUrl,
          },
        ]
      : [
          {
            "@type": "ListItem",
            position: 2,
            name: "Download",
            item: absoluteUrl("/download", siteUrl),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `Download for ${installer.label}`,
            item: canonicalUrl,
          },
        ]),
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems,
      },
      {
        "@type": "SoftwareApplication",
        name: `${SITE_SEO.brand} for ${installer.label}`,
        description: `${SITE_SEO.brand} for ${installer.label} (${installer.requirementNote}). Free child-safe browser with SafeSearch ON, on-device blurring, anti-bypass protection, and zero ads or trackers.`,
        applicationCategory: "BrowserApplication",
        operatingSystem: OS_SYSTEM_LABELS[os],
        softwareVersion: installer.version,
        fileSize: installer.fileSize,
        url: canonicalUrl,
        downloadUrl: safeDownloadUrl,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        publisher: {
          "@id": orgId,
        },
      },
      {
        "@type": "HowTo",
        name: `How to install ${SITE_SEO.brand} on ${installer.label}`,
        description: `Step-by-step guide to install ${SITE_SEO.brand} (${installer.version}) on ${installer.label} and pair with the Parent Dashboard.`,
        step: installer.installSteps.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.title,
          text: step.detail,
        })),
      },
    ],
  };
}

export function buildDownloadMetadata(
  os: SeoPrimaryOS,
  installer: SeoInstallerConfig,
  baseUrl?: string,
): Metadata {
  const siteUrl = baseUrl ? normalizeSiteUrl(baseUrl) : getSiteUrl();
  const canonicalUrl = absoluteUrl(installer.downloadRoute, siteUrl);
  const title = `Download ${SITE_SEO.brand} for ${installer.label} (${installer.version})`;
  const description = `Free download of ${SITE_SEO.brand} for ${installer.label} (${installer.requirementNote}). Ships with SafeSearch locked ON, on-device image and text blurring, anti-bypass VPN/proxy defense, and zero ads or trackers.`;

  return {
    title,
    description,
    keywords: [
      ...SITE_SEO.keywords,
      `${installer.label} child-safe browser`,
      `download Knight Browser ${installer.label}`,
      `${os} parental control browser`,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      siteName: SITE_SEO.brand,
      type: "website",
      locale: "en_US",
      url: canonicalUrl,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
