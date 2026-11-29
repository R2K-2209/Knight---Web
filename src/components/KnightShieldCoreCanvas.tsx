"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { usePostPaintBoot } from "@/lib/use-post-paint-boot";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { KnightEmblemSvg } from "@/components/KnightLogoMark";
import {
  classifyPointerGesture,
  clampShieldRotation,
  computeShieldPulseEnvelope,
  getArmorSkinById,
  type ArmorSkinId,
  type ShieldArmorSkin,
} from "@/lib/phase4-trust";

const DEFAULT_MODEL_URL = "/models/knight-bust.glb";

interface KnightShieldCoreCanvasProps {
  activeSkinId: ArmorSkinId;
  soundEnabled: boolean;
  modelUrl?: string;
  preloadUrls?: readonly string[];
  onModelClick?: () => void;
  curtainSeamId?: string;
  className?: string;
}

interface LoadedModelEntry {
  readonly root: THREE.Object3D;
  readonly standardMaterials: Array<{
    mat: THREE.MeshPhysicalMaterial;
    hasNativePbrMaps: boolean;
  }>;
}

type AudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

/**
 * Lazily initializes and resumes Web Audio API strictly inside user click/key gesture
 * handlers to synthesize a skin-tuned metallic pulse chord with bounded 0.44s lifetime.
 */
function playShieldPulseAudio(
  audioCtxRef: { current: AudioContext | null },
  baseHz: number,
): void {
  if (typeof window === "undefined") {
    return;
  }

  const AudioCtx = window.AudioContext || (window as AudioWindow).webkitAudioContext;
  if (!AudioCtx) {
    return;
  }

  if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
    audioCtxRef.current = new AudioCtx();
  }

  const ctx = audioCtxRef.current;
  if (ctx.state === "suspended") {
    void ctx.resume().catch(() => {});
  }

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.001, now);
  master.gain.exponentialRampToValueAtTime(0.16, now + 0.018);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
  master.connect(ctx.destination);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.setValueAtTime(4.2, now);
  filter.frequency.setValueAtTime(420, now);
  filter.frequency.exponentialRampToValueAtTime(1680, now + 0.09);
  filter.frequency.exponentialRampToValueAtTime(520, now + 0.42);
  filter.connect(master);

  const subOsc = ctx.createOscillator();
  subOsc.type = "triangle";
  subOsc.frequency.setValueAtTime(baseHz * 0.5, now);
  subOsc.frequency.exponentialRampToValueAtTime(baseHz * 0.26, now + 0.25);
  subOsc.connect(master);
  subOsc.start(now);
  subOsc.stop(now + 0.44);

  for (const ratio of [1, 1.5]) {
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(baseHz * ratio, now);
    osc.connect(filter);
    osc.start(now);
    osc.stop(now + 0.44);
  }
}

function getSkinAlbedoTint(skinId: ArmorSkinId, hasNativePbrMaps: boolean): string {
  if (hasNativePbrMaps) {
    if (skinId === "electric-plasma") return "#eef8ff";
    if (skinId === "stealth-carbon") return "#d6dade";
    return "#ffffff";
  }
  if (skinId === "electric-plasma") return "#d8ecff";
  if (skinId === "stealth-carbon") return "#b8bec4";
  return "#edf0f5";
}

function createDarkGunmetalStudioEnv(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color("#060709");

  const topArchGeo = new THREE.BoxGeometry(10, 0.85, 2.4);
  const topArchMat = new THREE.MeshBasicMaterial({ color: "#ffffff" });
  const topArch = new THREE.Mesh(topArchGeo, topArchMat);
  topArch.position.set(0, 5.2, 1.4);
  envScene.add(topArch);

  const sideStripGeo = new THREE.BoxGeometry(0.95, 8.2, 2.4);
  const leftMat = new THREE.MeshBasicMaterial({ color: "#f1f5f9" });
  const leftStrip = new THREE.Mesh(sideStripGeo, leftMat);
  leftStrip.position.set(-5.2, 0.8, 1.6);
  envScene.add(leftStrip);

  const rightMat = new THREE.MeshBasicMaterial({ color: "#dbeafe" });
  const rightStrip = new THREE.Mesh(sideStripGeo, rightMat);
  rightStrip.position.set(5.2, 0.6, 1.6);
  envScene.add(rightStrip);

  const frontKeyGeo = new THREE.BoxGeometry(4.8, 3.2, 0.4);
  const frontKeyMat = new THREE.MeshBasicMaterial({ color: "#98a2b0" });
  const frontKey = new THREE.Mesh(frontKeyGeo, frontKeyMat);
  frontKey.position.set(1.6, 2.2, 5.8);
  envScene.add(frontKey);

  const envRT = pmremGenerator.fromScene(envScene, 0.045);

  topArchGeo.dispose();
  topArchMat.dispose();
  sideStripGeo.dispose();
  leftMat.dispose();
  rightMat.dispose();
  frontKeyGeo.dispose();
  frontKeyMat.dispose();
  pmremGenerator.dispose();

  return envRT;
}

function disposeObjectSubtree(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) {
      return;
    }
    mesh.geometry?.dispose();
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const mat of materials) {
      if (!mat) continue;
      const phys = mat as THREE.MeshPhysicalMaterial;
      phys.map?.dispose();
      phys.normalMap?.dispose();
      phys.roughnessMap?.dispose();
      phys.metalnessMap?.dispose();
      phys.emissiveMap?.dispose();
      mat.dispose();
    }
  });
}

/**
 * Interactive, boxless, glowless 3D Knight Bust Canvas (`TRST-03`) supporting multi-model
 * click-to-switch caching (`Varkhen <-> Aurencast`), dark studio softbox gunmetal reflections,
 * smooth continuous 360-degree auto-rotation, drag inertia, Web Audio pulse, and seam gating.
 */
export function KnightShieldCoreCanvas({
  activeSkinId,
  soundEnabled,
  modelUrl = DEFAULT_MODEL_URL,
  preloadUrls = [],
  onModelClick,
  curtainSeamId = "knight-curtain-seam",
  className = "",
}: KnightShieldCoreCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fallbackRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const activeSkinRef = useRef<ShieldArmorSkin>(getArmorSkinById(activeSkinId));
  const soundEnabledRef = useRef<boolean>(soundEnabled);
  const activeModelUrlRef = useRef<string>(modelUrl);
  const onModelClickRef = useRef<(() => void) | undefined>(onModelClick);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const applySkinRef = useRef<((skin: ShieldArmorSkin) => void) | null>(null);
  const activateModelRef = useRef<((url: string) => void) | null>(null);
  const triggerPulseRef = useRef<((torqueX?: number, torqueY?: number) => void) | null>(null);

  const bootReady = usePostPaintBoot(180);
  const reducedMotion = useReducedMotion();
  const preloadKey = preloadUrls.join("|");

  useEffect(() => {
    const nextSkin = getArmorSkinById(activeSkinId);
    activeSkinRef.current = nextSkin;
    applySkinRef.current?.(nextSkin);
  }, [activeSkinId]);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    onModelClickRef.current = onModelClick;
  }, [onModelClick]);

  useEffect(() => {
    activeModelUrlRef.current = modelUrl;
    activateModelRef.current?.(modelUrl);
  }, [modelUrl]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        void audioCtxRef.current.close().catch(() => {});
      }
      audioCtxRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!bootReady) {
      return;
    }

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const fallback = fallbackRef.current;
    if (!container || !canvas) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      canvas.style.opacity = "0";
      if (fallback) fallback.style.opacity = "1";
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1.1, 0.1, 40);
    camera.position.set(0, 0.22, 5.45);

    // Controlled dark obsidian studio softbox strips for genuine metallic steel edge gleam
    const envRT = createDarkGunmetalStudioEnv(renderer);
    scene.environment = envRT.texture;

    const hemiLight = new THREE.HemisphereLight("#f1f5f9", "#0f1115", 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight("#ffffff", 2.35);
    keyLight.position.set(3.2, 4.4, 5.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight("#dbeafe", 1.25);
    fillLight.position.set(-4.2, 2.0, 3.8);
    scene.add(fillLight);

    const rimLightLeft = new THREE.DirectionalLight("#ffffff", 2.1);
    rimLightLeft.position.set(-3.4, 2.5, -4.4);
    scene.add(rimLightLeft);

    const rimLightRight = new THREE.DirectionalLight("#e2e8f0", 1.85);
    rimLightRight.position.set(3.4, 2.0, -4.2);
    scene.add(rimLightRight);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const bustPivotGroup = new THREE.Group();
    stageGroup.add(bustPivotGroup);

    const modelCache = new Map<string, LoadedModelEntry>();
    const inflightUrls = new Set<string>();
    let currentEntry: LoadedModelEntry | null = null;
    let disposed = false;
    let contextLost = false;
    let inView = false;
    let rafId = 0;

    let rotX = 0.03;
    let rotY = 0;
    let velX = 0;
    let velY = 0;

    let isDragging = false;
    let activePointerId: number | null = null;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let pointerDownAt = 0;
    let totalDragPx = 0;

    let pulseStartAt: number | null = null;
    let prevFrameAt = performance.now();

    const applySkinToEntry = (entry: LoadedModelEntry, skin: ShieldArmorSkin) => {
      const isCarbon = skin.id === "stealth-carbon";
      const isPlasma = skin.id === "electric-plasma";

      for (const item of entry.standardMaterials) {
        item.mat.color.set(getSkinAlbedoTint(skin.id, item.hasNativePbrMaps));
        item.mat.emissive.set("#000000");
        item.mat.emissiveIntensity = 0;

        if (item.hasNativePbrMaps) {
          // Keep Aurencast's authentic baked 2K Ivory/Silver/Gold PBR material curves intact
          item.mat.metalness = isCarbon ? 0.72 : 1.0;
          item.mat.roughness = isCarbon ? 1.12 : 1.0;
          item.mat.clearcoat = isCarbon ? 0.05 : 0.16;
          item.mat.clearcoatRoughness = 0.28;
          item.mat.envMapIntensity = isCarbon ? 0.95 : 1.35;
        } else {
          // Varkhen dark obsidian gunmetal steel + clearcoat reflection sheen on smooth curves
          item.mat.metalness = isCarbon ? 0.38 : isPlasma ? 0.74 : 0.56;
          item.mat.roughness = isCarbon ? 0.52 : isPlasma ? 0.24 : 0.34;
          item.mat.clearcoat = isCarbon ? 0.18 : isPlasma ? 0.62 : 0.44;
          item.mat.clearcoatRoughness = isCarbon ? 0.38 : 0.2;
          item.mat.envMapIntensity = isCarbon ? 1.1 : 1.65;
        }
      }
    };

    const renderSingleFrame = () => {
      if (disposed || contextLost) return;
      bustPivotGroup.rotation.set(rotX, rotY, 0);
      renderer.render(scene, camera);
    };

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width || container.clientWidth || 1));
      const height = Math.max(1, Math.round(rect.height || container.clientHeight || 1));
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
    };

    const applySkinInPlace = (skin: ShieldArmorSkin) => {
      if (currentEntry) {
        applySkinToEntry(currentEntry, skin);
      }
      if (rafId === 0) {
        renderSingleFrame();
      }
    };

    applySkinRef.current = applySkinInPlace;

    const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy() || 1);
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("/draco/");
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    const mountCachedEntry = (url: string) => {
      const cached = modelCache.get(url);
      if (!cached || disposed) {
        return;
      }

      if (currentEntry && currentEntry !== cached) {
        bustPivotGroup.remove(currentEntry.root);
        // Reset orientation dead-front whenever switching Knights so rotation starts cleanly from front
        rotX = 0.03;
        rotY = 0;
        velX = 0;
        velY = 0;
      }

      currentEntry = cached;
      if (cached.root.parent !== bustPivotGroup) {
        bustPivotGroup.add(cached.root);
      }
      applySkinToEntry(cached, activeSkinRef.current);

      canvas.style.opacity = "1";
      if (fallback) fallback.style.opacity = "0";
      renderSingleFrame();
      syncActiveVisibility();
    };

    const loadAndCacheUrl = (url: string, onReady?: () => void) => {
      if (modelCache.has(url)) {
        if (activeModelUrlRef.current === url) {
          mountCachedEntry(url);
        }
        onReady?.();
        return;
      }
      if (inflightUrls.has(url)) {
        return;
      }
      inflightUrls.add(url);

      gltfLoader.load(
        url,
        (gltf) => {
          inflightUrls.delete(url);
          if (disposed) {
            disposeObjectSubtree(gltf.scene);
            return;
          }

          const root = gltf.scene;
          const box = new THREE.Box3().setFromObject(root);
          const size = box.getSize(new THREE.Vector3());
          const center = box.getCenter(new THREE.Vector3());

          const targetHeight = 2.94;
          const normScale = size.y > 0.001 ? targetHeight / size.y : 1.33;

          root.scale.setScalar(normScale);
          root.position.set(
            -center.x * normScale,
            -box.min.y * normScale - 1.44,
            -center.z * normScale,
          );

          const standardMaterials: Array<{
            mat: THREE.MeshPhysicalMaterial;
            hasNativePbrMaps: boolean;
          }> = [];

          root.traverse((obj) => {
            const mesh = obj as THREE.Mesh;
            if (!mesh.isMesh) {
              return;
            }

            const srcMat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
            const stdSrc = srcMat as THREE.MeshStandardMaterial | undefined;
            const hasNativePbrMaps = Boolean(
              stdSrc?.normalMap || stdSrc?.roughnessMap || stdSrc?.metalnessMap,
            );

            for (const tex of [
              stdSrc?.map,
              stdSrc?.normalMap,
              stdSrc?.roughnessMap,
              stdSrc?.metalnessMap,
            ]) {
              if (tex) {
                tex.anisotropy = maxAnisotropy;
                tex.needsUpdate = true;
              }
            }

            const physicalMat = new THREE.MeshPhysicalMaterial({
              map: stdSrc?.map ?? null,
              normalMap: stdSrc?.normalMap ?? null,
              roughnessMap: stdSrc?.roughnessMap ?? null,
              metalnessMap: stdSrc?.metalnessMap ?? null,
              side: hasNativePbrMaps ? THREE.DoubleSide : THREE.FrontSide,
            });
            mesh.material = physicalMat;
            standardMaterials.push({ mat: physicalMat, hasNativePbrMaps });
          });

          const entry: LoadedModelEntry = { root, standardMaterials };
          modelCache.set(url, entry);

          if (activeModelUrlRef.current === url) {
            mountCachedEntry(url);
          }
          onReady?.();
        },
        undefined,
        () => {
          inflightUrls.delete(url);
          if (!disposed && !currentEntry && fallback) {
            canvas.style.opacity = "0";
            fallback.style.opacity = "1";
          }
        },
      );
    };

    let startedPrimaryLoad = false;
    let startedPreloadExtras = false;
    const preloadList = preloadKey ? preloadKey.split("|").filter(Boolean) : [];

    const ensurePrimaryLoaded = () => {
      if (startedPrimaryLoad || disposed) return;
      startedPrimaryLoad = true;
      loadAndCacheUrl(activeModelUrlRef.current);
    };

    const ensureExtrasPreloaded = () => {
      if (startedPreloadExtras || disposed) return;
      startedPreloadExtras = true;
      for (const extraUrl of preloadList) {
        if (extraUrl !== activeModelUrlRef.current) {
          loadAndCacheUrl(extraUrl);
        }
      }
    };

    activateModelRef.current = (url: string) => {
      startedPrimaryLoad = true;
      loadAndCacheUrl(url);
    };

    const triggerPulse = (torqueX = 0, torqueY = 0) => {
      pulseStartAt = performance.now();
      velX += torqueX;
      velY += torqueY;

      if (reducedMotion) {
        const snap = computeShieldPulseEnvelope(110, 620);
        bustPivotGroup.position.z = snap.recoilZ * 0.4;
        renderSingleFrame();
        window.setTimeout(() => {
          if (disposed || contextLost) return;
          bustPivotGroup.position.z = 0;
          renderSingleFrame();
        }, 160);
      } else if (inView && rafId === 0) {
        startLoop();
      }
    };

    triggerPulseRef.current = (torqueX = 0, torqueY = 0) => {
      triggerPulse(torqueX, torqueY);
      if (soundEnabledRef.current) {
        playShieldPulseAudio(audioCtxRef, activeSkinRef.current.audioBaseHz);
      }
    };

    const tick = (now: number) => {
      if (disposed || contextLost || reducedMotion || !inView) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - prevFrameAt) / 1000));
      prevFrameAt = now;

      if (!isDragging) {
        rotX += velX;
        rotY += velY;
        const damping = Math.pow(0.9, dt * 60);
        velX *= damping;
        velY *= damping;

        // Slow regal continuous 360-degree turntable spin (~45s per revolution) + grounded posture
        rotX += (0.03 - rotX) * Math.min(1, dt * 1.8);
        rotY += dt * 0.14;

        const clamped = clampShieldRotation(rotX, rotY, 0.35);
        rotX = clamped.rx;
        rotY = clamped.ry;
      }

      if (pulseStartAt !== null) {
        const pulse = computeShieldPulseEnvelope(now - pulseStartAt, 620);
        if (pulse.active) {
          bustPivotGroup.position.z = pulse.recoilZ;
        } else {
          pulseStartAt = null;
          bustPivotGroup.position.z = 0;
        }
      }

      bustPivotGroup.rotation.set(rotX, rotY, 0);
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(tick);
    };

    function startLoop() {
      if (disposed || contextLost || reducedMotion || !inView || rafId !== 0) {
        return;
      }
      prevFrameAt = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }

    function stopLoop() {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    const isCurtainSeamVisible = (): boolean => {
      const vh = window.innerHeight || 900;
      const containerRect = container.getBoundingClientRect();
      const containerNearViewport =
        containerRect.width > 0 &&
        containerRect.height > 0 &&
        containerRect.bottom >= -280 &&
        containerRect.top <= vh + 280;

      if (!containerNearViewport) {
        return false;
      }

      const seamEl = document.getElementById(curtainSeamId);
      if (!seamEl) {
        return true;
      }
      const seamRect = seamEl.getBoundingClientRect();
      return seamRect.top <= vh + 280;
    };

    const syncActiveVisibility = () => {
      const vh = window.innerHeight || 900;
      const seamEl = document.getElementById(curtainSeamId);
      const seamTop = seamEl ? seamEl.getBoundingClientRect().top : 0;

      // Keep Hero initial boot at 0 KB: start fetching Model 1 only when approaching bottom sections
      if (!startedPrimaryLoad && (!seamEl || seamTop <= vh * 1.85)) {
        ensurePrimaryLoaded();
      }

      const nextVisible = isCurtainSeamVisible();
      if (nextVisible && !startedPreloadExtras) {
        ensurePrimaryLoaded();
        ensureExtrasPreloaded();
      }

      if (nextVisible === inView) {
        return;
      }
      inView = nextVisible;
      if (inView) {
        if (reducedMotion) {
          renderSingleFrame();
        } else {
          startLoop();
        }
      } else {
        stopLoop();
      }
    };

    syncSize();
    syncActiveVisibility();

    const resizeObserver = new ResizeObserver(() => {
      if (disposed || contextLost) return;
      syncSize();
      renderSingleFrame();
      syncActiveVisibility();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      () => {
        syncActiveVisibility();
      },
      { rootMargin: "280px 0px" },
    );

    const seamTarget = document.getElementById(curtainSeamId);
    if (seamTarget) {
      intersectionObserver.observe(seamTarget);
    }
    intersectionObserver.observe(container);

    const onScroll = () => {
      syncActiveVisibility();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 && event.pointerType === "mouse") {
        return;
      }
      isDragging = true;
      activePointerId = event.pointerId;
      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
      pointerDownAt = performance.now();
      totalDragPx = 0;
      velX = 0;
      velY = 0;

      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {
        // Synthetic events may not carry an active pointer id
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!isDragging || event.pointerId !== activePointerId) {
        return;
      }
      const dx = event.clientX - lastPointerX;
      const dy = event.clientY - lastPointerY;
      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
      totalDragPx += Math.hypot(dx, dy);

      const nextRot = clampShieldRotation(rotX + dy * 0.007, rotY + dx * 0.0085, 0.35);
      rotX = nextRot.rx;
      rotY = nextRot.ry;
      velX = dy * 0.0028;
      velY = dx * 0.0035;

      if (reducedMotion || rafId === 0) {
        renderSingleFrame();
      }
    };

    const finishPointerGesture = (event: PointerEvent, allowClick: boolean) => {
      if (!isDragging || event.pointerId !== activePointerId) {
        return;
      }

      isDragging = false;
      activePointerId = null;

      try {
        if (canvas.hasPointerCapture(event.pointerId)) {
          canvas.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore capture release failures
      }

      if (!allowClick) {
        return;
      }

      const elapsedMs = performance.now() - pointerDownAt;
      if (classifyPointerGesture(totalDragPx, elapsedMs) === "click") {
        // Snap cleanly back to front pose before switching Knights & triggering Z pulse
        rotX = 0.03;
        rotY = 0;
        velX = 0;
        velY = 0;
        renderSingleFrame();
        triggerPulse(0, 0);
        if (soundEnabledRef.current) {
          playShieldPulseAudio(audioCtxRef, activeSkinRef.current.audioBaseHz);
        }
        onModelClickRef.current?.();
      }
    };

    const onPointerUp = (event: PointerEvent) => {
      finishPointerGesture(event, true);
    };

    const onPointerCancel = (event: PointerEvent) => {
      finishPointerGesture(event, false);
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      stopLoop();
      canvas.style.opacity = "0";
      if (fallback) fallback.style.opacity = "1";
    };

    const onContextRestored = () => {
      if (disposed) return;
      contextLost = false;
      syncSize();
      renderSingleFrame();
      if (currentEntry) {
        canvas.style.opacity = "1";
        if (fallback) fallback.style.opacity = "0";
      }
      if (inView && !reducedMotion) {
        startLoop();
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerCancel);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    return () => {
      disposed = true;
      stopLoop();
      applySkinRef.current = null;
      activateModelRef.current = null;
      triggerPulseRef.current = null;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerCancel);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);

      for (const entry of modelCache.values()) {
        disposeObjectSubtree(entry.root);
      }
      modelCache.clear();
      dracoLoader.dispose();
      envRT.dispose();
      renderer.dispose();
      canvas.style.opacity = "0";
      if (fallback) fallback.style.opacity = "1";
    };
  }, [bootReady, reducedMotion, curtainSeamId, preloadKey]);

  const handleCanvasKeyDown = (event: KeyboardEvent<HTMLCanvasElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (triggerPulseRef.current) {
        triggerPulseRef.current(0, 0);
      } else if (soundEnabledRef.current) {
        playShieldPulseAudio(audioCtxRef, activeSkinRef.current.audioBaseHz);
      }
      onModelClickRef.current?.();
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex items-end justify-center cursor-pointer active:cursor-grabbing touch-none select-none ${className}`}
    >
      {/* Fallback emblem hidden automatically once 3D GLB renders */}
      <div
        ref={fallbackRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300"
      >
        <KnightEmblemSvg className="h-28 w-24 text-zinc-400 sm:h-36 sm:w-28" />
      </div>

      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="button"
        aria-label="Interactive 3D Knight Bust. Drag to rotate, click or press Enter to switch Knights."
        onKeyDown={handleCanvasKeyDown}
        style={{ opacity: 0 }}
        className="relative z-10 block h-full w-full transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-electric"
      />
    </div>
  );
}
