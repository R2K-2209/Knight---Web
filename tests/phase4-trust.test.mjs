import test from "node:test";
import assert from "node:assert/strict";
import { PRODUCT_STATS } from "../src/config/knight.ts";
import {
  BENEFIT_SPECS,
  FAQ_ITEMS,
  FAQ_TABS,
  SHIELD_ARMOR_SKINS,
  classifyPointerGesture,
  clampShieldRotation,
  computeShieldPulseEnvelope,
  formatAnimatedStat,
  getArmorSkinById,
  getLedPulseDelayMs,
  parseStatDisplayToken,
  resolveNextTabIndex,
  shouldEnableCurtainSticky,
  validateLedMatrix,
} from "../src/lib/phase4-trust.ts";

test("BENEFIT_SPECS defines 6 KB-SPEC-01..06 cards with valid distinct 5x5 LED matrices and bounded diagonal delays", () => {
  assert.equal(BENEFIT_SPECS.length, 6);
  assert.deepEqual(
    BENEFIT_SPECS.map((spec) => spec.id),
    ["KB-SPEC-01", "KB-SPEC-02", "KB-SPEC-03", "KB-SPEC-04", "KB-SPEC-05", "KB-SPEC-06"],
  );

  const matrixKeys = new Set();
  for (let cardIdx = 0; cardIdx < BENEFIT_SPECS.length; cardIdx += 1) {
    const spec = BENEFIT_SPECS[cardIdx];
    assert.ok(spec.title.length > 0);
    assert.ok(spec.description.length > 10);
    assert.ok(spec.badge.length > 0);
    assert.ok(spec.metricTag.length > 0);
    assert.ok(spec.ledLabel.length > 0);
    assert.equal(validateLedMatrix(spec.ledMatrix), true, `${spec.id} ledMatrix must be valid`);

    const sig = spec.ledMatrix.join("");
    assert.equal(matrixKeys.has(sig), false, `${spec.id} ledMatrix must be visually distinct`);
    matrixKeys.add(sig);

    for (let cellIdx = 0; cellIdx < 25; cellIdx += 1) {
      const expected =
        (Math.floor(cellIdx / 5) + (cellIdx % 5)) * 45 + (cardIdx % 6) * 60;
      const delay = getLedPulseDelayMs(cellIdx, cardIdx);
      assert.equal(delay, expected);
      assert.ok(delay >= 0 && delay <= 660);
    }
  }

  assert.ok(
    BENEFIT_SPECS.some((spec) => spec.description.includes("knight-dashboard.vercel.app")),
    "KB-SPEC-05 should reference knight-dashboard.vercel.app",
  );

  assert.equal(getLedPulseDelayMs(-1, 0), 0);
  assert.equal(getLedPulseDelayMs(25, 0), 0);
  assert.equal(getLedPulseDelayMs(4.5, 0), 0);
  assert.equal(getLedPulseDelayMs(Number.NaN, 2), 0);
  assert.equal(getLedPulseDelayMs(0, -3), 0);
  assert.equal(getLedPulseDelayMs(0, Number.NaN), 0);
  assert.equal(getLedPulseDelayMs(24, 6), getLedPulseDelayMs(24, 0));
});

test("validateLedMatrix rejects malformed lengths, all-zero matrices, and non-binary cells", () => {
  assert.equal(validateLedMatrix(new Array(25).fill(0)), false);
  assert.equal(validateLedMatrix(new Array(24).fill(1)), false);
  assert.equal(validateLedMatrix(new Array(26).fill(1)), false);

  const nonBinary = new Array(25).fill(1);
  nonBinary[12] = 2;
  assert.equal(validateLedMatrix(nonBinary), false);

  const floatCell = new Array(25).fill(1);
  floatCell[0] = 0.5;
  assert.equal(validateLedMatrix(floatCell), false);

  const nanCell = new Array(25).fill(1);
  nanCell[5] = Number.NaN;
  assert.equal(validateLedMatrix(nanCell), false);

  assert.equal(validateLedMatrix(null), false);
  assert.equal(validateLedMatrix("11111"), false);
});

test("parseStatDisplayToken and formatAnimatedStat handle PRODUCT_STATS and clamp invalid progress", () => {
  assert.deepEqual(
    PRODUCT_STATS.map((s) => s.value),
    ["0", "3", "6+", "100%"],
  );

  assert.deepEqual(parseStatDisplayToken("0"), {
    raw: "0",
    prefix: "",
    target: 0,
    suffix: "",
    decimals: 0,
  });
  assert.deepEqual(parseStatDisplayToken("3"), {
    raw: "3",
    prefix: "",
    target: 3,
    suffix: "",
    decimals: 0,
  });
  assert.deepEqual(parseStatDisplayToken("6+"), {
    raw: "6+",
    prefix: "",
    target: 6,
    suffix: "+",
    decimals: 0,
  });
  assert.deepEqual(parseStatDisplayToken("100%"), {
    raw: "100%",
    prefix: "",
    target: 100,
    suffix: "%",
    decimals: 0,
  });

  for (const stat of PRODUCT_STATS) {
    assert.equal(formatAnimatedStat(stat.value, 1), stat.value);
    assert.equal(formatAnimatedStat(stat.value, Number.POSITIVE_INFINITY), stat.value);
    assert.equal(formatAnimatedStat(stat.value, 4), stat.value);
  }

  assert.equal(formatAnimatedStat("0", 0), "0");
  assert.equal(formatAnimatedStat("0", 0.5), "0");
  assert.equal(formatAnimatedStat("0", 1), "0");

  assert.equal(formatAnimatedStat("3", 0), "0");
  assert.equal(formatAnimatedStat("3", 0.5), "2");
  assert.equal(formatAnimatedStat("3", 1), "3");

  assert.equal(formatAnimatedStat("6+", 0), "0+");
  assert.equal(formatAnimatedStat("6+", 0.5), "3+");
  assert.equal(formatAnimatedStat("6+", 1), "6+");

  assert.equal(formatAnimatedStat("100%", 0), "0%");
  assert.equal(formatAnimatedStat("100%", 0.5), "50%");
  assert.equal(formatAnimatedStat("100%", 1), "100%");

  assert.equal(formatAnimatedStat("100%", Number.NaN), "0%");
  assert.equal(formatAnimatedStat("100%", Number.NEGATIVE_INFINITY), "0%");
  assert.equal(formatAnimatedStat("100%", -0.4), "0%");
  assert.equal(formatAnimatedStat("<1ms", 1), "<1ms");
  assert.equal(formatAnimatedStat("N/A", 0.5), "0");
  assert.equal(formatAnimatedStat("-5", 1), "0");
});

test("FAQ_TABS, FAQ_ITEMS, and resolveNextTabIndex cover PARENTS/TECHNICAL tabs and WAI-ARIA wrapping", () => {
  assert.deepEqual(
    FAQ_TABS.map((t) => ({ id: t.id, label: t.label })),
    [
      { id: "parents", label: "PARENTS" },
      { id: "technical", label: "TECHNICAL" },
    ],
  );

  const parentsItems = FAQ_ITEMS.filter((item) => item.tabId === "parents");
  const technicalItems = FAQ_ITEMS.filter((item) => item.tabId === "technical");
  assert.ok(parentsItems.length >= 5);
  assert.ok(technicalItems.length >= 5);

  const ids = new Set(FAQ_ITEMS.map((item) => item.id));
  const questions = new Set(FAQ_ITEMS.map((item) => item.question));
  assert.equal(ids.size, FAQ_ITEMS.length);
  assert.equal(questions.size, FAQ_ITEMS.length);

  for (const item of FAQ_ITEMS) {
    assert.ok(item.question.endsWith("?"));
    assert.ok(item.answer.length > 20);
    assert.ok(item.tag.length > 0);
  }

  assert.ok(
    technicalItems.some((item) => item.answer.includes("knight-dashboard.vercel.app")),
    "Technical FAQ should reference knight-dashboard.vercel.app",
  );

  assert.equal(resolveNextTabIndex(0, "ArrowRight", 2), 1);
  assert.equal(resolveNextTabIndex(1, "ArrowRight", 2), 0);
  assert.equal(resolveNextTabIndex(0, "ArrowLeft", 2), 1);
  assert.equal(resolveNextTabIndex(1, "ArrowLeft", 2), 0);
  assert.equal(resolveNextTabIndex(1, "Home", 2), 0);
  assert.equal(resolveNextTabIndex(0, "End", 2), 1);
  assert.equal(resolveNextTabIndex(0, "Enter", 2), null);
  assert.equal(resolveNextTabIndex(0, "ArrowDown", 2), null);
  assert.equal(resolveNextTabIndex(0, "ArrowRight", 0), null);
});

test("SHIELD_ARMOR_SKINS, gesture classification, rotation clamp, pulse envelope, and curtain sticky guards behave safely", () => {
  assert.equal(SHIELD_ARMOR_SKINS.length, 3);
  assert.deepEqual(
    SHIELD_ARMOR_SKINS.map((s) => ({ id: s.id, name: s.name })),
    [
      { id: "obsidian-chrome", name: "Obsidian Chrome" },
      { id: "electric-plasma", name: "Electric Blue Plasma" },
      { id: "stealth-carbon", name: "Stealth Carbon" },
    ],
  );

  const plasma = getArmorSkinById("electric-plasma");
  assert.equal(plasma.id, "electric-plasma");
  assert.equal(plasma.visorHex.toLowerCase(), "#38f9ff");
  assert.equal(plasma.accentHex.toLowerCase(), "#b0f837");

  const fallbackSkin = getArmorSkinById("non-existent-skin");
  assert.equal(fallbackSkin.id, "obsidian-chrome");

  for (const skin of SHIELD_ARMOR_SKINS) {
    assert.ok(skin.metalness >= 0 && skin.metalness <= 1);
    assert.ok(skin.roughness >= 0 && skin.roughness <= 1);
    assert.ok(skin.clearcoat >= 0 && skin.clearcoat <= 1);
    assert.ok(skin.emissiveIntensity > 0);
    assert.ok(skin.audioBaseHz >= 80 && skin.audioBaseHz <= 1000);
    assert.match(skin.swatchHex, /^#[0-9a-fA-F]{6}$/);
    assert.match(skin.visorHex, /^#[0-9a-fA-F]{6}$/);
  }

  assert.equal(classifyPointerGesture(0, 80), "click");
  assert.equal(classifyPointerGesture(6, 420), "click");
  assert.equal(classifyPointerGesture(6.1, 120), "drag");
  assert.equal(classifyPointerGesture(2, 421), "drag");
  assert.equal(classifyPointerGesture(-1, 50), "drag");
  assert.equal(classifyPointerGesture(Number.NaN, 50), "drag");

  assert.deepEqual(clampShieldRotation(0.3, 1.2), { rx: 0.3, ry: 1.2 });
  assert.deepEqual(clampShieldRotation(2.4, -3.5), { rx: 0.65, ry: -3.5 });
  assert.deepEqual(clampShieldRotation(-1.8, 0.5), { rx: -0.65, ry: 0.5 });
  assert.deepEqual(clampShieldRotation(Number.NaN, Number.POSITIVE_INFINITY), { rx: 0, ry: 0 });

  const prePulse = computeShieldPulseEnvelope(-5, 620);
  assert.equal(prePulse.active, false);
  assert.equal(prePulse.progress, 0);
  assert.equal(prePulse.recoilZ, 0);
  assert.equal(prePulse.ringOpacity, 0);

  const midPulse = computeShieldPulseEnvelope(155, 620);
  assert.equal(midPulse.active, true);
  assert.ok(midPulse.progress > 0 && midPulse.progress < 1);
  assert.ok(midPulse.recoilZ <= 0 && midPulse.recoilZ >= -0.4);
  assert.ok(midPulse.ringScale > 0.65 && midPulse.ringScale <= 2.4);
  assert.ok(midPulse.ringOpacity > 0 && midPulse.ringOpacity <= 1);
  assert.ok(midPulse.visorBoost > 0 && midPulse.visorBoost <= 1.5);

  const postPulse = computeShieldPulseEnvelope(620, 620);
  assert.equal(postPulse.active, false);
  assert.equal(postPulse.progress, 1);
  assert.equal(postPulse.recoilZ, 0);
  assert.equal(postPulse.ringOpacity, 0);
  assert.equal(postPulse.visorBoost, 0);

  assert.equal(shouldEnableCurtainSticky(720, 900, 1440, false), true);
  assert.equal(shouldEnableCurtainSticky(828, 900, 1440, false), true);
  assert.equal(shouldEnableCurtainSticky(829, 900, 1440, false), false);
  assert.equal(shouldEnableCurtainSticky(600, 844, 390, false), false);
  assert.equal(shouldEnableCurtainSticky(700, 900, 768, false), true);
  assert.equal(shouldEnableCurtainSticky(700, 900, 1440, true), false);
  assert.equal(shouldEnableCurtainSticky(0, 900, 1440, false), false);
  assert.equal(shouldEnableCurtainSticky(Number.NaN, 900, 1440, false), false);
});
