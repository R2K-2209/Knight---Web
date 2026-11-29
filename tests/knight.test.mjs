import test from "node:test";
import assert from "node:assert/strict";
import {
  BRAND_NAME,
  COMMAND_PALETTE_ITEMS,
  INSTALLERS,
  ONBOARDING_STEPS,
  PARENT_DASHBOARD_URL,
  PRODUCT_STATS,
  SECTION_ANCHORS,
  detectClientOS,
  detectRawClientOS,
  isPrimaryOS,
} from "../src/config/knight.ts";

test("detectRawClientOS classifies iOS, Android, Windows, and other user agents", () => {
  assert.equal(
    detectRawClientOS("Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X)"),
    "ios",
  );
  assert.equal(
    detectRawClientOS("Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36"),
    "android",
  );
  assert.equal(
    detectRawClientOS("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"),
    "windows",
  );
  assert.equal(
    detectRawClientOS("Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0)"),
    "other",
  );
  assert.equal(detectRawClientOS(""), "other");
});

test("detectClientOS safely defaults non-Windows desktop and SSR empty UA to windows", () => {
  assert.equal(detectClientOS(""), "windows");
  assert.equal(detectClientOS("Mozilla/5.0 (X11; Linux x86_64)"), "windows");
  assert.equal(detectClientOS("Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)"), "ios");
  assert.equal(detectClientOS("Mozilla/5.0 (Linux; Android 14)"), "android");
});

test("isPrimaryOS validates strictly against windows | ios | android", () => {
  assert.equal(isPrimaryOS("windows"), true);
  assert.equal(isPrimaryOS("ios"), true);
  assert.equal(isPrimaryOS("android"), true);
  assert.equal(isPrimaryOS("macos"), false);
  assert.equal(isPrimaryOS("<script>"), false);
  assert.equal(isPrimaryOS(null), false);
});

test("centralized config defines brand, dashboard, all 3 installers, stats, and onboarding steps", () => {
  assert.equal(BRAND_NAME, "Knight Browser");
  assert.equal(PARENT_DASHBOARD_URL, "https://knight-dashboard.vercel.app");

  assert.deepEqual(Object.keys(INSTALLERS), ["windows", "ios", "android"]);
  assert.equal(INSTALLERS.windows.downloadRoute, "/download");
  assert.equal(INSTALLERS.ios.downloadRoute, "/download/ios");
  assert.equal(INSTALLERS.android.downloadRoute, "/download/android");
  for (const key of ["windows", "ios", "android"]) {
    assert.equal(INSTALLERS[key].installSteps.length, 3);
    assert.equal(INSTALLERS[key].isPlaceholder, true);
  }

  assert.deepEqual(
    PRODUCT_STATS.map((s) => s.value),
    ["0", "3", "6+", "100%"],
  );
  assert.equal(ONBOARDING_STEPS.length, 4);
  assert.equal(SECTION_ANCHORS.length, 10);
});

test("COMMAND_PALETTE_ITEMS conform to expected SearchableCommandItem contract", () => {
  const validCategories = new Set(["Feature", "Platform", "Navigation", "External"]);
  assert.ok(COMMAND_PALETTE_ITEMS.length >= 8);
  for (const item of COMMAND_PALETTE_ITEMS) {
    assert.equal(typeof item.id, "string");
    assert.equal(typeof item.title, "string");
    assert.equal(typeof item.description, "string");
    assert.ok(validCategories.has(item.category), `Unexpected category: ${item.category}`);
    assert.ok(Array.isArray(item.keywords) && item.keywords.length > 0);
    assert.equal(typeof item.href, "string");
  }
});
