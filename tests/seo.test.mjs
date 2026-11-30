import test from "node:test";
import assert from "node:assert/strict";
import {
  AI_CRAWLER_AGENTS,
  FALLBACK_SITE_URL,
  LAST_MODIFIED_ISO,
  absoluteUrl,
  buildDownloadJsonLd,
  buildDownloadMetadata,
  buildHomeJsonLd,
  buildRobotsConfig,
  buildSitemapEntries,
  getSiteUrl,
  serializeJsonLd,
} from "../src/lib/seo.ts";
import { FAQ_ITEMS } from "../src/lib/phase4-trust.ts";
import { INSTALLERS } from "../src/config/knight.ts";

test("getSiteUrl resolves fallback, env precedence, https prefix, and strips trailing slash", () => {
  const prevPublic = process.env.NEXT_PUBLIC_SITE_URL;
  const prevProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const prevVercel = process.env.VERCEL_URL;

  try {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
    delete process.env.VERCEL_URL;
    assert.equal(getSiteUrl(), FALLBACK_SITE_URL);

    process.env.VERCEL_URL = "knight-preview.vercel.app/";
    assert.equal(getSiteUrl(), "https://knight-preview.vercel.app");

    process.env.VERCEL_PROJECT_PRODUCTION_URL = "knightbrowser.app/";
    assert.equal(getSiteUrl(), "https://knightbrowser.app");

    process.env.NEXT_PUBLIC_SITE_URL = "https://custom.knightbrowser.app///";
    assert.equal(getSiteUrl(), "https://custom.knightbrowser.app");
  } finally {
    if (prevPublic === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
    else process.env.NEXT_PUBLIC_SITE_URL = prevPublic;

    if (prevProd === undefined) delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
    else process.env.VERCEL_PROJECT_PRODUCTION_URL = prevProd;

    if (prevVercel === undefined) delete process.env.VERCEL_URL;
    else process.env.VERCEL_URL = prevVercel;
  }
});

test("absoluteUrl normalizes paths against baseUrl", () => {
  assert.equal(
    absoluteUrl("/", "https://knightbrowser.app/"),
    "https://knightbrowser.app/",
  );
  assert.equal(
    absoluteUrl("/download", "https://knightbrowser.app"),
    "https://knightbrowser.app/download",
  );
  assert.equal(
    absoluteUrl("download/ios", "knightbrowser.app"),
    "https://knightbrowser.app/download/ios",
  );
});

test("buildRobotsConfig permits * and all required AI crawlers and links sitemap.xml", () => {
  const robots = buildRobotsConfig("https://knightbrowser.app");
  assert.equal(robots.sitemap, "https://knightbrowser.app/sitemap.xml");

  const rules = Array.isArray(robots.rules) ? robots.rules : [robots.rules];
  const wildcard = rules.find((r) => r.userAgent === "*");
  assert.ok(wildcard);
  assert.equal(wildcard.allow, "/");
  assert.deepEqual(wildcard.disallow, ["/api/", "/_next/"]);

  for (const agent of AI_CRAWLER_AGENTS) {
    const entry = rules.find((r) => r.userAgent === agent);
    assert.ok(entry, `Expected robots rule for ${agent}`);
    assert.equal(entry.allow, "/");
  }

  for (const requiredBot of [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-Web",
    "PerplexityBot",
    "Google-Extended",
    "Applebot-Extended",
    "Bingbot",
  ]) {
    assert.ok(
      rules.some((r) => r.userAgent === requiredBot),
      `Missing AI crawler ${requiredBot}`,
    );
  }
});

test("buildSitemapEntries includes core routes with static lastModified and excludes /download/thank-you", () => {
  const entries = buildSitemapEntries("https://knightbrowser.app");
  const urls = entries.map((e) => e.url);

  assert.deepEqual(urls, [
    "https://knightbrowser.app/",
    "https://knightbrowser.app/download",
    "https://knightbrowser.app/download/ios",
    "https://knightbrowser.app/download/android",
  ]);
  assert.equal(urls.some((u) => u.includes("/download/thank-you")), false);

  for (const entry of entries) {
    assert.equal(entry.lastModified, LAST_MODIFIED_ISO);
  }
});

test("buildHomeJsonLd emits Organization, WebSite, SoftwareApplication, and all 12 FAQPage items", () => {
  const jsonLd = buildHomeJsonLd(FAQ_ITEMS, "https://knightbrowser.app");
  assert.equal(jsonLd["@context"], "https://schema.org");

  const graph = jsonLd["@graph"];
  assert.ok(Array.isArray(graph));

  const org = graph.find((node) => node["@type"] === "Organization");
  const website = graph.find((node) => node["@type"] === "WebSite");
  const software = graph.find((node) => node["@type"] === "SoftwareApplication");
  const faqPage = graph.find((node) => node["@type"] === "FAQPage");

  assert.ok(org);
  assert.ok(website);
  assert.ok(software);
  assert.ok(faqPage);
  assert.equal(software.applicationCategory, "BrowserApplication");
  assert.equal(software.offers.price, "0");
  assert.equal(faqPage.mainEntity.length, FAQ_ITEMS.length);
  assert.equal(faqPage.mainEntity.length, 12);
  assert.equal(JSON.stringify(jsonLd).includes(".example.com"), false);
});

test("buildDownloadJsonLd emits BreadcrumbList, SoftwareApplication, HowTo and never leaks .example.com", () => {
  for (const os of ["windows", "ios", "android"]) {
    const installer = INSTALLERS[os];
    const jsonLd = buildDownloadJsonLd(os, installer, "https://knightbrowser.app");
    const serialized = JSON.stringify(jsonLd);

    assert.equal(
      serialized.includes(".example.com"),
      false,
      `Download JSON-LD for ${os} must never contain .example.com`,
    );

    const graph = jsonLd["@graph"];
    const breadcrumb = graph.find((n) => n["@type"] === "BreadcrumbList");
    const software = graph.find((n) => n["@type"] === "SoftwareApplication");
    const howTo = graph.find((n) => n["@type"] === "HowTo");

    assert.ok(breadcrumb);
    assert.ok(software);
    assert.ok(howTo);
    assert.equal(howTo.step.length, installer.installSteps.length);
    assert.equal(
      software.downloadUrl,
      absoluteUrl(installer.downloadRoute, "https://knightbrowser.app"),
    );
  }
});

test("buildDownloadMetadata returns canonical, openGraph, and summary_large_image twitter metadata", () => {
  for (const os of ["windows", "ios", "android"]) {
    const installer = INSTALLERS[os];
    const meta = buildDownloadMetadata(os, installer, "https://knightbrowser.app");
    const expectedCanonical = absoluteUrl(
      installer.downloadRoute,
      "https://knightbrowser.app",
    );

    assert.equal(meta.alternates?.canonical, expectedCanonical);
    assert.equal(meta.openGraph?.url, expectedCanonical);
    assert.equal(meta.openGraph?.siteName, "Knight Browser");
    assert.equal(meta.twitter?.card, "summary_large_image");
  }
});

test("serializeJsonLd escapes < to prevent XSS script breakout", () => {
  const payload = { text: "</script><script>alert(1)</script>" };
  const serialized = serializeJsonLd(payload);
  assert.equal(serialized.includes("<"), false);
  assert.equal(
    serialized,
    '{"text":"\\u003c/script>\\u003cscript>alert(1)\\u003c/script>"}',
  );
});
