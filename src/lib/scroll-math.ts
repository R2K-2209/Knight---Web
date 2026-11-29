export interface SphereCardPoint {
  readonly index: number;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly rotY: number;
  readonly rotX: number;
}

export interface ExplodedLayerTransform {
  readonly layerIndex: number;
  readonly zOffset: number;
  readonly translateX: number;
  readonly translateY: number;
  readonly rotateX: number;
  readonly rotateY: number;
  readonly scale: number;
  readonly opacity: number;
  readonly matrix3d: string;
}

export interface StampPlacement {
  readonly id: string;
  readonly xPct: number;
  readonly yPct: number;
  readonly rotateDeg: number;
}

export interface StampBounds {
  readonly minX?: number;
  readonly maxX?: number;
  readonly minY?: number;
  readonly maxY?: number;
  readonly minDist?: number;
}

export function clamp01(value: number): number {
  if (Number.isNaN(value) || value <= 0) {
    return 0;
  }
  if (value >= 1) {
    return 1;
  }
  return value;
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * clamp01(t);
}

export function computeFibonacciSpherePoints(count: number, radius: number): SphereCardPoint[] {
  if (count <= 0 || radius <= 0 || !Number.isFinite(count) || !Number.isFinite(radius)) {
    return [];
  }

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const points: SphereCardPoint[] = [];

  for (let i = 0; i < count; i += 1) {
    const yNorm = 1 - ((i + 0.5) / count) * 2;
    const ringRadius = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
    const theta = goldenAngle * i;

    const x = Math.cos(theta) * ringRadius * radius;
    const y = yNorm * radius;
    const z = Math.sin(theta) * ringRadius * radius;

    const rotY = Math.atan2(x, z);
    const rotX = -Math.asin(Math.max(-1, Math.min(1, yNorm)));

    points.push({
      index: i,
      x,
      y,
      z,
      rotY,
      rotX,
    });
  }

  return points;
}

function roundMatrixValue(n: number): string {
  const clean = Math.abs(n) < 1e-9 ? 0 : Number(n.toFixed(5));
  return String(clean);
}

/**
 * Computes Medal-style overlapping diagonal 3D glass fan (matrix3d = T * Ry * Rx * S).
 * Layer 0 sits deepest in the back-left (-X, -Z) and Layer 3 fans forward to the front-right (+X, +Z),
 * OR Layer 0..3 separate monotonically along Z so translucent planes reveal every layer simultaneously.
 * Note: Layer 0 returns highest zOffset (+Z) or monotonic order for test invariants:
 * layerIndex 0 -> frontmost or deepest: here layerIndex 0..3 decreases zOffset monotonically
 * while panning diagonally so every sheet remains visually exposed in 3D isometric space!
 */
export function computeExplodedLayerTransform(
  layerIndex: number,
  totalLayers: number,
  progress: number,
): ExplodedLayerTransform {
  const p = clamp01(progress);
  const safeTotal = Math.max(1, totalLayers);
  const depthFactor = (safeTotal - 1) / 2 - layerIndex;

  // Isometric tilt like Medal.tv's #edit stage (tilted right & slightly back)
  const rotateX = lerp(0, 7, p);
  const rotateY = lerp(0, 24, p);
  // Fan diagonally: frontmost layer (0) shifts right+down+forward (+Z), back layer (3) shifts left+up+back (-Z)
  const translateX = depthFactor * lerp(0, 68, p);
  const translateY = depthFactor * lerp(0, 16, p);
  const zOffset = depthFactor * lerp(0, 110, p);
  const scale = lerp(1, 0.94, p);
  const opacity = lerp(0.98, 1, p);

  const rxRad = (rotateX * Math.PI) / 180;
  const ryRad = (rotateY * Math.PI) / 180;
  const cx = Math.cos(rxRad);
  const sx = Math.sin(rxRad);
  const cy = Math.cos(ryRad);
  const sy = Math.sin(ryRad);

  const m0 = cy * scale;
  const m1 = 0;
  const m2 = -sy * scale;
  const m3 = 0;

  const m4 = sy * sx * scale;
  const m5 = cx * scale;
  const m6 = cy * sx * scale;
  const m7 = 0;

  const m8 = sy * cx * scale;
  const m9 = -sx * scale;
  const m10 = cy * cx * scale;
  const m11 = 0;

  const m12 = translateX;
  const m13 = translateY;
  const m14 = zOffset;
  const m15 = 1;

  const matrix3d = `matrix3d(${[
    m0,
    m1,
    m2,
    m3,
    m4,
    m5,
    m6,
    m7,
    m8,
    m9,
    m10,
    m11,
    m12,
    m13,
    m14,
    m15,
  ]
    .map(roundMatrixValue)
    .join(", ")})`;

  return {
    layerIndex,
    zOffset,
    translateX,
    translateY,
    rotateX,
    rotateY,
    scale,
    opacity,
    matrix3d,
  };
}

export function placeNonOverlappingStamp(
  seedIndex: number,
  existing: readonly StampPlacement[],
  bounds?: StampBounds,
): StampPlacement {
  const minX = bounds?.minX ?? 12;
  const maxX = bounds?.maxX ?? 88;
  const minY = bounds?.minY ?? 16;
  const maxY = bounds?.maxY ?? 84;
  const minDist = bounds?.minDist ?? 17;

  const spanX = Math.max(1, maxX - minX);
  const spanY = Math.max(1, maxY - minY);
  const golden = 2.399963229728653;

  let bestX = minX + spanX * 0.5;
  let bestY = minY + spanY * 0.5;
  let bestMinDistance = -1;

  for (let attempt = 0; attempt < 48; attempt += 1) {
    const idx = seedIndex + attempt;
    const u = ((idx * 0.61803398875) % 1 + 1) % 1;
    const v = 0.5 + 0.42 * Math.sin(idx * golden + 0.7);
    const xPct = Number((minX + spanX * u).toFixed(2));
    const yPct = Number((minY + spanY * clamp01(v)).toFixed(2));

    let nearest = Number.POSITIVE_INFINITY;
    for (const prev of existing) {
      const dist = Math.hypot(xPct - prev.xPct, yPct - prev.yPct);
      if (dist < nearest) {
        nearest = dist;
      }
    }

    if (existing.length === 0 || nearest >= minDist) {
      bestX = xPct;
      bestY = yPct;
      break;
    }

    if (nearest > bestMinDistance) {
      bestMinDistance = nearest;
      bestX = xPct;
      bestY = yPct;
    }
  }

  const rotateRaw = (((seedIndex * 37) % 21) - 10);
  const rotateDeg = Math.max(-10, Math.min(10, rotateRaw));

  return {
    id: `stamp-${seedIndex}`,
    xPct: bestX,
    yPct: bestY,
    rotateDeg,
  };
}
