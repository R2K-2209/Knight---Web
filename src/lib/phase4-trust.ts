export type LedBit = 0 | 1;

export type BenefitSpecId =
  | "KB-SPEC-01"
  | "KB-SPEC-02"
  | "KB-SPEC-03"
  | "KB-SPEC-04"
  | "KB-SPEC-05"
  | "KB-SPEC-06";

export interface BenefitSpecCard {
  readonly id: BenefitSpecId;
  readonly title: string;
  readonly description: string;
  readonly badge: string;
  readonly metricTag: string;
  readonly ledLabel: string;
  readonly ledMatrix: readonly LedBit[];
}

export interface ParsedStatToken {
  readonly raw: string;
  readonly prefix: string;
  readonly target: number;
  readonly suffix: string;
  readonly decimals: number;
}

export type FaqTabId = "parents" | "technical";

export interface FaqTabDef {
  readonly id: FaqTabId;
  readonly label: string;
  readonly eyebrow: string;
  readonly summary: string;
}

export interface FaqItem {
  readonly id: string;
  readonly tabId: FaqTabId;
  readonly question: string;
  readonly answer: string;
  readonly tag: string;
}

export type ArmorSkinId = "obsidian-chrome" | "electric-plasma" | "stealth-carbon";

export interface ShieldArmorSkin {
  readonly id: ArmorSkinId;
  readonly name: string;
  readonly badge: string;
  readonly baseHex: string;
  readonly helmHex: string;
  readonly visorHex: string;
  readonly accentHex: string;
  readonly rimHex: string;
  readonly swatchHex: string;
  readonly metalness: number;
  readonly roughness: number;
  readonly clearcoat: number;
  readonly clearcoatRoughness: number;
  readonly emissiveIntensity: number;
  readonly audioBaseHz: number;
}

export type PointerGestureKind = "click" | "drag";

export interface ShieldRotation {
  readonly rx: number;
  readonly ry: number;
}

export interface ShieldPulseEnvelope {
  readonly active: boolean;
  readonly progress: number;
  readonly recoilZ: number;
  readonly ringScale: number;
  readonly ringOpacity: number;
  readonly visorBoost: number;
}

export const BENEFIT_SPECS: readonly BenefitSpecCard[] = [
  {
    id: "KB-SPEC-01",
    title: "Kernel-Level Block Engine",
    description:
      "Protection is compiled directly into the Knight browsing engine with zero browser add-ons needed, so policies cannot be removed or toggled off inside Settings.",
    badge: "ENGINE CORE · TAMPER LOCKED",
    metricTag: "0 ADD-ONS",
    ledLabel: "5x5 shield outline LED matrix",
    ledMatrix: [
      1, 1, 1, 1, 1,
      1, 0, 1, 0, 1,
      1, 0, 1, 0, 1,
      0, 1, 0, 1, 0,
      0, 0, 1, 0, 0,
    ],
  },
  {
    id: "KB-SPEC-02",
    title: "Real-Time Vision & Keyword Blur",
    description:
      "Automatic client-side masking blurs unsafe thumbnails, video previews, and explicit text phrases on-device before a single risky frame reaches display.",
    badge: "ON-DEVICE BLUR · ZERO CLOUD DELAY",
    metricTag: "LOCAL MASKING",
    ledLabel: "5x5 eye mask LED matrix",
    ledMatrix: [
      0, 1, 1, 1, 0,
      1, 0, 1, 0, 1,
      1, 1, 0, 1, 1,
      1, 0, 1, 0, 1,
      0, 1, 1, 1, 0,
    ],
  },
  {
    id: "KB-SPEC-03",
    title: "Forced SafeSearch Lock",
    description:
      "Search queries across google.com and major search engines stay strictly locked to SafeSearch ON at the network and engine boundary.",
    badge: "NETWORK BOUNDARY · STRICT SERP",
    metricTag: "SAFESEARCH ON",
    ledLabel: "5x5 lock glyph LED matrix",
    ledMatrix: [
      0, 1, 1, 1, 0,
      0, 1, 0, 1, 0,
      1, 1, 1, 1, 1,
      1, 1, 0, 1, 1,
      1, 1, 1, 1, 1,
    ],
  },
  {
    id: "KB-SPEC-04",
    title: "Anti-Bypass VPN & Proxy Shield",
    description:
      "Detects and terminates encrypted web proxy mirrors, anonymizer tunnels, and disguised URL shorteners before traffic routes around guardian rules.",
    badge: "ANTI-BYPASS · TUNNEL DEFENSE",
    metricTag: "PROXY TERMINATED",
    ledLabel: "5x5 radar shield LED matrix",
    ledMatrix: [
      1, 0, 1, 0, 1,
      0, 1, 1, 1, 0,
      1, 1, 0, 1, 1,
      0, 1, 1, 1, 0,
      1, 0, 1, 0, 1,
    ],
  },
  {
    id: "KB-SPEC-05",
    title: "Multi-Device Parent Sync",
    description:
      "Pair Windows, iOS, and Android profiles to knight-dashboard.vercel.app for PIN-protected security presets, daily schedules, and instant category or domain overrides.",
    badge: "LIVE SYNC · PIN PROTECTED",
    metricTag: "3 PLATFORMS",
    ledLabel: "5x5 dual-node sync LED matrix",
    ledMatrix: [
      1, 1, 0, 0, 0,
      1, 1, 1, 1, 0,
      0, 0, 1, 0, 0,
      0, 1, 1, 1, 1,
      0, 0, 0, 1, 1,
    ],
  },
  {
    id: "KB-SPEC-06",
    title: "Zero-Ad & Zero-Tracker Core",
    description:
      "Strips intrusive ad scripts, deceptive popups, and behavioral telemetry beacons natively inside the browser core for faster, distraction-free study sessions.",
    badge: "CLEAN CORE · ZERO TELEMETRY",
    metricTag: "0 TRACKERS",
    ledLabel: "5x5 slashed tracker beacon LED matrix",
    ledMatrix: [
      1, 0, 1, 1, 0,
      0, 1, 0, 0, 1,
      0, 0, 1, 0, 0,
      1, 0, 0, 1, 0,
      0, 1, 1, 0, 1,
    ],
  },
];

export const FAQ_TABS: readonly FaqTabDef[] = [
  {
    id: "parents",
    label: "PARENTS",
    eyebrow: "FAMILY WORKFLOW",
    summary: "Setup, permission requests, PIN locks, time budgets, and supported family devices.",
  },
  {
    id: "technical",
    label: "TECHNICAL",
    eyebrow: "ARCHITECTURE & PRIVACY",
    summary: "Engine-level filtering, local on-device blurring, anti-bypass hardening, and sync specs.",
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "par-zero-extension",
    tabId: "parents",
    tag: "SETUP",
    question: "Do I need to install or maintain any browser extensions?",
    answer:
      "No. Knight Browser has SafeSearch locking, live image and keyword blurring, ad stripping, and category shields compiled directly into the browser. Children cannot uninstall or disable protection from an extensions menu.",
  },
  {
    id: "par-ask-permission",
    tabId: "parents",
    tag: "PERMISSIONS",
    question: "How does Ask Parent for Permission work when a site is blocked?",
    answer:
      "When a child hits the Website Blocked — Knight screen, they can tap Back to safety or choose Ask parent for permission. The request routes directly to your Parent Dashboard so you can approve once, set an Always Allow rule, or keep the block intact.",
  },
  {
    id: "par-vpn-proxy",
    tabId: "parents",
    tag: "ANTI-BYPASS",
    question: "Can kids bypass Knight using web proxies, VPN mirrors, or short links?",
    answer:
      "Knight includes built-in VPN & Proxy Sites and URL Shorteners shields that stop web-based anonymizer portals, tunnel mirrors, and masked redirect links before they load.",
  },
  {
    id: "par-pin-limits",
    tabId: "parents",
    tag: "CONTROLS",
    question: "Can I lock settings with a Parent PIN and set daily per-app time limits?",
    answer:
      "Yes. Policy controls are gated behind your guardian credentials and Parent PIN, and you can assign per-website daily time chips (such as YouTube +30m, Roblox +45m, or Discord +30m) alongside weekday and weekend schedules.",
  },
  {
    id: "par-platforms",
    tabId: "parents",
    tag: "PLATFORMS",
    question: "Which devices and operating systems support Knight Browser?",
    answer:
      "Knight Browser runs natively across Windows PCs (Windows 10 and 11, 64-bit), iOS (iPhone and iPad on iOS 16.0+), and Android phones and tablets (Android 10+), all unified under a single Parent Dashboard.",
  },
  {
    id: "par-pricing",
    tabId: "parents",
    tag: "ACCESS",
    question: "How much does Knight Browser cost for families?",
    answer:
      "Knight Browser is a Free Download across Windows, iOS, and Android with core SafeSearch enforcement, live content blurring, zero-ad stripping, and Parent Dashboard pairing included.",
  },
  {
    id: "tech-built-in-vs-addon",
    tabId: "technical",
    tag: "CORE ENGINE",
    question: "How is Knight's built-in filtering different from a Chromium extension?",
    answer:
      "Browser add-ons run in user-removable extension sandboxes that can be toggled off, bypassed in guest profiles, or unloaded by scripts. Knight compiles policy enforcement directly into the browser core and request pipeline with zero removable extensions.",
  },
  {
    id: "tech-local-blur-privacy",
    tabId: "technical",
    tag: "PRIVACY",
    question: "Is browsing history uploaded for image and keyword blurring?",
    answer:
      "No. Real-time visual and keyword masking runs locally on-device before unsafe frames render, and Knight ships with zero third-party ad trackers. Your family's browsing history is never sold or shared with ad networks.",
  },
  {
    id: "tech-safesearch-lock",
    tabId: "technical",
    tag: "SEARCH LOCK",
    question: "How does Knight enforce SafeSearch across search engines?",
    answer:
      "Knight locks SafeSearch at the engine and network request boundary by enforcing strict SafeSearch query parameters, headers, and locked search preferences so toggles inside search settings cannot downgrade filtering.",
  },
  {
    id: "tech-anti-bypass",
    tabId: "technical",
    tag: "HARDENING",
    question: "How does Knight defend against proxy mirrors and disguised shorteners?",
    answer:
      "Every navigation request passes through Knight's anti-bypass ruleset covering known VPN web gateways, open proxy relays, and disguised URL shorteners (such as bit.ly and tinyurl.com) before DNS or page paint completes.",
  },
  {
    id: "tech-dashboard-sync",
    tabId: "technical",
    tag: "TELEMETRY SYNC",
    question: "How do paired devices sync with knight-dashboard.vercel.app?",
    answer:
      "Once paired via your guardian account on knight-dashboard.vercel.app, changes to Moderate, Strict, or Walled Garden presets, category toggles, schedules, and Always Allow / Always Block overrides propagate cleanly to connected devices.",
  },
  {
    id: "tech-system-reqs",
    tabId: "technical",
    tag: "SYSTEM SPECS",
    question: "What are the minimum system requirements for Knight Browser?",
    answer:
      "Desktop requires Windows 10 or Windows 11 (64-bit). Mobile builds support iOS 16.0 or newer on iPhone and iPad, and Android 10 or newer on Android phones and tablets.",
  },
];

export const SHIELD_ARMOR_SKINS: readonly ShieldArmorSkin[] = [
  {
    id: "obsidian-chrome",
    name: "Obsidian Chrome",
    badge: "CHROME",
    baseHex: "#181d26",
    helmHex: "#2a3242",
    visorHex: "#b0f837",
    accentHex: "#38f9ff",
    rimHex: "#e2e8f0",
    swatchHex: "#384152",
    metalness: 0.94,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    emissiveIntensity: 1.45,
    audioBaseHz: 220,
  },
  {
    id: "electric-plasma",
    name: "Electric Blue Plasma",
    badge: "PLASMA",
    baseHex: "#0b2239",
    helmHex: "#11375c",
    visorHex: "#38f9ff",
    accentHex: "#b0f837",
    rimHex: "#38f9ff",
    swatchHex: "#38f9ff",
    metalness: 0.82,
    roughness: 0.22,
    clearcoat: 0.92,
    clearcoatRoughness: 0.12,
    emissiveIntensity: 1.85,
    audioBaseHz: 293.66,
  },
  {
    id: "stealth-carbon",
    name: "Stealth Carbon",
    badge: "STEALTH",
    baseHex: "#111317",
    helmHex: "#191c22",
    visorHex: "#b0f837",
    accentHex: "#80c910",
    rimHex: "#b0f837",
    swatchHex: "#181b20",
    metalness: 0.48,
    roughness: 0.62,
    clearcoat: 0.35,
    clearcoatRoughness: 0.42,
    emissiveIntensity: 1.25,
    audioBaseHz: 164.81,
  },
];

function clampProgress(value: number): number {
  if (Number.isNaN(value) || value <= 0) {
    return 0;
  }
  if (value >= 1) {
    return 1;
  }
  return value;
}

export function validateLedMatrix(matrix: readonly number[]): boolean {
  if (!Array.isArray(matrix) || matrix.length !== 25) {
    return false;
  }

  let hasLitCell = false;
  for (let i = 0; i < 25; i += 1) {
    const cell = matrix[i];
    if (cell !== 0 && cell !== 1) {
      return false;
    }
    if (cell === 1) {
      hasLitCell = true;
    }
  }
  return hasLitCell;
}

export function getLedPulseDelayMs(cellIndex: number, cardIndex = 0): number {
  if (!Number.isInteger(cellIndex) || cellIndex < 0 || cellIndex > 24) {
    return 0;
  }
  const safeCardIndex = Number.isFinite(cardIndex)
    ? Math.max(0, Math.trunc(cardIndex)) % 6
    : 0;
  const row = Math.floor(cellIndex / 5);
  const col = cellIndex % 5;
  return (row + col) * 45 + safeCardIndex * 60;
}

export function parseStatDisplayToken(rawValue: string): ParsedStatToken {
  const raw = typeof rawValue === "string" ? rawValue.trim() : "";
  if (!raw) {
    return { raw: "", prefix: "", target: 0, suffix: "", decimals: 0 };
  }

  const match = raw.match(/^([^\d.-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return { raw, prefix: "", target: 0, suffix: "", decimals: 0 };
  }

  const [, prefix, numericPart, suffix] = match;
  const parsed = Number(numericPart);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return { raw, prefix: "", target: 0, suffix: "", decimals: 0 };
  }

  const decimalSplit = numericPart.split(".");
  const decimals = decimalSplit.length > 1 ? decimalSplit[1].length : 0;

  return {
    raw,
    prefix,
    target: parsed,
    suffix,
    decimals,
  };
}

export function formatAnimatedStat(rawValue: string, progress: number): string {
  const token = parseStatDisplayToken(rawValue);
  const p = clampProgress(progress);

  if (token.target === 0) {
    return `${token.prefix}0${token.suffix}`;
  }

  const current = token.target * p;
  const formatted =
    token.decimals > 0
      ? current.toFixed(token.decimals)
      : String(Math.round(current));
  return `${token.prefix}${formatted}${token.suffix}`;
}

export function resolveNextTabIndex(
  currentIndex: number,
  key: string,
  count: number,
): number | null {
  if (!Number.isInteger(count) || count <= 0) {
    return null;
  }

  const safeCurrent = Number.isInteger(currentIndex)
    ? ((currentIndex % count) + count) % count
    : 0;

  if (key === "ArrowRight") {
    return (safeCurrent + 1) % count;
  }
  if (key === "ArrowLeft") {
    return (safeCurrent - 1 + count) % count;
  }
  if (key === "Home") {
    return 0;
  }
  if (key === "End") {
    return count - 1;
  }
  return null;
}

export function getArmorSkinById(skinId: string): ShieldArmorSkin {
  return (
    SHIELD_ARMOR_SKINS.find((skin) => skin.id === skinId) ?? SHIELD_ARMOR_SKINS[0]
  );
}

export function classifyPointerGesture(
  totalDragPx: number,
  elapsedMs: number,
  maxClickDragPx = 6,
  maxClickMs = 420,
): PointerGestureKind {
  if (
    !Number.isFinite(totalDragPx) ||
    !Number.isFinite(elapsedMs) ||
    !Number.isFinite(maxClickDragPx) ||
    !Number.isFinite(maxClickMs) ||
    totalDragPx < 0 ||
    elapsedMs < 0
  ) {
    return "drag";
  }

  return totalDragPx <= maxClickDragPx && elapsedMs <= maxClickMs
    ? "click"
    : "drag";
}

export function clampShieldRotation(
  rx: number,
  ry: number,
  maxPitchRad = 0.65,
): ShieldRotation {
  const limit =
    Number.isFinite(maxPitchRad) && maxPitchRad >= 0 ? maxPitchRad : 0.65;
  const clampedRx = Number.isFinite(rx)
    ? Math.max(-limit, Math.min(limit, rx))
    : 0;
  const safeRy = Number.isFinite(ry) ? ry : 0;

  return {
    rx: clampedRx === 0 ? 0 : clampedRx,
    ry: safeRy === 0 ? 0 : safeRy,
  };
}

export function computeShieldPulseEnvelope(
  elapsedMs: number,
  durationMs = 620,
): ShieldPulseEnvelope {
  if (!Number.isFinite(durationMs) || durationMs <= 0 || !Number.isFinite(elapsedMs) || elapsedMs < 0) {
    return {
      active: false,
      progress: 0,
      recoilZ: 0,
      ringScale: 1,
      ringOpacity: 0,
      visorBoost: 0,
    };
  }

  if (elapsedMs >= durationMs) {
    return {
      active: false,
      progress: 1,
      recoilZ: 0,
      ringScale: 1,
      ringOpacity: 0,
      visorBoost: 0,
    };
  }

  const progress = clampProgress(elapsedMs / durationMs);
  const rawRecoil = -0.26 * Math.sin(progress * Math.PI) * Math.exp(-progress * 2.2);
  const recoilZ = Math.abs(rawRecoil) < 1e-6 ? 0 : Number(rawRecoil.toFixed(4));
  const ringScale = Number((0.65 + 1.7 * (1 - Math.pow(1 - progress, 3))).toFixed(4));
  const ringOpacity = Number(((1 - progress) * (1 - progress) * 0.95).toFixed(4));
  const visorBoost = Number((Math.pow(1 - progress, 2) * 1.35).toFixed(4));

  return {
    active: true,
    progress: Number(progress.toFixed(4)),
    recoilZ,
    ringScale,
    ringOpacity,
    visorBoost,
  };
}

export function shouldEnableCurtainSticky(
  footerHeightPx: number,
  viewportHeightPx: number,
  viewportWidthPx: number,
  reducedMotion: boolean,
): boolean {
  if (reducedMotion) {
    return false;
  }
  if (
    !Number.isFinite(footerHeightPx) ||
    !Number.isFinite(viewportHeightPx) ||
    !Number.isFinite(viewportWidthPx)
  ) {
    return false;
  }
  if (footerHeightPx <= 0 || viewportHeightPx <= 0 || viewportWidthPx < 768) {
    return false;
  }
  return footerHeightPx <= viewportHeightPx * 0.92;
}
