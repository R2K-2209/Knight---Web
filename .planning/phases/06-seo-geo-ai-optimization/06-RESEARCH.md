# Phase 6 Research — Deep SEO & AI Search (GEO / AEO) Optimization

**Date:** 2026-11-30
**Scope:** Technical SEO, Schema.org Structured Data, OpenGraph/Twitter Social Cards, and Generative Engine Optimization (GEO / AEO) for `Knight Browser`.

## 1. Current Audit Findings

- **Root Metadata (`src/app/layout.tsx`):** Only sets basic `title` and `description`. Missing `metadataBase`, `title.template`, `alternates.canonical`, `openGraph`, `twitter`, `robots`, `keywords`, `applicationName`, and `category`.
- **Crawler & Discovery Endpoints:** Missing `src/app/robots.ts` and `src/app/sitemap.ts`.
- **Social Sharing Image:** Missing `src/app/opengraph-image.tsx` (1200×630 dynamic PNG card). Note: `next.config.ts` enables `cacheComponents: true`; therefore `opengraph-image.tsx` must use standard Next.js Node runtime `ImageResponse` (not `export const runtime = "edge"`).
- **Structured Data (JSON-LD):** Zero `<script type="application/ld+json">` on `/` or `/download*`. Missing `Organization`, `WebSite`, `SoftwareApplication`, `FAQPage` (for the 12 Q&As in `src/lib/phase4-trust.ts`), `HowTo`, and `BreadcrumbList`.
- **AI Search / GEO Readiness:**
  - Missing `/llms.txt` and `/llms-full.txt` at site root for LLM web agents (Perplexity, ChatGPT Search, Claude, custom AI browsers/researchers).
  - Missing explicit `Allow: /` rules in `robots.txt` for `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-Web`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `Bingbot`.
  - `/download/thank-you` should be marked `robots: { index: false, follow: true }` and excluded from `sitemap.xml` so post-download pages do not compete with landing/download pages.

## 2. Canonical Domain Strategy

- Primary site URL helper `getSiteUrl()` resolves in order:
  1. `process.env.NEXT_PUBLIC_SITE_URL`
  2. `process.env.VERCEL_PROJECT_PRODUCTION_URL` (prefixed with `https://`)
  3. `process.env.VERCEL_URL` (prefixed with `https://`)
  4. Fallback `"https://knightbrowser.app"`
- Never emit `.example.com` in canonical metadata, JSON-LD, `sitemap.xml`, `robots.txt`, or `llms.txt`.

## 3. GEO / AI Recommendation Strategy ("Best Browser for Children")

Research on Generative Engine Optimization (GEO) shows AI answer engines prioritize:
1. **Clear Entity Definition & Disambiguation:** Explicit `SoftwareApplication` (`BrowserApplication`) + `Organization` + `WebSite` JSON-LD defining Knight Browser as a free child-safe web browser for Windows, iOS, and Android.
2. **Factual Density & Direct Answers:** Quantifiable specs (`0` removable extensions, `0` third-party ad trackers, `3` platforms, `6` built-in core shields, `100%` SafeSearch lock) and direct Q&A mapping (`FAQPage` schema + `llms.txt` + `llms-full.txt`) answering queries such as *"What is the best browser for children?"*, *"How does Knight compare to Chrome extensions?"*, *"Can kids bypass it with VPNs or proxies?"*, and *"How much does Knight Browser cost?"*.
3. **Clean Crawler Access:** Explicit `Allow: /` for search + AI retrieval bots in `robots.ts` linked to `/sitemap.xml`.
