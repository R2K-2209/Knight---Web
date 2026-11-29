"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { usePostPaintBoot } from "@/lib/use-post-paint-boot";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { clamp01, computeFibonacciSpherePoints, lerp } from "@/lib/scroll-math";
import {
  DEFAULT_THREAT_SPEC,
  THREAT_VIDEO_SPECS,
  attachVideoLoopController,
  drawThreatVideoFrame,
  type ThreatVideoSpec,
} from "@/lib/threat-videos";

interface ShellSpec {
  readonly count: number;
  readonly rMin: number;
  readonly rMax: number;
  readonly wMin: number;
  readonly wMax: number;
  readonly rollDeg: number;
}

const SPHERE_SHELLS: readonly ShellSpec[] = [
  { count: 10, rMin: 6.2, rMax: 7.0, wMin: 2.85, wMax: 3.35, rollDeg: 9 },
  { count: 14, rMin: 8.2, rMax: 9.2, wMin: 2.25, wMax: 2.75, rollDeg: 8 },
  { count: 12, rMin: 10.2, rMax: 11.4, wMin: 1.5, wMax: 1.9, rollDeg: 6 },
];

const DOME_GLOW_PANELS = 12;

export interface HeroLockOrigin {
  dx: number;
  dy: number;
  scale: number;
}

export interface HeroWaveMetrics {
  waveProgress: number;
  scrollVel: number;
  pointerX: number;
  pointerProx: number;
  timeSec: number;
  lockOrigin: HeroLockOrigin;
}

interface KnightUniverseCanvasProps {
  onWaveMetrics?: (metrics: HeroWaveMetrics) => void;
}

function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function computeWaveCrestY(
  nx: number,
  baseProgress: number,
  time: number,
  scrollVel: number,
  pointerX: number,
  pointerProx: number,
): number {
  const waveRise = -0.16 + 1.34 * baseProgress;
  const w1 = Math.sin(nx * 6.4 - time * 0.95) * 0.024;
  const w2 = Math.cos(nx * 11.8 + time * 1.35) * 0.011;
  const swell = Math.sin(nx * 8.2 - time * 2.1) * 0.028 * scrollVel;
  const dx = (nx - pointerX) * 5.0;
  const magnet = -Math.exp(-(dx * dx)) * 0.028 * pointerProx;
  const smoothStart = clamp01(baseProgress / 0.08);
  const smoothEnd = 1 - clamp01((baseProgress - 0.92) / 0.08);
  const envelope =
    smoothStart * smoothStart * (3 - 2 * smoothStart) *
    (smoothEnd * smoothEnd * (3 - 2 * smoothEnd));
  return waveRise + (w1 + w2 + swell + magnet) * envelope;
}

const DOME_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Medal-authentic Dark RGB CRT Phosphor Matrix Sphere with calm twinkling patches
const DOME_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform float uAspect;
  uniform float uTanHalfFov;
  uniform vec3 uCamForward;
  uniform vec3 uCamRight;
  uniform vec3 uCamUp;
  uniform mat3 uInvCloudRot;
  uniform vec4 uPanelDirs[12];
  uniform vec3 uPanelCols[12];

  const float PI = 3.14159265;
  const float TWO_PI = 6.2831853;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float n000 = hash31(i);
    float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
    return mix(
      mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
      mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
      f.z
    );
  }

  void main() {
    vec2 ndc = vUv * 2.0 - 1.0;
    vec3 worldRay = normalize(
      uCamForward +
      ndc.x * uAspect * uTanHalfFov * uCamRight +
      ndc.y * uTanHalfFov * uCamUp
    );

    vec3 localDir = normalize(uInvCloudRot * worldRay);

    float theta = atan(localDir.x, -localDir.z);
    float phi = asin(clamp(localDir.y, -0.998, 0.998));

    const float N_COLS = 480.0;
    const float N_ROWS = 240.0;
    vec2 grid = vec2((theta / TWO_PI + 0.5) * N_COLS, (phi / PI + 0.5) * N_ROWS);

    vec2 cellId = floor(grid);
    vec2 wrapId = vec2(mod(cellId.x, N_COLS), cellId.y);
    vec2 f = fract(grid) - 0.5;

    float h = hash21(wrapId);
    float h2 = hash21(wrapId + vec2(37.1, 91.7));

    vec2 boxQ = abs(f) - vec2(0.29, 0.29);
    float boxSdf = length(max(boxQ, 0.0)) + min(max(boxQ.x, boxQ.y), 0.0) - 0.07;
    float roundedCell = 1.0 - smoothstep(-0.045, 0.045, boxSdf);

    float xTriad = clamp(f.x / 0.37 + 0.5, 0.0, 1.0);
    float rStripe = exp(-pow((xTriad - 0.18) / 0.19, 2.0));
    float gStripe = exp(-pow((xTriad - 0.50) / 0.19, 2.0));
    float bStripe = exp(-pow((xTriad - 0.82) / 0.19, 2.0));
    vec3 crtRgb = vec3(rStripe, gStripe, bStripe) * 0.86 + 0.14;

    // Very calm slow-breathing constellation cloud patches
    float nA = noise3(localDir * 4.5 + vec3(uTime * 0.008, -uTime * 0.006, uTime * 0.005));
    float nB = noise3(localDir * 9.8 - vec3(uTime * 0.009, uTime * 0.007, -uTime * 0.005));
    float cloudPatch = smoothstep(0.46, 0.83, nA * 0.65 + nB * 0.35);

    vec2 modId = floor(wrapId / 8.0);
    float modHash = hash21(modId);
    float modWave = 0.5 + 0.5 * sin(uTime * (0.20 + modHash * 0.34) + modHash * 41.3);
    float zoneVal = floor(clamp(noise3(localDir * 5.6 + vec3(3.1, 7.4, 1.9) + uTime * 0.006), 0.0, 0.999) * 5.0);

    float pat0 = roundedCell;
    float pat1 = 1.0 - smoothstep(0.09, 0.19, length(f));
    float diagOn = mix(0.26, 1.0, mod(wrapId.x + wrapId.y, 2.0));
    float pat2 = roundedCell * diagOn;
    vec2 subF = fract(f * 2.0) - 0.5;
    float pat3 = (1.0 - smoothstep(0.15, 0.27, max(abs(subF.x), abs(subF.y)))) * roundedCell;
    float tickSdf = max(min(abs(f.y - 0.125), abs(f.y + 0.125)) - 0.055, abs(f.x) - 0.24);
    float pat4 = (1.0 - smoothstep(-0.02, 0.05, tickSdf)) * roundedCell;

    float shapePattern =
      pat0 * (1.0 - step(0.5, abs(zoneVal - 0.0))) +
      pat1 * (1.0 - step(0.5, abs(zoneVal - 1.0))) +
      pat2 * (1.0 - step(0.5, abs(zoneVal - 2.0))) +
      pat3 * (1.0 - step(0.5, abs(zoneVal - 3.0))) +
      pat4 * (1.0 - step(0.5, abs(zoneVal - 4.0)));

    float twinkle = pow(clamp(0.5 + 0.5 * sin(uTime * (0.35 + h * 0.85) + h2 * 51.0 + nA * 4.0), 0.0, 1.0), 2.4);
    float patchPresence = mix(0.24, 1.0, smoothstep(0.32, 0.78, modWave)) * cloudPatch;
    float patchLuma = patchPresence * shapePattern * (0.35 + 0.65 * twinkle) * smoothstep(0.14, 0.88, h * 0.45 + cloudPatch * 0.55);

    float darkZone = 1.0 - smoothstep(0.15, 0.55, cloudPatch);
    float sparseSpark = step(0.942, h2) * pow(0.5 + 0.5 * sin(uTime * (0.42 + h * 0.8) + h * 62.83), 3.6);
    float darkTwinkleLuma = darkZone * sparseSpark * roundedCell * 0.24;

    vec3 screenBleed = vec3(0.0);
    for (int i = 0; i < 12; i++) {
      float w = uPanelDirs[i].w;
      float d = max(0.0, dot(localDir, uPanelDirs[i].xyz));
      float halo = pow(d, 13.0) * w;
      screenBleed += uPanelCols[i] * halo;
    }

    float centerSoft = 0.42 + 0.58 * smoothstep(0.1, 0.52, length(ndc * vec2(0.7, 1.05)));
    float outerVignette = 1.0 - smoothstep(0.68, 1.38, length(ndc));

    vec3 baseTriadCol = crtRgb * (0.068 * roundedCell);
    vec3 litCellTint = mix(vec3(0.88, 0.91, 0.96), crtRgb, 0.36);
    vec3 litGlowCol = litCellTint * (patchLuma * 0.33 + darkTwinkleLuma);
    vec3 haloCol = screenBleed * crtRgb * roundedCell * 0.16;

    vec3 bg = vec3(0.031, 0.035, 0.043);
    vec3 col = bg + (baseTriadCol + (litGlowCol + haloCol) * centerSoft) * outerVignette;
    gl_FragColor = vec4(col, 1.0);
  }
`;

const CARD_VERT = /* glsl */ `
  varying vec2 vUv;
  varying float vDepthBlur;
  varying vec2 vScreenNdc;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = -mvPos.z;
    vDepthBlur = smoothstep(5.8, 12.6, dist);
    vec4 clipPos = projectionMatrix * mvPos;
    vScreenNdc = clipPos.xy / max(0.001, clipPos.w);
    gl_Position = clipPos;
  }
`;

// Pre-blurred Dark Cinematic Threat Screen Shader keeping background cards moody and soft
const CARD_FRAG = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  varying float vDepthBlur;
  varying vec2 vScreenNdc;

  uniform sampler2D uMap;
  uniform float uOpacity;

  void main() {
    vec2 centered = (vUv - 0.5) * vec2(1.0, 0.5625);
    vec2 boxD = abs(centered) - vec2(0.478, 0.258);
    float boxSdf = length(max(boxD, 0.0)) + min(max(boxD.x, boxD.y), 0.0) - 0.022;
    float cardMask = 1.0 - smoothstep(-0.004, 0.006, boxSdf);

    float edgeDist = length(vScreenNdc * vec2(0.78, 1.0));
    float radialBlur = smoothstep(0.4, 1.15, edgeDist);
    float blurRadius = clamp(0.0045 + vDepthBlur * 0.017 + radialBlur * 0.008, 0.0045, 0.026);

    vec2 o = vec2(blurRadius, blurRadius * 1.45);
    vec4 sum = vec4(0.0);
    sum += texture2D(uMap, clamp(vUv + vec2(-o.x, -o.y), 0.0, 1.0)) * 0.08;
    sum += texture2D(uMap, clamp(vUv + vec2(0.0, -o.y), 0.0, 1.0)) * 0.12;
    sum += texture2D(uMap, clamp(vUv + vec2(o.x, -o.y), 0.0, 1.0)) * 0.08;
    sum += texture2D(uMap, clamp(vUv + vec2(-o.x, 0.0), 0.0, 1.0)) * 0.12;
    sum += texture2D(uMap, clamp(vUv, 0.0, 1.0)) * 0.2;
    sum += texture2D(uMap, clamp(vUv + vec2(o.x, 0.0), 0.0, 1.0)) * 0.12;
    sum += texture2D(uMap, clamp(vUv + vec2(-o.x, o.y), 0.0, 1.0)) * 0.08;
    sum += texture2D(uMap, clamp(vUv + vec2(0.0, o.y), 0.0, 1.0)) * 0.12;
    sum += texture2D(uMap, clamp(vUv + vec2(o.x, o.y), 0.0, 1.0)) * 0.08;

    float rimGlow = (1.0 - smoothstep(0.0, 0.008, abs(boxSdf))) * 0.09;
    float scan = 0.95 + 0.05 * sin(vUv.y * 220.0);
    float depthDim = mix(0.88, 0.56, vDepthBlur);

    vec3 finalCol = sum.rgb * scan * depthDim + vec3(0.82, 0.90, 0.96) * rimGlow;
    gl_FragColor = vec4(finalCol, sum.a * cardMask * uOpacity);
  }
`;

const POST_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const POST_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uSceneTex;
  uniform float uTime;
  uniform float uWaveProgress;
  uniform float uScrollVel;
  uniform float uPointerX;
  uniform float uPointerProx;

  float computeWaveY(float nx, float baseProgress, float time, float scrollVel, float pointerX, float pointerProx) {
    float waveRise = mix(-0.16, 1.18, baseProgress);
    float w1 = sin(nx * 6.4 - time * 0.95) * 0.024;
    float w2 = cos(nx * 11.8 + time * 1.35) * 0.011;
    float swell = sin(nx * 8.2 - time * 2.1) * 0.028 * scrollVel;
    float dx = (nx - pointerX) * 5.0;
    float magnet = -exp(-(dx * dx)) * 0.028 * pointerProx;
    float envelope = smoothstep(0.0, 0.08, baseProgress) * (1.0 - smoothstep(0.92, 1.0, baseProgress));
    return waveRise + (w1 + w2 + swell + magnet) * envelope;
  }

  void main() {
    float p = clamp(uWaveProgress, 0.0, 1.0);
    if (p <= 0.001) {
      gl_FragColor = texture2D(uSceneTex, vUv);
      return;
    }

    float waveY = computeWaveY(vUv.x, p, uTime, uScrollVel, uPointerX, uPointerProx);
    float d = vUv.y - waveY;

    float envelope = smoothstep(0.0, 0.07, p) * (1.0 - smoothstep(0.92, 1.0, p));
    float meltHeight = 0.28;
    float band = clamp(1.0 - max(d, 0.0) / meltHeight, 0.0, 1.0);
    float contact = pow(band, 1.65) * (0.45 + 0.55 * envelope) * step(-0.004, d);

    float stretchY = contact * 0.22;
    float slopeRipple = sin(vUv.y * 24.0 - uTime * 3.2 + vUv.x * 11.0) * contact * 0.018;
    float blurSpan = contact * 0.044;

    vec3 accum = vec3(0.0);
    const int TAPS = 7;
    for (int i = 0; i < TAPS; i++) {
      float t = (float(i) / float(TAPS - 1)) * 2.0 - 1.0;

      vec2 uvR = clamp(vUv + vec2(slopeRipple * 1.3 + t * contact * 0.009, stretchY * 1.24 + t * blurSpan), 0.001, 0.999);
      vec2 uvG = clamp(vUv + vec2(slopeRipple + t * contact * 0.004, stretchY * 1.00 + t * blurSpan), 0.001, 0.999);
      vec2 uvB = clamp(vUv + vec2(-slopeRipple * 1.15 - t * contact * 0.009, stretchY * 0.74 + t * blurSpan), 0.001, 0.999);

      accum.r += texture2D(uSceneTex, uvR).r;
      accum.g += texture2D(uSceneTex, uvG).g;
      accum.b += texture2D(uSceneTex, uvB).b;
    }
    vec3 melted = accum / float(TAPS);

    float crestAura = exp(-max(d, 0.0) * 24.0) * (0.42 + uScrollVel * 0.16) * (0.4 + 0.6 * envelope);
    float hotCore = exp(-max(d, 0.0) * 110.0) * 0.65 * (0.4 + 0.6 * envelope);
    vec3 lime = vec3(0.690, 0.973, 0.216);
    vec3 brightCore = vec3(0.88, 1.0, 0.56);
    vec3 aboveCol = melted + lime * crestAura + brightCore * hotCore;

    vec3 baseCharcoal = vec3(0.06667, 0.06667, 0.06667);
    float rimBloom = exp(min(d, 0.0) * 30.0) * 0.28;
    vec3 belowCol = baseCharcoal + lime * rimBloom;

    vec3 finalCol = mix(belowCol, aboveCol, smoothstep(-0.002, 0.003, d));
    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

interface FloatingPanelNode {
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  baseOpacity: number;
  basePos: THREE.Vector3;
  baseDir: THREE.Vector3;
  bobDir: THREE.Vector3;
  bobAmp: number;
  freq: number;
  phase: number;
  widthCard: number;
  spec: ThreatVideoSpec;
  glowWeight: number;
}

export function KnightUniverseCanvas({ onWaveMetrics }: KnightUniverseCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const curtainCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const onWaveMetricsRef = useRef(onWaveMetrics);

  useEffect(() => {
    onWaveMetricsRef.current = onWaveMetrics;
  }, [onWaveMetrics]);

  const bootReady = usePostPaintBoot(140);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!bootReady) {
      return;
    }

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const curtainCanvas = curtainCanvasRef.current;
    if (!container || !canvas || !curtainCanvas) {
      return;
    }

    const curtainCtx = curtainCanvas.getContext("2d");

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: false,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const gl = renderer.getContext();
    const probeTex = gl.createTexture();
    const cleanProbePixel = new Uint8Array([0, 0, 0, 255]);
    const canUploadSourceToGl = (source: TexImageSource): boolean => {
      if (!probeTex) return false;
      const prevTex = gl.getParameter(gl.TEXTURE_BINDING_2D) as WebGLTexture | null;
      gl.bindTexture(gl.TEXTURE_2D, probeTex);
      let ok = false;
      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
        ok = true;
      } catch {
        ok = false;
      } finally {
        try {
          gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            1,
            1,
            0,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            cleanProbePixel,
          );
        } catch {
          // Context lost during unmount; ignore cleanup reset
        }
        gl.bindTexture(gl.TEXTURE_2D, prevTex);
      }
      return ok;
    };

    const createDataFallbackTexture = (spec: ThreatVideoSpec): THREE.DataTexture => {
      const w = 64;
      const h = 36;
      const data = new Uint8Array(w * h * 4);
      const [gr, gg, gb] = spec.glowColor;
      for (let y = 0; y < h; y += 1) {
        const ny = y / (h - 1);
        for (let x = 0; x < w; x += 1) {
          const nx = x / (w - 1);
          const dist = Math.hypot(nx - 0.5, ny - 0.5);
          const glow = Math.max(0, 1 - dist * 1.45);
          const scan = y % 4 === 0 ? 0.88 : 1.0;
          const idx = (y * w + x) * 4;
          data[idx] = Math.min(255, Math.round((12 + gr * glow * 130) * scan));
          data[idx + 1] = Math.min(255, Math.round((14 + gg * glow * 130) * scan));
          data[idx + 2] = Math.min(255, Math.round((20 + gb * glow * 130) * scan));
          data[idx + 3] = 255;
        }
      }
      const dataTex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
      dataTex.colorSpace = THREE.SRGBColorSpace;
      dataTex.minFilter = THREE.LinearFilter;
      dataTex.magFilter = THREE.LinearFilter;
      dataTex.needsUpdate = true;
      return dataTex;
    };

    let width = 1;
    let height = 1;

    const renderTarget = new THREE.WebGLRenderTarget(1, 1, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
    });

    const BASE_FOV = 58;
    const TAN_HALF_BASE_FOV = Math.tan(THREE.MathUtils.degToRad(BASE_FOV * 0.5));
    const camera = new THREE.PerspectiveCamera(BASE_FOV, 1, 0.1, 45);
    camera.position.set(0, 0, 0);

    const panelDirArray: THREE.Vector4[] = Array.from(
      { length: DOME_GLOW_PANELS },
      () => new THREE.Vector4(0, 0, -1, 0),
    );
    const panelColArray: THREE.Vector3[] = Array.from(
      { length: DOME_GLOW_PANELS },
      () => new THREE.Vector3(0.4, 0.7, 1.0),
    );

    const domeScene = new THREE.Scene();
    const domeCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const domeUniforms = {
      uTime: { value: 0 },
      uAspect: { value: 1 },
      uTanHalfFov: { value: TAN_HALF_BASE_FOV },
      uCamForward: { value: new THREE.Vector3(0, 0, -1) },
      uCamRight: { value: new THREE.Vector3(1, 0, 0) },
      uCamUp: { value: new THREE.Vector3(0, 1, 0) },
      uInvCloudRot: { value: new THREE.Matrix3() },
      uPanelDirs: { value: panelDirArray },
      uPanelCols: { value: panelColArray },
    };
    const domeMat = new THREE.ShaderMaterial({
      vertexShader: DOME_VERT,
      fragmentShader: DOME_FRAG,
      uniforms: domeUniforms,
      depthTest: false,
      depthWrite: false,
    });
    const quadGeo = new THREE.PlaneGeometry(2, 2);
    const domeQuad = new THREE.Mesh(quadGeo, domeMat);
    domeScene.add(domeQuad);

    const scene = new THREE.Scene();
    const cloudGroup = new THREE.Group();
    scene.add(cloudGroup);

    interface LiveVideoFeed {
      spec: ThreatVideoSpec;
      canvas: HTMLCanvasElement;
      canvasW: number;
      canvasH: number;
      aspectRatio: number;
      ctx: CanvasRenderingContext2D | null;
      canvasAllowed: boolean;
      texture: THREE.Texture;
      boundMaterials: THREE.ShaderMaterial[];
      video: HTMLVideoElement | null;
      videoState: "pending" | "ready-gl" | "blocked";
      detachVideoLoop: (() => void) | null;
    }

    const FEED_W = 480;
    const resumePendingVideos = () => {
      for (const feed of videoFeeds) {
        if (feed.video && feed.video.paused) {
          void feed.video.play().catch(() => {});
        }
      }
    };

    const videoFeeds: LiveVideoFeed[] = THREAT_VIDEO_SPECS.map((spec, idx) => {
      const aspectRatio = spec.aspectRatio ?? 16 / 9;
      const canvasW = FEED_W;
      const canvasH = Math.max(180, Math.round(FEED_W / aspectRatio));
      const c = document.createElement("canvas");
      c.width = canvasW;
      c.height = canvasH;
      const vctx = c.getContext("2d");
      if (vctx) {
        drawThreatVideoFrame(vctx, canvasW, canvasH, spec, 0.5, idx, true);
      }

      const canvasAllowed = canUploadSourceToGl(c);
      let texture: THREE.Texture;
      if (canvasAllowed) {
        const canvasTex = new THREE.CanvasTexture(c);
        canvasTex.colorSpace = THREE.SRGBColorSpace;
        canvasTex.minFilter = THREE.LinearFilter;
        canvasTex.magFilter = THREE.LinearFilter;
        canvasTex.generateMipmaps = false;
        canvasTex.needsUpdate = true;
        texture = canvasTex;
      } else {
        texture = createDataFallbackTexture(spec);
      }

      let video: HTMLVideoElement | null = null;
      let detachVideoLoop: (() => void) | null = null;
      if (spec.videoSrc) {
        video = document.createElement("video");
        if (/^https?:\/\//i.test(spec.videoSrc)) {
          video.crossOrigin = "anonymous";
        }
        video.src = spec.videoSrc;
        video.preload = "auto";
        detachVideoLoop = attachVideoLoopController(video, spec, reducedMotion);
      }

      return {
        spec,
        canvas: c,
        canvasW,
        canvasH,
        aspectRatio,
        ctx: vctx,
        canvasAllowed,
        texture,
        boundMaterials: [],
        video,
        videoState: spec.videoSrc ? "pending" : "blocked",
        detachVideoLoop,
      };
    });

    const realVideoFeeds = videoFeeds.filter((feed) => Boolean(feed.spec.videoSrc));
    const preferredInitialSpec = realVideoFeeds[0]?.spec ?? DEFAULT_THREAT_SPEC;
    window.dispatchEvent(
      new CustomEvent<ThreatVideoSpec>("knight:selected-threat", { detail: preferredInitialSpec }),
    );
    window.addEventListener("pointerdown", resumePendingVideos, { passive: true });

    const unitGeo = new THREE.PlaneGeometry(1, 9 / 16);
    const cardMaterials: THREE.ShaderMaterial[] = [];
    const panels: FloatingPanelNode[] = [];
    let globalIdx = 0;
    const origin = new THREE.Vector3(0, 0, 0);
    const worldUp = new THREE.Vector3(0, 1, 0);

    for (let sIdx = 0; sIdx < SPHERE_SHELLS.length; sIdx += 1) {
      const shell = SPHERE_SHELLS[sIdx];
      const shellPts = computeFibonacciSpherePoints(shell.count, 1.0);

      for (let i = 0; i < shellPts.length; i += 1) {
        const pt = shellPts[i];
        const dir = new THREE.Vector3(pt.x, pt.y * 0.92, pt.z).normalize();

        if (sIdx === 0 && dir.z < -0.92) {
          dir.x = dir.x >= 0 ? 0.42 : -0.42;
          dir.y = dir.y >= 0 ? 0.34 : -0.34;
          dir.normalize();
        }

        const r = lerp(shell.rMin, shell.rMax, seededUnit(globalIdx * 3 + 1));
        const widthCard = lerp(shell.wMin, shell.wMax, seededUnit(globalIdx * 3 + 2));
        const feed =
          realVideoFeeds.length > 0 && (sIdx === 0 || globalIdx % 2 === 0)
            ? realVideoFeeds[globalIdx % realVideoFeeds.length]
            : videoFeeds[globalIdx % videoFeeds.length];
        const baseOpacity = sIdx === 0 ? 0.92 : sIdx === 1 ? 0.82 : 0.65;

        const mat = new THREE.ShaderMaterial({
          vertexShader: CARD_VERT,
          fragmentShader: CARD_FRAG,
          transparent: true,
          depthWrite: false,
          side: THREE.FrontSide,
          uniforms: {
            uMap: { value: feed.texture },
            uOpacity: { value: baseOpacity },
          },
        });
        feed.boundMaterials.push(mat);
        cardMaterials.push(mat);

        const mesh = new THREE.Mesh(unitGeo, mat);
        const basePos = dir.clone().multiplyScalar(r);
        mesh.position.copy(basePos);
        mesh.scale.set(widthCard, widthCard * ((16 / 9) / feed.aspectRatio), 1);

        const rollRad = ((seededUnit(globalIdx * 7 + 5) - 0.5) * 2 * shell.rollDeg * Math.PI) / 180;
        mesh.lookAt(origin);
        mesh.rotateZ(rollRad);

        const bobDir = new THREE.Vector3(
          seededUnit(globalIdx * 11 + 1) - 0.5,
          seededUnit(globalIdx * 11 + 2) - 0.5,
          seededUnit(globalIdx * 11 + 3) - 0.5,
        )
          .cross(dir)
          .normalize();
        if (bobDir.lengthSq() < 0.01) {
          bobDir.copy(worldUp);
        }

        cloudGroup.add(mesh);
        panels.push({
          mesh,
          mat,
          baseOpacity,
          basePos,
          baseDir: dir,
          bobDir,
          bobAmp: 0.07 + seededUnit(globalIdx * 13) * 0.12,
          freq: 0.16 + seededUnit(globalIdx * 17) * 0.22,
          phase: seededUnit(globalIdx * 19) * Math.PI * 2,
          widthCard,
          spec: feed.spec,
          glowWeight: sIdx === 0 ? 1.0 : sIdx === 1 ? 0.65 : 0.35,
        });

        globalIdx += 1;
      }
    }

    const postScene = new THREE.Scene();
    const postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const postUniforms = {
      uSceneTex: { value: renderTarget.texture },
      uTime: { value: 0 },
      uWaveProgress: { value: 0 },
      uScrollVel: { value: 0 },
      uPointerX: { value: 0.5 },
      uPointerProx: { value: 0 },
    };
    const postMat = new THREE.ShaderMaterial({
      vertexShader: POST_VERT,
      fragmentShader: POST_FRAG,
      uniforms: postUniforms,
      depthTest: false,
      depthWrite: false,
    });
    const postQuad = new THREE.Mesh(quadGeo, postMat);
    postScene.add(postQuad);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderTarget.setSize(Math.round(width * dpr), Math.round(height * dpr));
      domeUniforms.uAspect.value = width / height;

      curtainCanvas.width = Math.round(width * dpr);
      curtainCanvas.height = Math.round(height * dpr);
      curtainCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const resizeObserver = new ResizeObserver(() => {
      resize();
    });
    resizeObserver.observe(container);

    let waveProgress = 0;
    let lastScrollY = window.scrollY || 0;
    let scrollVel = 0;

    const syncScroll = () => {
      const heroEl = document.getElementById("hero");
      const vh = window.innerHeight || 900;
      const runDistance = vh * 0.72;
      if (!heroEl) {
        waveProgress = 0;
        return;
      }
      const rect = heroEl.getBoundingClientRect();
      const scrolled = Math.max(0, -rect.top);
      waveProgress = clamp01(scrolled / Math.max(1, runDistance));

      const nowY = window.scrollY || 0;
      const dy = nowY - lastScrollY;
      lastScrollY = nowY;
      scrollVel = Math.min(1.4, scrollVel + Math.abs(dy) * 0.012);
    };
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });

    let isDragging = false;
    let diveActive = false;
    let tDive = 0;
    let lastX = 0;
    let lastY = 0;
    let rotX = 0;
    let rotY = 0;
    let velX = 0;
    let velY = 0;
    let parallaxX = 0;
    let parallaxY = 0;
    let pointerNormX = 0.5;
    let pointerProx = 0;
    let pointerInside = false;

    const onPointerDown = (event: PointerEvent) => {
      if (waveProgress > 0.7) return;
      isDragging = true;
      diveActive = true;
      lastX = event.clientX;
      lastY = event.clientY;
      container.classList.remove("cursor-grab");
      container.classList.add("cursor-grabbing");
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nx = clamp01((event.clientX - rect.left) / rect.width);
        pointerNormX = nx;
        pointerInside = true;
        parallaxX = (nx - 0.5) * 0.08;
        parallaxY = ((event.clientY - rect.top) / rect.height - 0.5) * -0.06;
      }
      if (!isDragging) {
        return;
      }
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      velY = dx * 0.0032;
      velX = dy * 0.0024;
      rotY += velY;
      rotX = Math.max(-0.55, Math.min(0.55, rotX + velX));
    };

    const stopInteraction = () => {
      isDragging = false;
      diveActive = false;
      container.classList.remove("cursor-grabbing");
      container.classList.add("cursor-grab");
    };

    const onPointerLeave = () => {
      pointerInside = false;
      stopInteraction();
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", stopInteraction);
    window.addEventListener("pointercancel", stopInteraction);
    container.addEventListener("pointerleave", onPointerLeave);

    const tempCamForward = new THREE.Vector3();
    const tempCamRight = new THREE.Vector3();
    const tempCamUp = new THREE.Vector3();
    const tempRotMat3 = new THREE.Matrix3();
    const tempMat4 = new THREE.Matrix4();
    const tempWorldDir = new THREE.Vector3();
    const tempWorldPos = new THREE.Vector3();
    const tempProjected = new THREE.Vector3();
    const sortedPanelScores: { idx: number; dot: number }[] = [];

    let lockedIdx = -1;
    const lockedOrigin: HeroLockOrigin = { dx: 0, dy: Math.round((window.innerHeight || 900) * 0.16), scale: 0.36 };

    const chooseAndLockPrimaryPanel = () => {
      camera.updateMatrixWorld();
      cloudGroup.updateMatrixWorld();

      let bestIdx = -1;
      let bestScore = Infinity;
      const preferReal = realVideoFeeds.length > 0;

      for (let i = 0; i < panels.length; i += 1) {
        const pNode = panels[i];
        if (preferReal && !pNode.spec.videoSrc) {
          continue;
        }
        pNode.mesh.getWorldPosition(tempWorldPos);
        const dist = tempWorldPos.distanceTo(camera.position);
        tempProjected.copy(tempWorldPos).project(camera);

        if (tempProjected.z >= 1 || Math.abs(tempProjected.x) > 0.88 || Math.abs(tempProjected.y) > 0.88) {
          continue;
        }
        // Favor prominent close foreground cards closest to visual focus on screen (like Medal's jC())
        const radialPenalty = Math.hypot(tempProjected.x, tempProjected.y * 1.2);
        const score = radialPenalty + (dist / 12) * 0.25;
        if (score < bestScore) {
          bestScore = score;
          bestIdx = i;
        }
      }

      if (bestIdx < 0) {
        const fallbackIdx = panels.findIndex((p) => Boolean(p.spec.videoSrc));
        bestIdx = fallbackIdx >= 0 ? fallbackIdx : 0;
      }

      lockedIdx = bestIdx;
      const chosen = panels[bestIdx];
      chosen.mesh.visible = false;
      chosen.mesh.getWorldPosition(tempWorldPos);
      const dist = Math.max(2, tempWorldPos.distanceTo(camera.position));
      tempProjected.copy(tempWorldPos).project(camera);

      const tanHalfCur = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
      const apparentWidthPx =
        (chosen.widthCard / (2 * dist * tanHalfCur * Math.max(0.5, camera.aspect))) * width;
      const cardScale = clamp01((apparentWidthPx / 740 - 0.1) / 0.8) * 0.42 + 0.26;

      lockedOrigin.dx = tempProjected.x * width * 0.42;
      lockedOrigin.dy = -tempProjected.y * height * 0.42;
      lockedOrigin.scale = cardScale;

      window.dispatchEvent(
        new CustomEvent<ThreatVideoSpec>("knight:selected-threat", { detail: chosen.spec }),
      );
    };

    const syncDomeCameraUniforms = () => {
      camera.updateMatrixWorld();
      camera.getWorldDirection(tempCamForward);
      tempCamRight.set(1, 0, 0).applyQuaternion(camera.quaternion).normalize();
      tempCamUp.set(0, 1, 0).applyQuaternion(camera.quaternion).normalize();

      domeUniforms.uCamForward.value.copy(tempCamForward);
      domeUniforms.uCamRight.value.copy(tempCamRight);
      domeUniforms.uCamUp.value.copy(tempCamUp);
      domeUniforms.uTanHalfFov.value = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));

      cloudGroup.updateMatrixWorld();
      tempMat4.copy(cloudGroup.matrixWorld).invert();
      tempRotMat3.setFromMatrix4(tempMat4);
      domeUniforms.uInvCloudRot.value.copy(tempRotMat3);

      sortedPanelScores.length = 0;
      for (let i = 0; i < panels.length; i += 1) {
        const pNode = panels[i];
        if (!pNode.mesh.visible) continue;
        tempWorldDir.copy(pNode.baseDir).applyQuaternion(cloudGroup.quaternion);
        const dot = tempWorldDir.dot(tempCamForward);
        if (dot > 0.2) {
          sortedPanelScores.push({ idx: i, dot });
        }
      }
      sortedPanelScores.sort((a, b) => b.dot - a.dot);

      for (let k = 0; k < DOME_GLOW_PANELS; k += 1) {
        const entry = sortedPanelScores[k];
        if (entry) {
          const pNode = panels[entry.idx];
          panelDirArray[k].set(pNode.baseDir.x, pNode.baseDir.y, pNode.baseDir.z, pNode.glowWeight);
          panelColArray[k].set(pNode.spec.glowColor[0], pNode.spec.glowColor[1], pNode.spec.glowColor[2]);
        } else {
          panelDirArray[k].set(0, 0, -1, 0);
          panelColArray[k].set(0, 0, 0);
        }
      }
    };

    const drawSyncedCurtainOverlay = (timeSec: number) => {
      if (!curtainCtx) return;
      curtainCtx.clearRect(0, 0, width, height);
      if (waveProgress <= 0.002) {
        return;
      }

      const samples = 72;
      const crestPts: { x: number; y: number }[] = [];
      for (let i = 0; i < samples; i += 1) {
        const nx = i / (samples - 1);
        const waveY = computeWaveCrestY(
          nx,
          waveProgress,
          timeSec,
          scrollVel,
          postUniforms.uPointerX.value,
          pointerProx,
        );
        crestPts.push({ x: nx * width, y: (1 - waveY) * height });
      }

      const traceCrest = (closeBottom: boolean) => {
        curtainCtx.beginPath();
        curtainCtx.moveTo(crestPts[0].x, crestPts[0].y);
        for (let i = 0; i < crestPts.length - 1; i += 1) {
          const xc = (crestPts[i].x + crestPts[i + 1].x) * 0.5;
          const yc = (crestPts[i].y + crestPts[i + 1].y) * 0.5;
          curtainCtx.quadraticCurveTo(crestPts[i].x, crestPts[i].y, xc, yc);
        }
        const last = crestPts[crestPts.length - 1];
        curtainCtx.lineTo(last.x, last.y);
        if (closeBottom) {
          curtainCtx.lineTo(width + 8, height + 8);
          curtainCtx.lineTo(-8, height + 8);
          curtainCtx.closePath();
        }
      };

      traceCrest(true);
      curtainCtx.fillStyle = "#111111";
      curtainCtx.fill();

      if (waveProgress < 0.995) {
        const envelope =
          clamp01(waveProgress / 0.08) * (1 - clamp01((waveProgress - 0.9) / 0.1));
        curtainCtx.save();
        curtainCtx.globalCompositeOperation = "lighter";
        curtainCtx.lineCap = "round";
        curtainCtx.lineJoin = "round";

        const auras = [
          { w: 38, color: `rgba(140, 225, 30, ${(0.08 * envelope).toFixed(3)})` },
          { w: 18, color: `rgba(176, 248, 55, ${(0.18 * envelope).toFixed(3)})` },
          { w: 7, color: `rgba(198, 255, 100, ${(0.32 * envelope).toFixed(3)})` },
          { w: 2.2, color: `rgba(232, 255, 180, ${(0.56 * envelope).toFixed(3)})` },
        ];
        for (const aura of auras) {
          traceCrest(false);
          curtainCtx.strokeStyle = aura.color;
          curtainCtx.lineWidth = aura.w;
          curtainCtx.stroke();
        }
        curtainCtx.restore();
      }
    };

    const renderPipeline = (timeSec: number) => {
      syncDomeCameraUniforms();

      renderer.autoClear = false;
      renderer.setRenderTarget(renderTarget);
      renderer.clear();
      renderer.render(domeScene, domeCamera);
      renderer.clearDepth();
      renderer.render(scene, camera);

      renderer.setRenderTarget(null);
      renderer.clear();
      renderer.render(postScene, postCamera);

      drawSyncedCurtainOverlay(timeSec);
    };

    if (reducedMotion) {
      window.dispatchEvent(
        new CustomEvent<ThreatVideoSpec>("knight:selected-threat", { detail: preferredInitialSpec }),
      );
      renderPipeline(0);
    }

    let rafId = 0;
    let videoCursor = 0;
    let heroSuspended = false;
    const startTime = performance.now();
    let lastTime = startTime;

    const animate = (now: number) => {
      if (reducedMotion) {
        return;
      }
      const delta = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const timeSec = (now - startTime) / 1000;

      // Suspend Hero WebGL + sphere video decoders once scrolled past Hero wave to eliminate Page 2 stutter
      if (waveProgress >= 0.995) {
        if (!heroSuspended) {
          heroSuspended = true;
          for (const feed of realVideoFeeds) {
            if (feed.video && !feed.video.paused) {
              feed.video.pause();
            }
          }
          onWaveMetricsRef.current?.({
            waveProgress,
            scrollVel: 0,
            pointerX: postUniforms.uPointerX.value,
            pointerProx: 0,
            timeSec,
            lockOrigin: lockedOrigin,
          });
        }
        rafId = window.requestAnimationFrame(animate);
        return;
      }

      if (heroSuspended) {
        heroSuspended = false;
        for (const feed of realVideoFeeds) {
          if (feed.video && feed.video.paused) {
            void feed.video.play().catch(() => {});
          }
        }
      }

      for (const feed of realVideoFeeds) {
        if (
          feed.videoState === "pending" &&
          feed.video &&
          !feed.video.paused &&
          feed.video.readyState >= 2
        ) {
          if (canUploadSourceToGl(feed.video)) {
            const videoTex = new THREE.VideoTexture(feed.video);
            videoTex.colorSpace = THREE.SRGBColorSpace;
            videoTex.minFilter = THREE.LinearFilter;
            videoTex.magFilter = THREE.LinearFilter;
            videoTex.generateMipmaps = false;

            const oldTex = feed.texture;
            feed.texture = videoTex;
            for (const mat of feed.boundMaterials) {
              mat.uniforms.uMap.value = videoTex;
            }
            oldTex.dispose();
            feed.videoState = "ready-gl";
          } else {
            feed.videoState = "blocked";
          }
        }
      }

      for (let s = 0; s < 3; s += 1) {
        const idx = (videoCursor + s) % videoFeeds.length;
        const feed = videoFeeds[idx];
        if (feed && feed.videoState === "blocked" && feed.canvasAllowed && feed.ctx) {
          drawThreatVideoFrame(feed.ctx, feed.canvasW, feed.canvasH, feed.spec, timeSec, idx, true);
          feed.texture.needsUpdate = true;
        }
      }
      videoCursor = (videoCursor + 3) % videoFeeds.length;

      if (!isDragging) {
        rotY += 0.0055 * delta + velY;
        rotX = Math.max(-0.55, Math.min(0.55, rotX + velX));
        velX *= Math.pow(0.95, delta * 60);
        velY *= Math.pow(0.95, delta * 60);
      }

      tDive = lerp(tDive, diveActive ? 1 : 0, Math.min(1, delta * 3.0));
      const fov = lerp(BASE_FOV, 45, tDive);
      if (Math.abs(camera.fov - fov) > 0.02) {
        camera.fov = fov;
        camera.updateProjectionMatrix();
      }

      const lookX = lerp(camera.rotation.y, parallaxX, Math.min(1, delta * 2.4));
      const lookY = lerp(camera.rotation.x, parallaxY, Math.min(1, delta * 2.4));
      camera.rotation.set(lookY, lookX, 0, "YXZ");
      camera.position.set(0, 0, -tDive * 1.9);

      cloudGroup.rotation.set(rotX + waveProgress * 0.16, rotY, 0, "YXZ");

      // Dynamically pick or release the primary on-screen threat card right as Hero scrolls out
      if (waveProgress > 0.002) {
        if (lockedIdx === -1) {
          chooseAndLockPrimaryPanel();
        }
      } else if (lockedIdx !== -1) {
        panels[lockedIdx].mesh.visible = true;
        lockedIdx = -1;
      }

      const bgFade = 1 - clamp01(waveProgress * 1.2) * 0.45;
      for (let i = 0; i < panels.length; i += 1) {
        const pNode = panels[i];
        const bob = Math.sin(timeSec * pNode.freq + pNode.phase) * pNode.bobAmp;
        pNode.mesh.position.copy(pNode.basePos).addScaledVector(pNode.bobDir, bob);
        pNode.mat.uniforms.uOpacity.value = pNode.baseOpacity * bgFade;
      }

      scrollVel *= Math.pow(0.9, delta * 60);
      pointerProx = lerp(pointerProx, pointerInside ? 1 : 0, Math.min(1, delta * 6));

      domeUniforms.uTime.value = timeSec;
      postUniforms.uTime.value = timeSec;
      postUniforms.uWaveProgress.value = waveProgress;
      postUniforms.uScrollVel.value = scrollVel;
      postUniforms.uPointerX.value = lerp(postUniforms.uPointerX.value, pointerNormX, Math.min(1, delta * 10));
      postUniforms.uPointerProx.value = pointerProx;

      renderPipeline(timeSec);

      onWaveMetricsRef.current?.({
        waveProgress,
        scrollVel,
        pointerX: postUniforms.uPointerX.value,
        pointerProx,
        timeSec,
        lockOrigin: lockedOrigin,
      });

      rafId = window.requestAnimationFrame(animate);
    };

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", syncScroll);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", stopInteraction);
      window.removeEventListener("pointercancel", stopInteraction);
      container.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerdown", resumePendingVideos);
      renderTarget.dispose();
      quadGeo.dispose();
      domeMat.dispose();
      postMat.dispose();
      unitGeo.dispose();
      for (const mat of cardMaterials) {
        mat.dispose();
      }
      for (const feed of videoFeeds) {
        feed.detachVideoLoop?.();
        if (feed.video) {
          feed.video.pause();
          feed.video.removeAttribute("src");
          feed.video.load();
        }
        feed.texture.dispose();
      }
      if (probeTex) {
        gl.deleteTexture(probeTex);
      }
      renderer.dispose();
    };
  }, [bootReady, reducedMotion]);

  return (
    <div ref={containerRef} className="absolute inset-0 h-full w-full cursor-grab">
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
      <canvas
        ref={curtainCanvasRef}
        className="pointer-events-none fixed inset-0 z-[12] h-full w-full"
        aria-hidden="true"
      />
    </div>
  );
}
