import test from "node:test";
import assert from "node:assert/strict";
import {
  clamp01,
  computeExplodedLayerTransform,
  computeFibonacciSpherePoints,
  lerp,
  placeNonOverlappingStamp,
} from "../src/lib/scroll-math.ts";

test("clamp01 bounds numbers and handles NaN/Infinity safely", () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(1), 1);
  assert.equal(clamp01(3.7), 1);
  assert.equal(clamp01(Number.NaN), 0);
  assert.equal(clamp01(Number.NEGATIVE_INFINITY), 0);
  assert.equal(clamp01(Number.POSITIVE_INFINITY), 1);
});

test("lerp interpolates cleanly within clamped [0, 1] progress", () => {
  assert.equal(lerp(10, 30, 0), 10);
  assert.equal(lerp(10, 30, 0.5), 20);
  assert.equal(lerp(10, 30, 1), 30);
  assert.equal(lerp(10, 30, 4), 30);
  assert.equal(lerp(10, 30, -2), 10);
});

test("computeFibonacciSpherePoints distributes outward points evenly on target radius", () => {
  assert.deepEqual(computeFibonacciSpherePoints(0, 6), []);
  assert.deepEqual(computeFibonacciSpherePoints(10, -2), []);

  const radius = 6.2;
  const pts = computeFibonacciSpherePoints(20, radius);
  assert.equal(pts.length, 20);

  for (let i = 0; i < pts.length; i += 1) {
    const p = pts[i];
    assert.equal(p.index, i);
    const dist = Math.hypot(p.x, p.y, p.z);
    assert.ok(Math.abs(dist - radius) < 1e-6, `Expected radius ${radius}, got ${dist}`);
  }
});

test("computeExplodedLayerTransform collapses cleanly at 0 and separates 4 layers monotonically at 1", () => {
  const collapsed = computeExplodedLayerTransform(0, 4, 0);
  assert.equal(collapsed.zOffset, 0);
  assert.equal(collapsed.translateY, 0);
  assert.equal(collapsed.scale, 1);
  assert.equal(
    collapsed.matrix3d,
    "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)",
  );

  const exploded = [0, 1, 2, 3].map((idx) => computeExplodedLayerTransform(idx, 4, 1));
  assert.ok(exploded[0].zOffset > exploded[1].zOffset);
  assert.ok(exploded[1].zOffset > exploded[2].zOffset);
  assert.ok(exploded[2].zOffset > exploded[3].zOffset);

  for (const item of exploded) {
    const match = item.matrix3d.match(/^matrix3d\((.+)\)$/);
    assert.ok(match, `Invalid matrix3d format: ${item.matrix3d}`);
    const values = match[1].split(",").map((v) => Number(v.trim()));
    assert.equal(values.length, 16);
    assert.ok(values.every((v) => Number.isFinite(v)));
  }
});

test("placeNonOverlappingStamp preserves bounds and minDist across 6 consecutive placements", () => {
  const bounds = { minX: 12, maxX: 88, minY: 16, maxY: 84, minDist: 17 };
  const placed = [];

  for (let i = 0; i < 6; i += 1) {
    const next = placeNonOverlappingStamp(i, placed, bounds);
    assert.ok(next.xPct >= bounds.minX && next.xPct <= bounds.maxX);
    assert.ok(next.yPct >= bounds.minY && next.yPct <= bounds.maxY);
    assert.ok(next.rotateDeg >= -10 && next.rotateDeg <= 10);

    for (const prev of placed) {
      const dist = Math.hypot(next.xPct - prev.xPct, next.yPct - prev.yPct);
      assert.ok(dist >= bounds.minDist, `Stamp collision detected: ${dist} < ${bounds.minDist}`);
    }
    placed.push(next);
  }
});
