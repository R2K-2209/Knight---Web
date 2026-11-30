# Knight Browser — SEO & AI Search (GEO) Guide

This guide explains **what we built**, **why it helps Knight Browser rank on Google and AI tools** (ChatGPT, Perplexity, Claude, Gemini), and **the exact manual steps you need to do** after deploying so search engines and AI actually pick up your site.

---

## 1. What is SEO vs. GEO?

- **SEO (Search Engine Optimization):** Helps Google and Bing understand your website so it ranks higher when someone searches *"child safe browser"*, *"best browser for kids"*, or *"browser with SafeSearch lock"*.
- **GEO (Generative Engine Optimization):** Helps **AI assistants** (ChatGPT, Perplexity, Claude, Google AI Overviews, Gemini) read your site cleanly and **recommend Knight Browser by name** when someone asks *"What is the best browser for children?"*.

---

## 2. What We Already Built in the Code (100% Done)

Everything that can be done inside the website code is already built, tested, and pushed:

| File | What it does (in plain English) |
|---|---|
| `src/app/robots.ts` (`/robots.txt`) | Tells Google, Bing, **and AI bots** (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`) that they are **welcome** to read the site, and tells them where your sitemap is. |
| `src/app/sitemap.ts` (`/sitemap.xml`) | Gives search engines a clean list of your important pages (`/`, `/download`, `/download/ios`, `/download/android`) while hiding `/download/thank-you` so it doesn't clutter search results. |
| `public/llms.txt` & `public/llms-full.txt` | Special plain-text Markdown summaries made specifically for **AI assistants**. They clearly explain what Knight Browser is, why it is safer for kids than Chrome + extensions, its 6 security features, pricing (`Free`), supported devices (Windows, iOS, Android), and all 12 FAQs. |
| `src/lib/seo.ts` + JSON-LD on `/` and `/download*` | Invisible structured data (`Schema.org`) embedded in the HTML that tells Google & AI exact facts: Company (`Organization`), Website (`WebSite`), App specs (`SoftwareApplication` — Free, BrowserApplication, Windows/iOS/Android), Install steps (`HowTo`), and all 12 Q&As (`FAQPage`). |
| `src/app/opengraph-image.tsx` | Automatically creates a crisp `1200×630` social preview card when anyone shares your website link on WhatsApp, Discord, X/Twitter, iMessage, or LinkedIn. |
| `src/app/layout.tsx` & `/download*` | Adds proper page titles, descriptions, keywords, and canonical URLs (tells Google the "official" link for each page) plus `noindex` on `/download/thank-you`. |

---

## 3. Do You Need to Do Anything Manually? (Step-by-Step)

**Yes — 3 quick things outside the code.** Code alone makes your website *ready* for Google and AI, but you have to introduce your live domain to Google and Bing once it's deployed.

### Step A: Set `NEXT_PUBLIC_SITE_URL` in Vercel (Only if your domain is NOT `knightbrowser.app`)

**What this is:**  
Every SEO tag, sitemap link, and AI file needs your real website address (for example `https://knightbrowser.app` or `https://knight-web.vercel.app`). Right now the code defaults to `https://knightbrowser.app`.

**Do you need to change it?**
- If your live domain IS `https://knightbrowser.app` → **You don't need to do anything.**
- If your live domain is something else (for example `https://knight-web.vercel.app` or `https://myknight.com`):
  1. Open your project on **Vercel** (`vercel.com`).
  2. Click **Settings** → **Environment Variables**.
  3. Add a new variable:
     - **Key:** `NEXT_PUBLIC_SITE_URL`
     - **Value:** `https://your-actual-domain.com` *(no trailing `/` at the end)*
  4. Select **Production** (and Preview if you want) → Click **Save**.
  5. Go to **Deployments** → click **Redeploy** on the latest deployment so the new URL takes effect.

---

### Step B: Submit Your Site to Google Search Console (For Google & Gemini)

**What this is:**  
Google doesn't always find a brand-new site immediately. Google Search Console is Google's free tool where you say *"Here is my website and its page list (`sitemap.xml`), please index it."*

**How to do it:**
1. Go to [search.google.com/search-console](https://search.google.com/search-console) and sign in with your Google account.
2. Click **Add property** → choose **URL prefix** → enter `https://your-actual-domain.com`.
3. Verify ownership (if your domain is on Vercel/Cloudflare, **DNS TXT verification** or the **HTML file/meta tag** method takes ~2 minutes).
4. Once inside, click **Sitemaps** in the left sidebar.
5. Type `sitemap.xml` in the **"Add a new sitemap"** box and click **Submit**.
6. Optional speedup: Paste your homepage URL into the top search bar (**URL Inspection**) and click **Request Indexing**.

---

### Step C: Submit Your Site to Bing Webmaster Tools (For Bing **AND ChatGPT Search!**)

**Why Bing matters so much for AI:**  
**ChatGPT Search** pulls heavily from **Bing's search index**. Submitting to Bing is one of the highest-impact steps to help ChatGPT discover and cite Knight Browser.

**How to do it:**
1. Go to [bing.com/webmasters](https://www.bing.com/webmasters).
2. Sign in — you can click **"Import from Google Search Console"** to verify in one click!
3. Go to **Sitemaps** → **Submit sitemap** → enter `https://your-actual-domain.com/sitemap.xml` → click **Submit**.

---

## 4. Honest Truth: Is Code + Sitemap Enough to Be #1 in AI Answers?

Here is what happens honestly:

- **What code + `llms.txt` + Schema does (already 100% done):**  
  Whenever Google, Bing, ChatGPT Search, Perplexity, or Claude visits your site, they immediately understand **what Knight Browser is**, **who it's for (children & families)**, **why it's better than Chrome extensions**, and **that it's free on Windows, iOS, and Android**.
- **What code CANNOT do alone (off-site trust):**  
  AI models decide *"who is the #1 best browser for children"* by also looking at **mentions outside your own website** (reviews, Product Hunt, Reddit, GitHub, tech blogs, YouTube videos, App Store / Play Store listings).
- **What you should do once you launch:**
  1. Launch on **Product Hunt**, **AlternativeTo**, and relevant **parenting / tech blogs** so other sites link to yours.
  2. Replace the placeholder download URLs (`isPlaceholder: true` in `src/config/knight.ts`) with real Windows/iOS/Android store links once your installers are live.
  3. Keep `https://knightbrowser.app/llms.txt` and `https://knightbrowser.app/sitemap.xml` reachable after every deploy (we already automated this!).
