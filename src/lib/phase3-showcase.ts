export type SecurityModeId = "moderate" | "strict" | "walled-garden";

export type CategoryFilterId =
  | "adult"
  | "gambling"
  | "social"
  | "gaming"
  | "vpn"
  | "shorteners";

export type DashboardTabId = "controls" | "limits" | "activity" | "overrides";

export type ScheduleId = "everyday" | "weekdays" | "weekends" | "custom";

export type OverrideRule = "block" | "allow";

export type ShowcaseTone = "electric" | "safe" | "alert";

export interface ControlBlockPreset {
  readonly id: string;
  readonly domain: string;
  readonly categoryLabel: string;
  readonly reason: string;
  readonly policyRule: string;
  readonly safeRedirectTitle: string;
  readonly safeRedirectUrl: string;
}

export interface EcosystemCardItem {
  readonly id: string;
  readonly name: string;
  readonly domain: string;
  readonly category: string;
  readonly statusLabel: string;
  readonly tone: ShowcaseTone;
  readonly backRule: string;
}

export interface SecurityModeConfig {
  readonly id: SecurityModeId;
  readonly title: string;
  readonly badge: string;
  readonly ageBand: string;
  readonly summary: string;
  readonly safeSearchNote: string;
  readonly blurNote: string;
  readonly antiBypassNote: string;
  readonly sampleAllowed: readonly string[];
  readonly sampleBlocked: readonly string[];
  readonly defaultCategories: Record<CategoryFilterId, boolean>;
}

export interface CategoryFilterMeta {
  readonly id: CategoryFilterId;
  readonly label: string;
  readonly description: string;
  readonly antiBypass?: boolean;
  readonly sampleDomains: readonly string[];
}

export interface TimelineEventItem {
  readonly id: string;
  readonly time: string;
  readonly title: string;
  readonly domain: string;
  readonly category: string;
  readonly status: string;
  readonly tone: ShowcaseTone;
  readonly detail: string;
}

export interface AppTimeBudget {
  readonly siteId: string;
  readonly appName: string;
  readonly chipLabel: string;
  readonly incrementMinutes: number;
  readonly usedMinutes: number;
  readonly budgetMinutes: number;
  readonly category: string;
}

export interface SchedulePresetMeta {
  readonly id: ScheduleId;
  readonly label: string;
  readonly detail: string;
}

export interface DomainOverrideEntry {
  readonly domain: string;
  readonly rule: OverrideRule;
  readonly note: string;
}

export interface BurstParticleVector {
  readonly index: number;
  readonly xPx: number;
  readonly yPx: number;
  readonly delayMs: number;
  readonly sizePx: number;
  readonly tone: "electric" | "safe" | "white";
}

export interface PolicyEvaluationResult {
  readonly domain: string;
  readonly allowed: boolean;
  readonly statusLabel: "ALLOWED" | "BLOCKED BY KNIGHT";
  readonly reason: string;
  readonly matchedRule: string;
}

function clampUnit(value: number): number {
  if (Number.isNaN(value) || value <= 0) {
    return 0;
  }
  if (value >= 1) {
    return 1;
  }
  return value;
}

export const CONTROL_BLOCK_PRESETS: readonly ControlBlockPreset[] = [
  {
    id: "gambling",
    domain: "aviator-bet.com",
    categoryLabel: "GAMBLING & BETTING",
    reason: "Blocked before page paint by Knight Category Shield + Search Lock.",
    policyRule: "Strict Policy · Gambling & Betting Locked",
    safeRedirectTitle: "Khan Academy · Math & Coding",
    safeRedirectUrl: "knight://safe-home/khanacademy",
  },
  {
    id: "vpn",
    domain: "anon-unblock.net",
    categoryLabel: "VPN & PROXY SITES",
    reason: "Encrypted web proxy attempting to bypass SafeSearch & Parent Policy.",
    policyRule: "Anti-Bypass Guard · VPN & Proxy Locked",
    safeRedirectTitle: "Scratch · Creative Studio",
    safeRedirectUrl: "knight://safe-home/scratch",
  },
  {
    id: "social",
    domain: "viral-shorts.social",
    categoryLabel: "SOCIAL MEDIA",
    reason: "Short-form video feed outside scheduled evening hours.",
    policyRule: "Schedule Guard · Social Media Paused",
    safeRedirectTitle: "NASA Climate Kids",
    safeRedirectUrl: "knight://safe-home/nasa-kids",
  },
  {
    id: "gaming",
    domain: "claim-free-skins.gg",
    categoryLabel: "GAMING PLATFORMS",
    reason: "Unverified crate spinner & chat scam domain intercepted.",
    policyRule: "Strict Policy · Gaming Bait Shielded",
    safeRedirectTitle: "Wikipedia Safe Reference",
    safeRedirectUrl: "knight://safe-home/wikipedia",
  },
];

export const ECOSYSTEM_ROWS: readonly (readonly EcosystemCardItem[])[] = [
  [
    {
      id: "eco-google",
      name: "Google Search",
      domain: "google.com",
      category: "Safe Search",
      statusLabel: "SafeSearch ON",
      tone: "safe",
      backRule: "Explicit thumbnails & unsafe text auto-blurred inside live SERPs.",
    },
    {
      id: "eco-khan",
      name: "Khan Academy",
      domain: "khanacademy.org",
      category: "Learning",
      statusLabel: "Always Allowed",
      tone: "electric",
      backRule: "Core allowlist education domain · 0 trackers · unlimited study time.",
    },
    {
      id: "eco-wikipedia",
      name: "Wikipedia",
      domain: "wikipedia.org",
      category: "Reference",
      statusLabel: "Clean Read",
      tone: "safe",
      backRule: "Sensitive media plates blurred automatically while study text stays crisp.",
    },
    {
      id: "eco-nasa",
      name: "NASA Kids",
      domain: "nasa.gov/kidsclub",
      category: "STEM",
      statusLabel: "Verified Safe",
      tone: "electric",
      backRule: "Curated STEM portal accessible even under Strict & Walled Garden.",
    },
    {
      id: "eco-scratch",
      name: "Scratch",
      domain: "scratch.mit.edu",
      category: "Coding",
      statusLabel: "Approved",
      tone: "safe",
      backRule: "Creative coding sandbox permitted with toxic comment threads masked.",
    },
    {
      id: "eco-duolingo",
      name: "Duolingo",
      domain: "duolingo.com",
      category: "Languages",
      statusLabel: "Zero Ads",
      tone: "electric",
      backRule: "Ad banners & third-party telemetry stripped natively without extensions.",
    },
  ],
  [
    {
      id: "eco-youtube",
      name: "YouTube",
      domain: "youtube.com",
      category: "Video",
      statusLabel: "30m Budget",
      tone: "electric",
      backRule: "Restricted mode enforced + unmoderated comments hidden + +30m cap.",
    },
    {
      id: "eco-netflix",
      name: "Netflix Kids",
      domain: "netflix.com",
      category: "Streaming",
      statusLabel: "45m Budget",
      tone: "safe",
      backRule: "Weekend & evening streaming governed by Parent Dashboard time chips.",
    },
    {
      id: "eco-roblox",
      name: "Roblox",
      domain: "roblox.com",
      category: "Gaming",
      statusLabel: "45m Budget",
      tone: "electric",
      backRule: "Controlled via Gaming Platforms toggle + instant +45m daily time chip.",
    },
    {
      id: "eco-discord",
      name: "Discord Web",
      domain: "discord.com",
      category: "Chat",
      statusLabel: "30m Budget",
      tone: "alert",
      backRule: "Blocked in Strict mode or throttled via +30m Parent Dashboard override.",
    },
    {
      id: "eco-whatsapp",
      name: "WhatsApp Web",
      domain: "web.whatsapp.com",
      category: "Messaging",
      statusLabel: "20m Budget",
      tone: "safe",
      backRule: "Family messaging allowance managed in 20-minute Parent Dashboard blocks.",
    },
    {
      id: "eco-spotify",
      name: "Spotify Web",
      domain: "open.spotify.com",
      category: "Audio",
      statusLabel: "Explicit Off",
      tone: "electric",
      backRule: "Tracks play ad-free with explicit lyrics & web popups stripped.",
    },
  ],
  [
    {
      id: "eco-codeorg",
      name: "Code.org",
      domain: "code.org",
      category: "STEM",
      statusLabel: "Approved",
      tone: "safe",
      backRule: "Zero external ad beacons; whitelisted inside Walled Garden preset.",
    },
    {
      id: "eco-natgeo",
      name: "NatGeo Kids",
      domain: "kids.nationalgeographic.com",
      category: "Discovery",
      statusLabel: "Zero Trackers",
      tone: "safe",
      backRule: "Cross-site tracking scripts neutralized at the Knight browser core.",
    },
    {
      id: "eco-instagram",
      name: "Instagram",
      domain: "instagram.com",
      category: "Social Media",
      statusLabel: "15m / Shielded",
      tone: "alert",
      backRule: "In-stream explicit reels blurred live; blocked outright under Strict mode.",
    },
    {
      id: "eco-tiktok",
      name: "TikTok",
      domain: "tiktok.com",
      category: "Social Media",
      statusLabel: "15m / Locked",
      tone: "alert",
      backRule: "Auto-blocked under Strict & Walled Garden; requires explicit Allow override.",
    },
    {
      id: "eco-coursera",
      name: "PBS Learning",
      domain: "pbslearningmedia.org",
      category: "Education",
      statusLabel: "Verified Safe",
      tone: "electric",
      backRule: "Safe classroom clips streamed with autoplay traps disabled.",
    },
    {
      id: "eco-bing",
      name: "Bing Safe",
      domain: "bing.com",
      category: "Safe Search",
      statusLabel: "Strict Lock",
      tone: "safe",
      backRule: "SafeSearch cookie & header enforced at engine level (cannot toggle off).",
    },
  ],
  [
    {
      id: "eco-1xbet",
      name: "Gambling Shield",
      domain: "aviator-bet.com",
      category: "Blocked",
      statusLabel: "Intercepted",
      tone: "alert",
      backRule: "Triggers Website Blocked — Knight screen before DNS handshake completes.",
    },
    {
      id: "eco-vpn",
      name: "Proxy Mirrors",
      domain: "anon-unblock.net",
      category: "Anti-Bypass",
      statusLabel: "Terminated",
      tone: "alert",
      backRule: "VPN & Proxy Sites filter prevents kids from routing around policy.",
    },
    {
      id: "eco-shortener",
      name: "Link Shorteners",
      domain: "bit.ly",
      category: "Anti-Bypass",
      statusLabel: "Inspected",
      tone: "electric",
      backRule: "URL Shorteners inspected to stop disguised redirects to blocked domains.",
    },
    {
      id: "eco-wolfram",
      name: "Wolfram Alpha",
      domain: "wolframalpha.com",
      category: "Math",
      statusLabel: "Approved",
      tone: "safe",
      backRule: "Whitelisted STEM reference tool available during homework schedules.",
    },
    {
      id: "eco-github",
      name: "GitHub Docs",
      domain: "docs.github.com",
      category: "Coding",
      statusLabel: "Clean Read",
      tone: "safe",
      backRule: "Developer docs permitted with zero behavioral telemetry.",
    },
    {
      id: "eco-mit",
      name: "MIT OpenCourse",
      domain: "ocw.mit.edu",
      category: "Learning",
      statusLabel: "Walled Ready",
      tone: "electric",
      backRule: "Part of Knight curated learning index for older teens.",
    },
  ],
];

export const CATEGORY_FILTERS: readonly CategoryFilterMeta[] = [
  {
    id: "adult",
    label: "Adult Content",
    description: "Blocks explicit sites and forces on-device image/text blurring.",
    sampleDomains: ["adult-portal.example", "explicit-gallery.net"],
  },
  {
    id: "gambling",
    label: "Gambling & Betting",
    description: "Halts sportsbooks, online casinos, and wagering promos.",
    sampleDomains: ["aviator-bet.com", "indian.1xbet.com", "spin777.bet"],
  },
  {
    id: "social",
    label: "Social Media",
    description: "Controls addictive short-video feeds and unmoderated threads.",
    sampleDomains: ["tiktok.com", "instagram.com", "viral-shorts.social"],
  },
  {
    id: "gaming",
    label: "Gaming Platforms",
    description: "Regulates multiplayer portals, skin crates, and web game hubs.",
    sampleDomains: ["roblox.com", "claim-free-skins.gg", "poki.com"],
  },
  {
    id: "vpn",
    label: "VPN & Proxy Sites",
    description: "Anti-bypass shield blocking anonymizers and DNS tunnels.",
    antiBypass: true,
    sampleDomains: ["anon-unblock.net", "nordvpn-proxy.net", "hide-my-ip.org"],
  },
  {
    id: "shorteners",
    label: "URL Shorteners",
    description: "Stops masked redirects from bypassing domain inspection.",
    antiBypass: true,
    sampleDomains: ["bit.ly", "tinyurl.com", "t.co"],
  },
];

export const SECURITY_MODES: readonly SecurityModeConfig[] = [
  {
    id: "moderate",
    title: "MODERATE",
    badge: "BALANCED FAMILY FILTER",
    ageBand: "Ages 12–16",
    summary: "Blocks harmful adult, gambling, and proxy bypass domains while allowing moderated social & gaming with time budgets.",
    safeSearchNote: "SafeSearch ON · Explicit media auto-blurred",
    blurNote: "Selective DOM blur on risky search results",
    antiBypassNote: "VPN & Proxy bypass portals locked",
    sampleAllowed: ["khanacademy.org", "youtube.com (30m)", "roblox.com (45m)"],
    sampleBlocked: ["aviator-bet.com", "anon-unblock.net"],
    defaultCategories: {
      adult: true,
      gambling: true,
      social: false,
      gaming: false,
      vpn: true,
      shorteners: false,
    },
  },
  {
    id: "strict",
    title: "STRICT",
    badge: "RECOMMENDED SHIELD",
    ageBand: "Ages 8–13",
    summary: "Locks all 6 high-risk categories including Social Media, Gaming Platforms, VPNs, and URL Shorteners with full live blur.",
    safeSearchNote: "SafeSearch LOCKED ON across every engine",
    blurNote: "Aggressive image & keyword blur across pages",
    antiBypassNote: "VPNs, Proxies & URL Shorteners blocked",
    sampleAllowed: ["khanacademy.org", "nasa.gov/kidsclub", "scratch.mit.edu"],
    sampleBlocked: ["tiktok.com", "bit.ly", "aviator-bet.com", "anon-unblock.net"],
    defaultCategories: {
      adult: true,
      gambling: true,
      social: true,
      gaming: true,
      vpn: true,
      shorteners: true,
    },
  },
  {
    id: "walled-garden",
    title: "WALLED GARDEN",
    badge: "ALLOWLIST ONLY",
    ageBand: "Ages 5–9",
    summary: "Blocks the open web completely except parent-approved learning sites and explicit Always Allow overrides.",
    safeSearchNote: "Open search gated to curated domains",
    blurNote: "Zero external media outside approved list",
    antiBypassNote: "Zero external redirects or bypass paths",
    sampleAllowed: ["khanacademy.org", "scratch.mit.edu", "pbslearningmedia.org"],
    sampleBlocked: ["youtube.com", "roblox.com", "reddit.com", "bit.ly"],
    defaultCategories: {
      adult: true,
      gambling: true,
      social: true,
      gaming: true,
      vpn: true,
      shorteners: true,
    },
  },
];

export const WALLED_GARDEN_ALLOWLIST: readonly string[] = [
  "khanacademy.org",
  "scratch.mit.edu",
  "nasa.gov",
  "pbslearningmedia.org",
  "code.org",
  "kids.nationalgeographic.com",
  "duolingo.com",
];

export const TIMELINE_EVENTS: readonly TimelineEventItem[] = [
  {
    id: "tl-safesearch",
    time: "09:12 AM",
    title: "SafeSearch Blurred Search Image",
    domain: "google.com · classical sculpture",
    category: "Image Blur Shield",
    status: "AUTO-BLURRED",
    tone: "electric",
    detail: "Explicit thumbnail blurred inline inside search results while safe sculpture art remained sharp.",
  },
  {
    id: "tl-gambling",
    time: "10:04 AM",
    title: "Gambling Domain Intercepted",
    domain: "aviator-bet.com",
    category: "Gambling & Betting",
    status: "BLOCKED",
    tone: "alert",
    detail: "Direct URL and search redirect halted before render -> Website Blocked — Knight displayed.",
  },
  {
    id: "tl-study",
    time: "11:28 AM",
    title: "Educational Session Clean",
    domain: "khanacademy.org",
    category: "Curated Learning",
    status: "ALLOWED · 0 ADS",
    tone: "safe",
    detail: "Zero third-party trackers or ad banners loaded across a 42-minute study session.",
  },
  {
    id: "tl-vpn",
    time: "01:45 PM",
    title: "Proxy Tunnel Terminated",
    domain: "anon-unblock.net",
    category: "VPN & Proxy Sites",
    status: "ANTI-BYPASS LOCK",
    tone: "alert",
    detail: "Anti-bypass engine detected encrypted proxy relay and kept SafeSearch policy locked.",
  },
  {
    id: "tl-youtube",
    time: "03:15 PM",
    title: "YouTube Time Budget Reached",
    domain: "youtube.com",
    category: "Per-Website Limit",
    status: "+30M EXHAUSTED",
    tone: "electric",
    detail: "Daily 30m limit reached; child tapped Ask Parent for 15m bonus directly from block screen.",
  },
  {
    id: "tl-sync",
    time: "04:02 PM",
    title: "Parent Dashboard Override Synced",
    domain: "knight-dashboard.vercel.app",
    category: "Live Parent Sync",
    status: "SYNCED LIVE",
    tone: "safe",
    detail: "Parent approved Strict mode + Weekdays schedule; active tabs updated in under 1 second.",
  },
];

export const TIME_LIMIT_CHIPS: readonly AppTimeBudget[] = [
  {
    siteId: "youtube",
    appName: "YouTube",
    chipLabel: "YouTube +30m",
    incrementMinutes: 30,
    usedMinutes: 22,
    budgetMinutes: 30,
    category: "Video",
  },
  {
    siteId: "whatsapp",
    appName: "WhatsApp",
    chipLabel: "WhatsApp +20m",
    incrementMinutes: 20,
    usedMinutes: 10,
    budgetMinutes: 20,
    category: "Messaging",
  },
  {
    siteId: "instagram",
    appName: "Instagram",
    chipLabel: "Instagram +15m",
    incrementMinutes: 15,
    usedMinutes: 15,
    budgetMinutes: 15,
    category: "Social",
  },
  {
    siteId: "roblox",
    appName: "Roblox",
    chipLabel: "Roblox +45m",
    incrementMinutes: 45,
    usedMinutes: 30,
    budgetMinutes: 45,
    category: "Gaming",
  },
  {
    siteId: "tiktok",
    appName: "TikTok",
    chipLabel: "TikTok +15m",
    incrementMinutes: 15,
    usedMinutes: 0,
    budgetMinutes: 15,
    category: "Social",
  },
  {
    siteId: "netflix",
    appName: "Netflix",
    chipLabel: "Netflix +45m",
    incrementMinutes: 45,
    usedMinutes: 18,
    budgetMinutes: 45,
    category: "Streaming",
  },
  {
    siteId: "discord",
    appName: "Discord",
    chipLabel: "Discord +30m",
    incrementMinutes: 30,
    usedMinutes: 12,
    budgetMinutes: 30,
    category: "Chat",
  },
];

export const SCHEDULE_PRESETS: readonly SchedulePresetMeta[] = [
  {
    id: "everyday",
    label: "Every Day",
    detail: "Consistent daily protection & time limits Mon–Sun",
  },
  {
    id: "weekdays",
    label: "Weekdays",
    detail: "School-night focus rules applied Mon–Fri",
  },
  {
    id: "weekends",
    label: "Weekends",
    detail: "Relaxed streaming & gaming chips Sat–Sun",
  },
  {
    id: "custom",
    label: "Custom Days",
    detail: "Pick specific active days for strict policy rules",
  },
];

export const DEFAULT_DOMAIN_OVERRIDES: readonly DomainOverrideEntry[] = [
  { domain: "aviator-bet.com", rule: "block", note: "Always Block · Gambling" },
  { domain: "anon-unblock.net", rule: "block", note: "Always Block · Proxy" },
  { domain: "khanacademy.org", rule: "allow", note: "Always Allow · Study" },
  { domain: "scratch.mit.edu", rule: "allow", note: "Always Allow · Coding" },
];

export function computeParticleBurstVectors(
  count: number,
  radiusPx = 68,
): BurstParticleVector[] {
  if (count <= 0 || radiusPx <= 0 || !Number.isFinite(count) || !Number.isFinite(radiusPx)) {
    return [];
  }

  const tones: readonly ("electric" | "safe" | "white")[] = ["electric", "safe", "white"];
  const vectors: BurstParticleVector[] = [];

  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2 + (i % 2 === 0 ? 0.14 : -0.11);
    const radiusScale = 0.62 + ((i * 37) % 10) * 0.045;
    const dist = radiusPx * radiusScale;
    const xPx = Number((Math.cos(angle) * dist).toFixed(2));
    const yPx = Number((Math.sin(angle) * dist).toFixed(2));

    vectors.push({
      index: i,
      xPx,
      yPx,
      delayMs: (i % 5) * 18,
      sizePx: 4 + (i % 3) * 2,
      tone: tones[i % tones.length],
    });
  }

  return vectors;
}

export function computeEcosystemRowOffset(
  rowIndex: number,
  progress: number,
  maxShiftPx = 56,
): number {
  const p = clampUnit(progress);
  const safeShift = Number.isFinite(maxShiftPx) ? Math.abs(maxShiftPx) : 56;
  const direction = rowIndex % 2 === 0 ? -1 : 1;
  const offset = direction * p * safeShift;
  return offset === 0 ? 0 : Number(offset.toFixed(2));
}

export function getModeCategoryPreset(
  mode: SecurityModeId,
): Record<CategoryFilterId, boolean> {
  const found = SECURITY_MODES.find((item) => item.id === mode) ?? SECURITY_MODES[1];
  return { ...found.defaultCategories };
}

export function normalizeDomainInput(raw: string): string {
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) {
    return "";
  }
  const withoutProtocol = trimmed.replace(/^https?:\/\//, "").replace(/^www\./, "");
  const hostOnly = withoutProtocol.split(/[/?#:\s]/)[0] ?? "";
  return hostOnly.replace(/[^a-z0-9.-]/g, "").slice(0, 80);
}

function matchesDomainOrSubdomain(host: string, target: string): boolean {
  return host === target || host.endsWith(`.${target}`);
}

export function evaluateDomainPolicy(
  rawDomain: string,
  mode: SecurityModeId,
  categories: Record<CategoryFilterId, boolean>,
  overrides: readonly DomainOverrideEntry[] = [],
): PolicyEvaluationResult {
  const domain = normalizeDomainInput(rawDomain);
  if (!domain) {
    return {
      domain: "",
      allowed: false,
      statusLabel: "BLOCKED BY KNIGHT",
      reason: "Enter a domain like aviator-bet.com or khanacademy.org to inspect active policy.",
      matchedRule: "Validation",
    };
  }

  const blockOverride = overrides.find(
    (entry) => entry.rule === "block" && matchesDomainOrSubdomain(domain, entry.domain),
  );
  if (blockOverride) {
    return {
      domain,
      allowed: false,
      statusLabel: "BLOCKED BY KNIGHT",
      reason: `Custom Parent Override enforced (${blockOverride.note}).`,
      matchedRule: "Always Block Override",
    };
  }

  const allowOverride = overrides.find(
    (entry) => entry.rule === "allow" && matchesDomainOrSubdomain(domain, entry.domain),
  );
  if (allowOverride) {
    return {
      domain,
      allowed: true,
      statusLabel: "ALLOWED",
      reason: `Permitted explicitly via Parent Always Allow (${allowOverride.note}).`,
      matchedRule: "Always Allow Override",
    };
  }

  for (const category of CATEGORY_FILTERS) {
    if (!categories[category.id]) {
      continue;
    }
    const matched = category.sampleDomains.some((sample) =>
      matchesDomainOrSubdomain(domain, sample),
    );
    if (matched) {
      return {
        domain,
        allowed: false,
        statusLabel: "BLOCKED BY KNIGHT",
        reason: `${category.label} toggle is active under ${mode.toUpperCase()} policy.`,
        matchedRule: category.label,
      };
    }
  }

  if (mode === "walled-garden") {
    const inAllowlist = WALLED_GARDEN_ALLOWLIST.some((safeSite) =>
      matchesDomainOrSubdomain(domain, safeSite),
    );
    if (!inAllowlist) {
      return {
        domain,
        allowed: false,
        statusLabel: "BLOCKED BY KNIGHT",
        reason: "Walled Garden blocks open domains outside Parent-Approved allowlist.",
        matchedRule: "Walled Garden Allowlist",
      };
    }
  }

  return {
    domain,
    allowed: true,
    statusLabel: "ALLOWED",
    reason: `Permitted under ${mode.toUpperCase()} policy with SafeSearch ON and 0 trackers.`,
    matchedRule: "Clean Safe Session",
  };
}

export function computeTimelineTrackX(
  progress: number,
  trackWidth: number,
  viewportWidth: number,
): number {
  const p = clampUnit(progress);
  if (
    !Number.isFinite(trackWidth) ||
    !Number.isFinite(viewportWidth) ||
    trackWidth <= viewportWidth
  ) {
    return 0;
  }
  const maxTravel = trackWidth - viewportWidth;
  const x = -(p * maxTravel);
  return x === 0 ? 0 : Number(x.toFixed(2));
}

export function applyTimeLimitChip(
  budgets: readonly AppTimeBudget[],
  siteId: string,
  addMinutes: number,
  maxCapMinutes = 180,
): AppTimeBudget[] {
  const safeCap = Math.max(15, maxCapMinutes);
  return budgets.map((item) => {
    if (item.siteId !== siteId) {
      return item;
    }
    const nextTotal = Math.min(safeCap, Math.max(0, item.budgetMinutes + addMinutes));
    return {
      ...item,
      budgetMinutes: nextTotal,
    };
  });
}


export type CommandCenterViewId = "controls" | "requests" | "limits" | "activity";

export type ParentRequestDuration = "15m" | "1h" | "always";

export type SecurityAlertSeverity = "CRITICAL" | "HIGH" | "MEDIUM";

export interface ChildDeviceProfile {
  readonly id: string;
  readonly name: string;
  readonly ageLabel: string;
  readonly deviceLabel: string;
  readonly platform: "Windows 11" | "iPhone 15" | "Android Tablet";
  readonly pairingCode: string;
  readonly defaultMode: SecurityModeId;
  readonly activeStatus: string;
  readonly screenTimeLabel: string;
  readonly blockedToday: number;
  readonly requestsPending: number;
}

export interface ParentRequestEntry {
  readonly id: string;
  readonly url: string;
  readonly domain: string;
  readonly category: string;
  readonly reason: string;
  readonly requestedAgo: string;
  readonly childId: string;
}

export interface LiveAccessGrant {
  readonly id: string;
  readonly domain: string;
  readonly category: string;
  readonly duration: ParentRequestDuration;
  readonly durationLabel: string;
  readonly remainingLabel: string;
}

export interface SecurityAlertItem {
  readonly id: string;
  readonly severity: SecurityAlertSeverity;
  readonly title: string;
  readonly detail: string;
  readonly domain: string;
  readonly timeAgo: string;
}

export const CHILD_DEVICE_PROFILES: readonly ChildDeviceProfile[] = [
  {
    id: "aarav-win11",
    name: "Aarav",
    ageLabel: "Age 11",
    deviceLabel: "Aarav's Laptop",
    platform: "Windows 11",
    pairingCode: "KNT-482-910",
    defaultMode: "strict",
    activeStatus: "Online · Studying",
    screenTimeLabel: "1h 42m today",
    blockedToday: 14,
    requestsPending: 3,
  },
  {
    id: "maya-ios",
    name: "Maya",
    ageLabel: "Age 14",
    deviceLabel: "Maya's iPhone 15",
    platform: "iPhone 15",
    pairingCode: "KNT-739-204",
    defaultMode: "moderate",
    activeStatus: "Active · SafeSearch ON",
    screenTimeLabel: "54m today",
    blockedToday: 4,
    requestsPending: 2,
  },
];

export const PENDING_ACCESS_REQUESTS: readonly ParentRequestEntry[] = [
  {
    id: "req-desmos",
    url: "https://www.desmos.com/calculator",
    domain: "desmos.com",
    category: "Walled Garden Exception",
    reason: "Need graphing calculator for Algebra II assignment.",
    requestedAgo: "2m ago",
    childId: "aarav-win11",
  },
  {
    id: "req-crashcourse",
    url: "https://youtube.com/@crashcourse",
    domain: "youtube.com",
    category: "Video · Educational",
    reason: "Daily 30m cap hit — AP World History review playlist.",
    requestedAgo: "6m ago",
    childId: "aarav-win11",
  },
  {
    id: "req-robotics-discord",
    url: "https://discord.com/channels/frc-4012",
    domain: "discord.com",
    category: "Social & Chat",
    reason: "Robotics Team 4012 mentor build sync channel.",
    requestedAgo: "11m ago",
    childId: "maya-ios",
  },
];

export const DEFAULT_LIVE_GRANTS: readonly LiveAccessGrant[] = [
  {
    id: "grant-scratch",
    domain: "scratch.mit.edu",
    category: "Creative Coding",
    duration: "always",
    durationLabel: "Always",
    remainingLabel: "Always Allowed",
  },
];

export const DASHBOARD_SECURITY_ALERTS: readonly SecurityAlertItem[] = [
  {
    id: "alert-proxy",
    severity: "CRITICAL",
    title: "Anti-Bypass Proxy Tunnel Halted",
    detail: "Intercepted encrypted anonymizer lookup and kept SafeSearch locked.",
    domain: "anon-unblock.net",
    timeAgo: "4m ago",
  },
  {
    id: "alert-pii",
    severity: "HIGH",
    title: "Outbound PII Submission Blocked",
    detail: "Redacted phone number + OTP pattern before form POST left browser.",
    domain: "free-prize-quiz.site",
    timeAgo: "19m ago",
  },
  {
    id: "alert-gambling",
    severity: "MEDIUM",
    title: "Search Gambling Banner Masked",
    detail: "Gambling redirect stripped cleanly from inline query card.",
    domain: "aviator-bet.com",
    timeAgo: "38m ago",
  },
];

export const DEMO_PARENT_PIN = "1234";

export const REQUEST_DURATION_LABELS: Record<ParentRequestDuration, string> = {
  "15m": "15m",
  "1h": "1 Hour",
  always: "Always",
};

export function formatGrantCountdown(duration: ParentRequestDuration): string {
  if (duration === "15m") return "14m 58s left";
  if (duration === "1h") return "59m 42s left";
  return "Always Allowed";
}

export function resolveEffectiveDomainPolicy(
  rawDomain: string,
  mode: SecurityModeId,
  categories: Record<CategoryFilterId, boolean>,
  overrides: readonly DomainOverrideEntry[] = [],
  activeGrants: readonly LiveAccessGrant[] = [],
): PolicyEvaluationResult {
  const grantOverrides: DomainOverrideEntry[] = activeGrants.map((grant) => ({
    domain: grant.domain,
    rule: "allow",
    note: `Approved Request · ${grant.durationLabel}`,
  }));

  return evaluateDomainPolicy(rawDomain, mode, categories, [
    ...overrides,
    ...grantOverrides,
  ]);
}
