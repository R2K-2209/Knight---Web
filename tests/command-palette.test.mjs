import test from "node:test";
import assert from "node:assert/strict";
import { filterCommandItems } from "../src/lib/command-palette.ts";
import { COMMAND_PALETTE_ITEMS } from "../src/config/knight.ts";

test("empty query returns all command palette items", () => {
  const results = filterCommandItems("   ", COMMAND_PALETTE_ITEMS);
  assert.equal(results.length, COMMAND_PALETTE_ITEMS.length);
});

test("matches Knight features, platforms, and external dashboard accurately", () => {
  const blurResults = filterCommandItems("blur", COMMAND_PALETTE_ITEMS);
  assert.ok(blurResults.some((item) => item.title === "Live Content Blurring"));

  const androidResults = filterCommandItems("android", COMMAND_PALETTE_ITEMS);
  assert.ok(androidResults.some((item) => item.href === "/download/android"));

  const dashboardResults = filterCommandItems("dashboard", COMMAND_PALETTE_ITEMS);
  assert.ok(
    dashboardResults.some(
      (item) => item.title === "Open Parent Dashboard" && item.isExternal === true,
    ),
  );
});

test("prioritizes title-prefix matches over body matches and returns empty on non-matching input", () => {
  const downloadResults = filterCommandItems("download", COMMAND_PALETTE_ITEMS);
  assert.ok(downloadResults.length >= 3);
  assert.ok(downloadResults[0].title.toLowerCase().startsWith("download"));

  const none = filterCommandItems("zzzz_nonexistent_feature_999", COMMAND_PALETTE_ITEMS);
  assert.equal(none.length, 0);
});
