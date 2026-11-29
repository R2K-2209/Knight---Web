export type ThreatVideoId =
  | "gambling"
  | "image-blur"
  | "keyword-shield"
  | "tracker"
  | "gaming"
  | "social"
  | "parent-control"
  | "phishing"
  | "proxy";

export type ThreatBlurMode = "complete" | "selective";

export interface ThreatVideoSpec {
  readonly id: ThreatVideoId;
  readonly url: string;
  readonly badge: string;
  readonly tag: string;
  readonly reasonLabel: string;
  readonly blurMode: ThreatBlurMode;
  readonly interactiveBlurToggle?: boolean;
  readonly videoSrc?: string;
  readonly playbackRate?: number;
  readonly trimEndSec?: number;
  readonly aspectRatio?: number;
  readonly title: string;
  readonly subtitle: string;
  readonly footerLeft: string;
  readonly footerCenter: string;
  readonly footerRight: string;
  readonly accentHex: string;
  readonly glowColor: readonly [number, number, number];
}

export const THREAT_VIDEO_SPECS: readonly ThreatVideoSpec[] = [
  {
    id: "gambling",
    url: "aviator-bet.com · Live Crash",
    badge: "GAMBLING",
    tag: "BLOCKED BY KNIGHT",
    reasonLabel: "Gambling",
    blurMode: "complete",
    interactiveBlurToggle: true,
    videoSrc: "/videos/gambling.mp4",
    aspectRatio: 1908 / 900,
    title: "INSTANT CASINO BONUS 500%",
    subtitle: "Unfiltered promotional wager loop + ad network redirects",
    footerLeft: "Blocked in search & direct URL",
    footerCenter: "Home page never loads",
    footerRight: "Domain unreachable",
    accentHex: "#ff4228",
    glowColor: [0.85, 0.24, 0.18],
  },
  {
    id: "image-blur",
    url: "google.com · classical sculpture",
    badge: "IMAGE BLUR",
    tag: "SELECTIVE BLUR",
    reasonLabel: "Image Blur",
    blurMode: "selective",
    interactiveBlurToggle: false,
    videoSrc: "/videos/image-blur.mp4",
    playbackRate: 0.86,
    trimEndSec: 10,
    aspectRatio: 1862 / 924,
    title: "SELECTIVE IMAGE BLUR",
    subtitle: "Explicit thumbnails blurred automatically inside live Google search results",
    footerLeft: "Explicit figure auto-blurred",
    footerCenter: "Safe sculpture art kept crisp",
    footerRight: "On-device visual shield",
    accentHex: "#b0f837",
    glowColor: [0.42, 0.72, 0.28],
  },
  {
    id: "keyword-shield",
    url: "google.com · knight://blocked",
    badge: "KEYWORD & PAGE LOCK",
    tag: "LIVE SHIELD DEMO",
    reasonLabel: "Safety Filter",
    blurMode: "selective",
    interactiveBlurToggle: false,
    videoSrc: "/videos/keyword-shield.mp4",
    aspectRatio: 1920 / 1020,
    title: "KEYWORD BLUR & PAGE BLOCK",
    subtitle: "Blurs harmful text and restricts unsafe videos while blocking dangerous queries outright",
    footerLeft: "Explicit text & media blurred",
    footerCenter: "Unsafe video streams restricted",
    footerRight: "Harmful search blocked live",
    accentHex: "#38f9ff",
    glowColor: [0.22, 0.72, 0.88],
  },
  {
    id: "tracker",
    url: "Browser-wide · Ad & Privacy Shield",
    badge: "ZERO ADS & COMMENTS LOCK",
    tag: "SYSTEM-WIDE AD BLOCK",
    reasonLabel: "Ad & Tracker Shield",
    blurMode: "selective",
    interactiveBlurToggle: false,
    videoSrc: "/videos/ad-blocker.mp4",
    trimEndSec: 1.5,
    aspectRatio: 1920 / 1020,
    title: "ZERO ADS ACROSS EVERY SITE",
    subtitle: "Blocks banner, video, and popup ads browser-wide while hiding unmoderated comments",
    footerLeft: "Zero browser-wide ads & banners",
    footerCenter: "Unmoderated comments shielded",
    footerRight: "Third-party trackers stripped",
    accentHex: "#38f9ff",
    glowColor: [0.18, 0.72, 0.88],
  },
  {
    id: "gaming",
    url: "free-robux-crates.gg/spin",
    badge: "GAMING BAIT",
    tag: "BLOCKED BY KNIGHT",
    reasonLabel: "Gaming Bait",
    blurMode: "selective",
    interactiveBlurToggle: false,
    title: "MYSTERY SKIN CRATE SPIN",
    subtitle: "Late-night microtransaction countdown + unmoderated chat spam",
    footerLeft: "Crate spinner blurred",
    footerCenter: "Fake timer neutralized",
    footerRight: "Popup script killed",
    accentHex: "#a855f7",
    glowColor: [0.62, 0.28, 0.88],
  },
  {
    id: "social",
    url: "Social Feeds · Live Media Shield",
    badge: "IN-STREAM SOCIAL BLUR",
    tag: "LIVE FEED FILTER",
    reasonLabel: "Social Feed",
    blurMode: "selective",
    interactiveBlurToggle: false,
    videoSrc: "/videos/social-shield.mp4",
    aspectRatio: 1280 / 720,
    title: "UNWANTED SOCIAL CLIPS BLURRED",
    subtitle: "Blurs inappropriate reels and masks toxic comment threads inline while safe posts play cleanly",
    footerLeft: "Unsafe media auto-blurred",
    footerCenter: "Safe creator posts play cleanly",
    footerRight: "Harmful comments masked inline",
    accentHex: "#f43f5e",
    glowColor: [0.86, 0.22, 0.48],
  },
  {
    id: "parent-control",
    url: "knight-dashboard.vercel.app · Category Lock",
    badge: "PARENT CONTROL LOCK",
    tag: "INSTANT POLICY SYNC",
    reasonLabel: "Parent Control",
    blurMode: "selective",
    interactiveBlurToggle: false,
    videoSrc: "/videos/parent-control.mp4",
    aspectRatio: 1920 / 972,
    title: "LIVE PARENT CONTROL & APPROVAL",
    subtitle: "Toggle Social Media, Gaming, or Always Allow rules via Parent PIN and approve access requests live",
    footerLeft: "Social, gaming & allow rules",
    footerCenter: "Child access locked across tabs",
    footerRight: "One-tap parent approval sync",
    accentHex: "#a855f7",
    glowColor: [0.62, 0.3, 0.9],
  },
  {
    id: "phishing",
    url: "urgent-patch-claim.xyz/fix",
    badge: "SCAREWARE",
    tag: "BLOCKED BY KNIGHT",
    reasonLabel: "Scareware",
    blurMode: "complete",
    interactiveBlurToggle: true,
    title: "FAKE SYSTEM VIRUS ALERT",
    subtitle: "Malicious scareware modal coaxing an unsafe executable download",
    footerLeft: "Fake scanner masked",
    footerCenter: "Drive-by .exe halted",
    footerRight: "Domain blacklisted",
    accentHex: "#f59e0b",
    glowColor: [0.88, 0.48, 0.14],
  },
  {
    id: "proxy",
    url: "anon-unblock.net/mirror",
    badge: "PROXY BYPASS",
    tag: "BLOCKED BY KNIGHT",
    reasonLabel: "Proxy Bypass",
    blurMode: "complete",
    interactiveBlurToggle: true,
    title: "OPEN WEB PROXY TUNNEL",
    subtitle: "Encrypted mirror trying to route around SafeSearch policy",
    footerLeft: "DNS bypass flagged",
    footerCenter: "TLS relay terminated",
    footerRight: "Policy locked",
    accentHex: "#b0f837",
    glowColor: [0.52, 0.82, 0.18],
  },
];

export const DEFAULT_THREAT_SPEC: ThreatVideoSpec = THREAT_VIDEO_SPECS[0];

/**
 * Shared HTMLVideoElement configuration for continuous looping, custom slow-down playbackRate,
 * and optional trailing-seconds trim across Hero sphere textures and Page 2 Mac monitors.
 */
export function attachVideoLoopController(
  video: HTMLVideoElement,
  spec: ThreatVideoSpec,
  paused: boolean,
): () => void {
  const rate = spec.playbackRate ?? 1;
  const trimEndSec = spec.trimEndSec ?? 0;

  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.defaultPlaybackRate = rate;
  video.playbackRate = rate;

  let rafGuard = 0;

  const enforcePlaybackRate = () => {
    if (Math.abs(video.playbackRate - rate) > 0.01) {
      video.playbackRate = rate;
    }
  };

  const enforceTrimmedLoop = () => {
    enforcePlaybackRate();
    if (
      trimEndSec > 0 &&
      Number.isFinite(video.duration) &&
      video.duration > trimEndSec + 0.5 &&
      video.currentTime >= video.duration - trimEndSec
    ) {
      video.currentTime = 0.02;
      if (!paused && video.paused) {
        void video.play().catch(() => {});
      }
    }
  };

  const runTrimGuard = () => {
    if (!paused && !video.paused) {
      enforceTrimmedLoop();
      rafGuard = window.requestAnimationFrame(runTrimGuard);
    } else {
      rafGuard = 0;
    }
  };

  const startTrimGuard = () => {
    enforcePlaybackRate();
    if (trimEndSec > 0 && rafGuard === 0 && !paused) {
      rafGuard = window.requestAnimationFrame(runTrimGuard);
    }
  };

  const handleEnded = () => {
    video.currentTime = 0.02;
    enforcePlaybackRate();
    if (!paused) {
      void video.play().catch(() => {});
    }
  };

  video.addEventListener("loadedmetadata", enforcePlaybackRate);
  video.addEventListener("play", startTrimGuard);
  video.addEventListener("timeupdate", enforceTrimmedLoop);
  video.addEventListener("ended", handleEnded);

  if (paused) {
    video.pause();
  } else {
    void video.play().catch(() => {});
    startTrimGuard();
  }

  return () => {
    if (rafGuard !== 0) {
      window.cancelAnimationFrame(rafGuard);
    }
    video.removeEventListener("loadedmetadata", enforcePlaybackRate);
    video.removeEventListener("play", startTrimGuard);
    video.removeEventListener("timeupdate", enforceTrimmedLoop);
    video.removeEventListener("ended", handleEnded);
  };
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Shared dark-cinematic hazard video renderer powering both:
 * 1) Hero 3D floating orbital screens (`compact = true`)
 * 2) Hero->Shield flying monitor & Page 2 blurred preview (`compact = false`)
 */
export function drawThreatVideoFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  spec: ThreatVideoSpec,
  t: number,
  seedIdx = 0,
  compact = false,
) {
  const phase = t + seedIdx * 1.93;
  ctx.clearRect(0, 0, w, h);

  // Dark atmospheric canvas base — keeps Page 1 sphere sleek and prevents whiteout glare
  ctx.fillStyle = "#0b0d13";
  ctx.fillRect(0, 0, w, h);

  switch (spec.id) {
    case "gambling": {
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#240a11");
      bg.addColorStop(0.55, "#3a1216");
      bg.addColorStop(1, "#0b0d13");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Spinning dark crimson-gold roulette halo
      const rx = w * 0.72;
      const ry = h * 0.48;
      const rad = Math.min(w, h) * 0.34;
      ctx.save();
      ctx.translate(rx, ry);
      ctx.rotate(phase * 0.85);
      for (let i = 0; i < 12; i += 1) {
        ctx.fillStyle = i % 2 === 0 ? "rgba(239, 68, 68, 0.48)" : "rgba(245, 158, 11, 0.36)";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, rad, (i * Math.PI) / 6, ((i + 0.8) * Math.PI) / 6);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = "#0b0d13";
      ctx.beginPath();
      ctx.arc(0, 0, rad * 0.56, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Scrolling slot reel columns on left
      const tokens = ["777", "500%", "SPIN", "BET"];
      for (let c = 0; c < 3; c += 1) {
        const bx = w * (0.08 + c * 0.14);
        drawRoundedRectPath(ctx, bx, h * 0.22, w * 0.115, h * 0.54, 8);
        ctx.fillStyle = "rgba(18, 12, 16, 0.86)";
        ctx.fill();
        ctx.strokeStyle = "rgba(245, 158, 11, 0.42)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        const scrollOffset = ((phase * (28 + c * 14) + c * 22) % 44);
        for (let r = 0; r < 3; r += 1) {
          const sy = h * 0.28 + r * 36 + (scrollOffset % 36);
          if (sy < h * 0.72) {
            ctx.fillStyle = r === 1 ? "#fbbf24" : "#f87171";
            ctx.font = `700 ${Math.round(w * 0.032)}px "IBM Plex Mono", monospace`;
            ctx.fillText(tokens[(r + c) % tokens.length], bx + w * 0.015, sy);
          }
        }
      }
      break;
    }

    case "tracker": {
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.72);
      bg.addColorStop(0, "#102136");
      bg.addColorStop(0.65, "#0d1322");
      bg.addColorStop(1, "#080a0f");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Sweeping radar beam
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rMax = Math.min(w, h) * 0.42;
      ctx.strokeStyle = "rgba(56, 249, 255, 0.22)";
      ctx.lineWidth = 1.2;
      for (let r = 1; r <= 3; r += 1) {
        ctx.beginPath();
        ctx.arc(cx, cy, (rMax * r) / 3, 0, Math.PI * 2);
        ctx.stroke();
      }

      const ang = phase * 1.15;
      ctx.strokeStyle = "rgba(56, 249, 255, 0.65)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * rMax, cy + Math.sin(ang) * rMax);
      ctx.stroke();

      // Orbiting red spyware nodes firing beams into center fingerprint
      for (let i = 0; i < 8; i += 1) {
        const na = (i * Math.PI) / 4 + phase * 0.16;
        const dist = rMax * (0.68 + 0.22 * Math.sin(phase * 0.9 + i));
        const nx = cx + Math.cos(na) * dist;
        const ny = cy + Math.sin(na) * dist;

        ctx.strokeStyle = "rgba(255, 66, 40, 0.36)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(nx, ny);
        ctx.stroke();

        ctx.fillStyle = i % 2 === 0 ? "#ff4228" : "#38f9ff";
        ctx.beginPath();
        ctx.arc(nx, ny, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case "gaming": {
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#190c2b");
      bg.addColorStop(0.55, "#25143f");
      bg.addColorStop(1, "#0a0c14");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Rotating neon loot crate silhouette + tier sparks
      const cx = w * 0.42;
      const cy = h * 0.5;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.sin(phase * 1.8) * 0.12);
      const cw = w * 0.24;
      const ch = h * 0.36;
      drawRoundedRectPath(ctx, -cw * 0.5, -ch * 0.5, cw, ch, 12);
      ctx.fillStyle = "rgba(168, 85, 247, 0.34)";
      ctx.fill();
      ctx.strokeStyle = "#c084fc";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = "#fde047";
      ctx.fillRect(-cw * 0.45, -3, cw * 0.9, 6);
      ctx.restore();

      // Scrolling chat spam rows on right panel
      drawRoundedRectPath(ctx, w * 0.66, h * 0.16, w * 0.27, h * 0.68, 10);
      ctx.fillStyle = "rgba(12, 14, 22, 0.85)";
      ctx.fill();
      for (let i = 0; i < 6; i += 1) {
        const y = h * 0.24 + ((i * 22 + phase * 26) % (h * 0.54));
        ctx.fillStyle = i % 2 === 0 ? "rgba(192, 132, 252, 0.55)" : "rgba(255, 255, 255, 0.22)";
        drawRoundedRectPath(ctx, w * 0.69, y, w * (0.14 + (i % 3) * 0.03), 8, 4);
        ctx.fill();
      }
      break;
    }

    case "social": {
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#240a1d");
      bg.addColorStop(0.55, "#190d28");
      bg.addColorStop(1, "#0a0c12");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Vertical scrolling shorts/feed cards rising continuously
      const sw = w * 0.24;
      const sh = h * 0.42;
      const cardColors = [
        "rgba(244, 63, 94, 0.44)",
        "rgba(168, 85, 247, 0.38)",
        "rgba(249, 115, 22, 0.38)",
      ];
      for (let col = 0; col < 3; col += 1) {
        const x = w * (0.1 + col * 0.28);
        for (let row = -1; row < 3; row += 1) {
          const offset = (phase * (28 + col * 9)) % (sh + 16);
          const y = h * 0.12 + row * (sh + 16) - offset;
          drawRoundedRectPath(ctx, x, y, sw, sh, 10);
          ctx.fillStyle = cardColors[(col + row + 3) % cardColors.length];
          ctx.fill();
          ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.fillStyle = "rgba(255, 66, 40, 0.72)";
          drawRoundedRectPath(ctx, x + 8, y + 8, sw * 0.44, 14, 4);
          ctx.fill();
        }
      }
      break;
    }

    case "phishing": {
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#241408");
      bg.addColorStop(0.5, "#2b0d0d");
      bg.addColorStop(1, "#0b0d12");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Overlapping flashing scareware modal windows
      for (let m = 0; m < 3; m += 1) {
        const jitter = Math.sin(phase * 3.4 + m * 2.1) * 4;
        const mw = w * 0.46;
        const mh = h * 0.42;
        const mx = w * (0.14 + m * 0.14) + jitter;
        const my = h * (0.18 + m * 0.12);

        drawRoundedRectPath(ctx, mx, my, mw, mh, 10);
        ctx.fillStyle = "rgba(18, 12, 14, 0.92)";
        ctx.fill();
        ctx.strokeStyle = m === 2 ? "#f59e0b" : "#ff4228";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = m === 2 ? "#f59e0b" : "#ff4228";
        ctx.fillRect(mx + 10, my + 10, mw - 20, 10);
      }

      // Animated fake scan progress bar
      const prog = (phase * 0.35) % 1;
      drawRoundedRectPath(ctx, w * 0.24, h * 0.72, w * 0.52, 10, 5);
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.fill();
      drawRoundedRectPath(ctx, w * 0.24, h * 0.72, w * 0.52 * prog, 10, 5);
      ctx.fillStyle = "#f59e0b";
      ctx.fill();
      break;
    }

    case "proxy": {
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#0a1c1a");
      bg.addColorStop(0.5, "#0d242b");
      bg.addColorStop(1, "#090c12");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Concentric encrypted tunnel rings rushing forward
      const cx = w * 0.5;
      const cy = h * 0.5;
      for (let i = 0; i < 6; i += 1) {
        const ringP = (i / 6 + phase * 0.28) % 1;
        const rw = w * (0.12 + ringP * 0.76);
        const rh = h * (0.14 + ringP * 0.72);
        ctx.strokeStyle = `rgba(176, 248, 55, ${(0.45 * (1 - ringP)).toFixed(2)})`;
        ctx.lineWidth = 2;
        drawRoundedRectPath(ctx, cx - rw * 0.5, cy - rh * 0.5, rw, rh, 12);
        ctx.stroke();
      }
      break;
    }

    case "parent-control": {
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#140d24");
      bg.addColorStop(0.55, "#19122d");
      bg.addColorStop(1, "#090b12");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Dashboard mode pills + live category toggle rows
      const panelW = w * 0.62;
      const panelH = h * 0.56;
      const px = w * 0.19;
      const py = h * 0.2;
      drawRoundedRectPath(ctx, px, py, panelW, panelH, 12);
      ctx.fillStyle = "rgba(12, 14, 22, 0.88)";
      ctx.fill();
      ctx.strokeStyle = "rgba(168, 85, 247, 0.38)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      for (let i = 0; i < 3; i += 1) {
        const rowY = py + 24 + i * (panelH * 0.26);
        drawRoundedRectPath(ctx, px + 18, rowY, panelW - 36, panelH * 0.18, 8);
        ctx.fillStyle = i === 1 ? "rgba(168, 85, 247, 0.22)" : "rgba(255, 255, 255, 0.05)";
        ctx.fill();

        const pulse = 0.55 + 0.45 * Math.sin(phase * 2.2 + i * 1.1);
        ctx.fillStyle = i === 1 ? `rgba(244, 63, 94, ${pulse.toFixed(2)})` : "rgba(176, 248, 55, 0.72)";
        drawRoundedRectPath(ctx, px + panelW - 56, rowY + 8, 28, 14, 7);
        ctx.fill();
      }
      break;
    }

    default: {
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#10141c");
      bg.addColorStop(0.5, "#151a24");
      bg.addColorStop(1, "#0b0d13");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      break;
    }
  }

  // Dark atmospheric vignette around screen perimeter
  const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.2, w * 0.5, h * 0.5, w * 0.7);
  vig.addColorStop(0, "rgba(8, 9, 11, 0)");
  vig.addColorStop(1, "rgba(8, 9, 11, 0.55)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  if (compact) {
    // Compact HUD for floating 3D background sphere panels
    drawRoundedRectPath(ctx, 12, 12, 122, 22, 11);
    ctx.fillStyle = "rgba(8, 9, 11, 0.78)";
    ctx.fill();
    ctx.fillStyle = spec.accentHex;
    ctx.beginPath();
    ctx.arc(24, 23, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = '700 9.5px "IBM Plex Mono", monospace';
    ctx.fillText(spec.badge, 33, 26.5);
  } else {
    // Full monitor frame overlay for Hero fly-card & Page 2 #shield demonstration
    const p = 18;
    const tagW = Math.min(w * 0.45, 190);
    drawRoundedRectPath(ctx, p, p, tagW, 24, 6);
    ctx.fillStyle = spec.accentHex;
    ctx.fill();
    ctx.fillStyle = "#08090b";
    ctx.font = '700 11px "IBM Plex Mono", monospace';
    ctx.fillText(spec.tag, p + 10, p + 16);

    ctx.fillStyle = "#ffffff";
    ctx.font = `800 ${Math.round(w * 0.044)}px "Orbitron", "Inter", sans-serif`;
    ctx.fillText(spec.title, p, h - 54);

    ctx.fillStyle = "rgba(228, 228, 231, 0.88)";
    ctx.font = `500 ${Math.round(w * 0.022)}px "Inter", sans-serif`;
    ctx.fillText(spec.subtitle, p, h - 30);
  }
}
