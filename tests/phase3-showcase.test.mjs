import test from "node:test";
import assert from "node:assert/strict";
import {
  CATEGORY_FILTERS,
  CONTROL_BLOCK_PRESETS,
  DEFAULT_DOMAIN_OVERRIDES,
  ECOSYSTEM_ROWS,
  SCHEDULE_PRESETS,
  SECURITY_MODES,
  TIME_LIMIT_CHIPS,
  TIMELINE_EVENTS,
  applyTimeLimitChip,
  computeEcosystemRowOffset,
  computeParticleBurstVectors,
  computeTimelineTrackX,
  evaluateDomainPolicy,
  getModeCategoryPreset,
  normalizeDomainInput,
} from "../src/lib/phase3-showcase.ts";

test("phase 3 showcase datasets define expected counts for SHW-02, SHW-03, and SHW-04", () => {
  assert.ok(CONTROL_BLOCK_PRESETS.length >= 3);
  assert.equal(ECOSYSTEM_ROWS.length, 4);
  for (const row of ECOSYSTEM_ROWS) {
    assert.ok(row.length >= 6);
  }
  assert.deepEqual(
    SECURITY_MODES.map((m) => m.title),
    ["MODERATE", "STRICT", "WALLED GARDEN"],
  );
  assert.deepEqual(
    CATEGORY_FILTERS.map((c) => c.label),
    [
      "Adult Content",
      "Gambling & Betting",
      "Social Media",
      "Gaming Platforms",
      "VPN & Proxy Sites",
      "URL Shorteners",
    ],
  );
  assert.equal(TIMELINE_EVENTS.length, 6);
  assert.deepEqual(
    TIME_LIMIT_CHIPS.map((c) => c.chipLabel),
    [
      "YouTube +30m",
      "WhatsApp +20m",
      "Instagram +15m",
      "Roblox +45m",
      "TikTok +15m",
      "Netflix +45m",
      "Discord +30m",
    ],
  );
  assert.deepEqual(
    SCHEDULE_PRESETS.map((s) => s.label),
    ["Every Day", "Weekdays", "Weekends", "Custom Days"],
  );
});

test("computeParticleBurstVectors produces deterministic bounded radial vectors", () => {
  assert.deepEqual(computeParticleBurstVectors(0, 68), []);
  assert.deepEqual(computeParticleBurstVectors(8, -10), []);

  const first = computeParticleBurstVectors(14, 72);
  const second = computeParticleBurstVectors(14, 72);
  assert.equal(first.length, 14);
  assert.deepEqual(first, second);

  for (const item of first) {
    const dist = Math.hypot(item.xPx, item.yPx);
    assert.ok(dist > 20 && dist <= 80, `Expected bounded radial distance, got ${dist}`);
  }
});

test("computeEcosystemRowOffset alternates left/right direction by row index and bounds progress", () => {
  assert.equal(computeEcosystemRowOffset(0, 0, 56), 0);
  assert.equal(computeEcosystemRowOffset(1, 0, 56), 0);
  assert.equal(computeEcosystemRowOffset(0, 1, 56), -56);
  assert.equal(computeEcosystemRowOffset(1, 1, 56), 56);
  assert.equal(computeEcosystemRowOffset(2, 2.5, 56), -56);
  assert.equal(computeEcosystemRowOffset(3, -1, 56), 0);
});

test("evaluateDomainPolicy respects Always Block > Always Allow > Category rules > Walled Garden", () => {
  assert.equal(normalizeDomainInput("  HTTPS://www.Aviator-Bet.com/play?id=1 "), "aviator-bet.com");
  assert.equal(normalizeDomainInput("https://<script>bad.com/test"), "scriptbad.com");

  const moderatePreset = getModeCategoryPreset("moderate");
  assert.equal(moderatePreset.gambling, true);
  assert.equal(moderatePreset.social, false);

  const strictPreset = getModeCategoryPreset("strict");
  assert.equal(strictPreset.vpn, true);
  assert.equal(strictPreset.shorteners, true);

  const blockedGambling = evaluateDomainPolicy(
    "https://aviator-bet.com",
    "moderate",
    moderatePreset,
    [],
  );
  assert.equal(blockedGambling.allowed, false);
  assert.equal(blockedGambling.statusLabel, "BLOCKED BY KNIGHT");

  const allowedStudy = evaluateDomainPolicy("khanacademy.org", "walled-garden", strictPreset, []);
  assert.equal(allowedStudy.allowed, true);
  assert.equal(allowedStudy.statusLabel, "ALLOWED");

  const walledBlocked = evaluateDomainPolicy("youtube.com", "walled-garden", strictPreset, []);
  assert.equal(walledBlocked.allowed, false);

  const overrideAllowed = evaluateDomainPolicy(
    "youtube.com",
    "walled-garden",
    strictPreset,
    [{ domain: "youtube.com", rule: "allow", note: "Homework Channel" }],
  );
  assert.equal(overrideAllowed.allowed, true);
  assert.equal(overrideAllowed.matchedRule, "Always Allow Override");

  const blockBeatsAllow = evaluateDomainPolicy(
    "aviator-bet.com",
    "moderate",
    moderatePreset,
    [
      ...DEFAULT_DOMAIN_OVERRIDES,
      { domain: "aviator-bet.com", rule: "allow", note: "Lower priority" },
    ],
  );
  assert.equal(blockBeatsAllow.allowed, false);
  assert.equal(blockBeatsAllow.matchedRule, "Always Block Override");
});

test("computeTimelineTrackX and applyTimeLimitChip clamp cleanly and stay immutable", () => {
  assert.equal(computeTimelineTrackX(0.5, 1000, 1200), 0);
  assert.equal(computeTimelineTrackX(0, 2400, 1200), 0);
  assert.equal(computeTimelineTrackX(0.5, 2400, 1200), -600);
  assert.equal(computeTimelineTrackX(1, 2400, 1200), -1200);
  assert.equal(computeTimelineTrackX(3, 2400, 1200), -1200);

  const updated = applyTimeLimitChip(TIME_LIMIT_CHIPS, "youtube", 30, 180);
  assert.notEqual(updated, TIME_LIMIT_CHIPS);
  const ytBefore = TIME_LIMIT_CHIPS.find((c) => c.siteId === "youtube");
  const ytAfter = updated.find((c) => c.siteId === "youtube");
  assert.equal(ytBefore?.budgetMinutes, 30);
  assert.equal(ytAfter?.budgetMinutes, 60);

  const capped = applyTimeLimitChip(updated, "youtube", 500, 180);
  assert.equal(capped.find((c) => c.siteId === "youtube")?.budgetMinutes, 180);
});
