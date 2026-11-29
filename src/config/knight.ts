export const BRAND_NAME = "Knight Browser";
export const PARENT_DASHBOARD_URL = "https://knight-dashboard.vercel.app";

export type PrimaryOS = "windows" | "ios" | "android";
export type ClientOS = PrimaryOS | "other";

export interface InstallStep {
  readonly step: string;
  readonly title: string;
  readonly detail: string;
}

export interface InstallerConfig {
  readonly os: PrimaryOS;
  readonly label: string;
  readonly shortLabel: string;
  readonly ctaLabel: string;
  readonly version: string;
  readonly fileName: string;
  readonly fileSize: string;
  readonly url: string;
  readonly isPlaceholder: boolean;
  readonly downloadRoute: string;
  readonly requirementNote: string;
  readonly installSteps: readonly InstallStep[];
}

export const INSTALLERS: Record<PrimaryOS, InstallerConfig> = {
  windows: {
    os: "windows",
    label: "Windows",
    shortLabel: "Windows",
    ctaLabel: "Download for Windows",
    version: "v2.4.0",
    fileName: "KnightBrowserSetup-2.4.0.exe",
    fileSize: "84 MB",
    url: "https://knightbrowser.example.com/install/windows/KnightBrowserSetup.exe",
    isPlaceholder: true,
    downloadRoute: "/download",
    requirementNote: "Windows 10 / 11 (64-bit) · Zero extensions required",
    installSteps: [
      {
        step: "01",
        title: "Download Knight",
        detail: "Save the Knight Browser Windows installer (.exe) directly to your PC.",
      },
      {
        step: "02",
        title: "Run Installer",
        detail: "Launch KnightBrowserSetup to initialize SafeSearch, live blur, and zero-tracker protection.",
      },
      {
        step: "03",
        title: "Pair Parent Dashboard",
        detail: "Connect the child device in seconds via knight-dashboard.vercel.app.",
      },
    ],
  },
  ios: {
    os: "ios",
    label: "iOS",
    shortLabel: "iOS",
    ctaLabel: "Download for iOS",
    version: "v2.4.0",
    fileName: "KnightBrowser-iOS-2.4.0.ipa",
    fileSize: "52 MB",
    url: "https://knightbrowser.example.com/install/ios",
    isPlaceholder: true,
    downloadRoute: "/download/ios",
    requirementNote: "iOS 16.0+ · iPhone & iPad",
    installSteps: [
      {
        step: "01",
        title: "Download Knight",
        detail: "Install Knight Browser on iPhone or iPad from the official build link.",
      },
      {
        step: "02",
        title: "Run Installer",
        detail: "Open Knight to activate automatic image/text blurring and SafeSearch lock.",
      },
      {
        step: "03",
        title: "Pair Parent Dashboard",
        detail: "Link the mobile profile to your Parent Dashboard for instant rules & time limits.",
      },
    ],
  },
  android: {
    os: "android",
    label: "Android",
    shortLabel: "Android",
    ctaLabel: "Download for Android",
    version: "v2.4.0",
    fileName: "KnightBrowser-Android-2.4.0.apk",
    fileSize: "58 MB",
    url: "https://knightbrowser.example.com/install/android",
    isPlaceholder: true,
    downloadRoute: "/download/android",
    requirementNote: "Android 10+ · Phones & Tablets",
    installSteps: [
      {
        step: "01",
        title: "Download Knight",
        detail: "Grab the verified Knight Browser Android package or store release.",
      },
      {
        step: "02",
        title: "Run Installer",
        detail: "Open Knight with ad-blocking, tracker stripping, and site shields built in.",
      },
      {
        step: "03",
        title: "Pair Parent Dashboard",
        detail: "Pair your child's Android device to enforce schedules and category filters.",
      },
    ],
  },
};

export interface ProductStat {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly detail: string;
}

export const PRODUCT_STATS: readonly ProductStat[] = [
  {
    id: "trackers",
    value: "0",
    label: "Ads & Trackers",
    detail: "Stripped natively with zero third-party extensions",
  },
  {
    id: "modes",
    value: "3",
    label: "Security Modes",
    detail: "Moderate, Strict, and Walled Garden profiles",
  },
  {
    id: "filters",
    value: "6+",
    label: "Filter Engines",
    detail: "Adult, Gambling, Social, Gaming, VPN/Proxy & Shorteners",
  },
  {
    id: "builtin",
    value: "100%",
    label: "Extension-Free",
    detail: "SafeSearch, blur & site blocking baked into core",
  },
];

export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "Features", href: "/#engine" },
  { label: "Safety", href: "/#modes" },
  { label: "Platforms", href: "/download" },
  { label: "FAQ", href: "/#faq" },
];

export interface OnboardingStep {
  readonly id: string;
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

export const ONBOARDING_STEPS: readonly OnboardingStep[] = [
  {
    id: "run-installer",
    step: "01",
    title: "Run Installer",
    description: "Launch the downloaded Knight Browser package to set up the shielded core engine.",
  },
  {
    id: "enable-safesearch",
    step: "02",
    title: "Enable SafeSearch & Blur",
    description: "Confirm SafeSearch ON and real-time image/text blurring are active on first launch.",
  },
  {
    id: "pair-dashboard",
    step: "03",
    title: "Pair Parent Dashboard",
    description: "Open knight-dashboard.vercel.app to pair your child's device and pick a Security Mode.",
  },
  {
    id: "browse-protected",
    step: "04",
    title: "Browse Protected",
    description: "Kids browse distraction-free with zero ads, zero trackers, and instant site shielding.",
  },
];

export interface SectionAnchor {
  readonly id: string;
  readonly phase: string;
  readonly code: string;
  readonly title: string;
  readonly summary: string;
}

export const SECTION_ANCHORS: readonly SectionAnchor[] = [
  {
    id: "shield",
    phase: "Phase 2",
    code: "01 / LOCK-IN",
    title: "Real-Time Threat Lock & Blur",
    summary: "Unwanted images and text automatically blur across every page before kids see them.",
  },
  {
    id: "engine",
    phase: "Phase 2",
    code: "02 / CORE ENGINE",
    title: "Zero-Addon Shield Architecture",
    summary: "Built-in SafeSearch ON, ad stripping, anti-bypass guards, and zero third-party trackers.",
  },
  {
    id: "control",
    phase: "Phase 3",
    code: "03 / WEBSITE BLOCKED",
    title: "Instant Block & Permission Requests",
    summary: "Hardened block screen with Back to Safety and one-click Ask Parent for Permission.",
  },
  {
    id: "ecosystem",
    phase: "Phase 3",
    code: "04 / ECOSYSTEM",
    title: "Curated & Managed Web Apps",
    summary: "Seamless safe exploration across search, learning, video, and creator platforms.",
  },
  {
    id: "modes",
    phase: "Phase 3",
    code: "05 / SECURITY LEVELS",
    title: "Moderate · Strict · Walled Garden",
    summary: "Three security levels paired with six instant category toggles including VPN & Proxy defense.",
  },
  {
    id: "timeline",
    phase: "Phase 3",
    code: "06 / LIVE TIMELINE",
    title: "Real-Time Protection Feed",
    summary: "Scrub through blocked gambling, blurred keywords, and allowed educational activity.",
  },
  {
    id: "dashboard",
    phase: "Phase 3",
    code: "07 / PARENT SYNC",
    title: "Paired Parent Control Dashboard",
    summary: "Per-website time budgets, schedules, and custom Allow / Block overrides synced live.",
  },
  {
    id: "benefits",
    phase: "Phase 4",
    code: "08 / SPECIFICATIONS",
    title: "Built From the Kernel Up for Safety",
    summary: "Extension-free protection that cannot be disabled inside browser settings.",
  },
  {
    id: "stats",
    phase: "Phase 4",
    code: "09 / VERIFIED SPECS",
    title: "Zero Ads · Three Modes · Six Shields",
    summary: "Transparent technical capability numbers for families and guardians.",
  },
  {
    id: "faq",
    phase: "Phase 4",
    code: "10 / FAQ",
    title: "Parent & Technical Answers",
    summary: "Everything you need to know about installing Knight Browser and pairing devices.",
  },
];

export type CommandPaletteCategory = "Feature" | "Platform" | "Navigation" | "External";

export interface CommandPaletteItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly category: CommandPaletteCategory;
  readonly keywords: readonly string[];
  readonly href: string;
  readonly isExternal?: boolean;
}

export const COMMAND_PALETTE_ITEMS: readonly CommandPaletteItem[] = [
  {
    id: "feat-blur",
    title: "Live Content Blurring",
    description: "Automatically blurs unwanted images and hides unsafe text across search and web pages.",
    category: "Feature",
    keywords: ["blur", "content", "hidden", "images", "text", "filter"],
    href: "/#engine",
  },
  {
    id: "feat-zero-ads",
    title: "Zero Ads & Trackers",
    description: "Complete extension-free browser with built-in ad stripping and zero tracking scripts.",
    category: "Feature",
    keywords: ["ads", "adblock", "trackers", "privacy", "addon", "clean"],
    href: "/#engine",
  },
  {
    id: "feat-blocked",
    title: "Website Blocked — Knight",
    description: "Instant threat interception with Back to safety and Ask parent for permission actions.",
    category: "Feature",
    keywords: ["block", "gambling", "adult", "shield", "permission"],
    href: "/#control",
  },
  {
    id: "feat-modes",
    title: "Moderate / Strict / Walled Garden Modes",
    description: "Switch between three security presets and six category rules including VPN & Proxy defense.",
    category: "Feature",
    keywords: ["moderate", "strict", "walled garden", "vpn", "proxy", "categories"],
    href: "/#modes",
  },
  {
    id: "feat-limits",
    title: "Per-Website Time Limits",
    description: "Set daily budgets and schedules for YouTube, Roblox, Discord, and custom domains.",
    category: "Feature",
    keywords: ["screen time", "limits", "schedule", "youtube", "roblox", "discord"],
    href: "/#dashboard",
  },
  {
    id: "dl-windows",
    title: "Download for Windows",
    description: "Get Knight Browser for Windows 10 / 11 (64-bit).",
    category: "Platform",
    keywords: ["windows", "pc", "exe", "install", "download"],
    href: "/download",
  },
  {
    id: "dl-ios",
    title: "Download for iOS",
    description: "Get Knight Browser for iPhone and iPad.",
    category: "Platform",
    keywords: ["ios", "iphone", "ipad", "apple", "download"],
    href: "/download/ios",
  },
  {
    id: "dl-android",
    title: "Download for Android",
    description: "Get Knight Browser for Android phones and tablets.",
    category: "Platform",
    keywords: ["android", "apk", "mobile", "tablet", "download"],
    href: "/download/android",
  },
  {
    id: "nav-faq",
    title: "Parent & Technical FAQ",
    description: "Jump to installation, safety, and anti-bypass answers.",
    category: "Navigation",
    keywords: ["faq", "help", "questions", "support"],
    href: "/#faq",
  },
  {
    id: "ext-dashboard",
    title: "Open Parent Dashboard",
    description: "Manage child profiles, activity logs, and category rules at knight-dashboard.vercel.app.",
    category: "External",
    keywords: ["parent", "dashboard", "login", "controls", "reports"],
    href: PARENT_DASHBOARD_URL,
    isExternal: true,
  },
];

export function isPrimaryOS(value: string | null | undefined): value is PrimaryOS {
  return value === "windows" || value === "ios" || value === "android";
}

export function detectRawClientOS(userAgent?: string): ClientOS {
  if (!userAgent) {
    return "other";
  }

  const normalized = userAgent.toLowerCase();
  if (/iphone|ipad|ipod/.test(normalized)) {
    return "ios";
  }
  if (/android/.test(normalized)) {
    return "android";
  }
  if (/win32|win64|windows|wow64/.test(normalized)) {
    return "windows";
  }
  return "other";
}

export function detectClientOS(userAgent?: string): PrimaryOS {
  const raw = detectRawClientOS(userAgent);
  return raw === "other" ? "windows" : raw;
}

/**
 * Triggers a non-blocking installer download from centralized static INSTALLERS config.
 * For placeholder URLs, emits a local verification manifest Blob so clicking never navigates to a dead URL.
 */
export function triggerNonBlockingDownload(os: PrimaryOS): void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  const installer = INSTALLERS[os];
  const anchor = document.createElement("a");
  anchor.style.display = "none";

  if (installer.isPlaceholder) {
    const manifest = [
      `Knight Browser Placeholder Installer Manifest`,
      `Platform: ${installer.label}`,
      `Version: ${installer.version}`,
      `Target Filename: ${installer.fileName}`,
      `Placeholder CDN URL: ${installer.url}`,
      `Replace INSTALLERS.${os}.url & set isPlaceholder: false in src/config/knight.ts when production binaries are ready.`,
    ].join("\n");
    const blob = new Blob([manifest], { type: "text/plain;charset=utf-8" });
    const objectUrl = URL.createObjectURL(blob);
    anchor.href = objectUrl;
    anchor.download = `${installer.fileName}.placeholder.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    window.setTimeout(() => {
      URL.revokeObjectURL(objectUrl);
    }, 1000);
    return;
  }

  anchor.href = installer.url;
  anchor.download = installer.fileName;
  anchor.rel = "noopener noreferrer";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}
