# Knight Browser Website (`Knight-Web`)

## What This Is
High-impact marketing showcase and software download website for **Knight Browser**—a child-safe desktop & mobile browser (`Windows`, `iOS`, `Android`) paired with a live Parent Control Dashboard (`https://knight-dashboard.vercel.app`).

The site is NOT a backend parental-control app itself; it is the **product showcase, interactive feature experience, and software installer funnel** modeled after the kinetic scroll choreography and live interactive showcases of `https://medal.tv/`.

## Core Product Features to Showcase (Verified from Real Screenshots)
1. **Built-In Protection (Zero Add-Ons Needed):** Complete browser with native `SafeSearch ON`, zero ads, and zero trackers out of the box.
2. **Live Content Blurring:** Automatic on-page blurring/hiding of unwanted images and text (`CONTENT BLURRED` / `CONTENT HIDDEN` across search & browsing).
3. **Instant Website Blocking:** Dedicated `Website Blocked — Knight` page showing blocked URL, threat category badge (e.g. `GAMBLING & BETTING`), reason, and action buttons (`Back to safety`, `Ask parent for permission`).
4. **Paired Parent Dashboard (`knight-dashboard.vercel.app`):**
   - Multi-child pairing (`Connected` / `Re-pair`, `+ Add Child`).
   - 3 Security Levels: `Moderate`, `Strict`, `Walled Garden`.
   - 6 Category Toggles: `Adult Content`, `Gambling & Betting`, `Social Media`, `Gaming Platforms`, `VPN & Proxy Sites` (anti-bypass), `URL Shorteners`.
   - Per-Website Time Limits & Quick Presets (`YouTube +30m`, `WhatsApp +20m`, `Instagram +15m`, `Roblox +45m`, `TikTok +15m`, `Netflix +45m`, `Discord +30m`) + Schedules (`Every Day`, `Weekdays`, `Weekends`, `Custom Days`) + Custom Overrides (`Always Block`, `Always Allow`).
   - Usage Activity Logs, Screen Time Breakdown, and Security Reports.

## Locked Visual & Funnel Decisions
- **Brand Name:** Knight Browser
- **Logo Asset:** `Logo.png` (gunmetal armored knight helmet inside beveled shield emblem)
- **Color Direction:** Obsidian (`#08090b`) & Slate (`#111111`) with Electric Bright Blue / Cyan (`#38f9ff` / `#00e5ff`) glowing energy + contrasting crisp wireframe blueprint section (`#f4f4f4` / dark-blueprint switch)
- **Target Platforms:** `Windows`, `iOS`, `Android` with automatic visitor OS detection on the primary Hero CTA
- **Installer Links:** Centralized placeholder URLs in config (`src/config/knight.ts`) to be swapped for production binaries later
- **Route Architecture:** Focused conversion funnel (`/`, `/download`, `/download/ios`, `/download/android`, `/download/thank-you`, `Ctrl+K` Command Palette, `Parent Dashboard` external header link)
- **Signature 3D Footer Artifact:** Procedural Three.js **3D Armored Knight Shield Core** matching `Logo.png` with electric-blue visor glow, drag-to-orbit, click pulse + Web Audio sound, and 3 swappable armor skins (*Obsidian Chrome*, *Electric Blue Plasma*, *Stealth Carbon*)
- **Pricing & Stats Framing:** Free Download + verifiable technical metrics (`0` Trackers, `3` Security Modes, `6+` Filter Engines, `100%` Extension-Free) in editable config constants
