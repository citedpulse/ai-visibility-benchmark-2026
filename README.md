# 2026 Indie SaaS AI Visibility (GEO) Benchmark & Technical Audit CLI

[![Free Live Audit](https://img.shields.io/badge/Free_15s_Audit-citedpulse.com-059669?style=flat-square)](https://citedpulse.com/?utm_source=github&utm_medium=readme_badge)
[![Chrome Extension](https://img.shields.io/badge/Chrome_Extension-GEO_Checker-2563eb?style=flat-square)](https://citedpulse.com/tools/ai-crawler-checker?utm_source=github&utm_medium=readme_badge)
[![Dataset](https://img.shields.io/badge/Dataset-2026--12-10b981?style=flat-square)](./data/benchmark-2026-12.json)
[![CLI](https://img.shields.io/badge/CLI-Zero--Dependency_Node_18%2B-0f172a?style=flat-square)](./scripts/check-geo.mjs)
[![License: MIT](https://img.shields.io/badge/License-MIT-64748b?style=flat-square)](./LICENSE)

**Is ChatGPT, Perplexity, or Gemini recommending your competitors instead of you?**

This repository publishes our open **2026 Indie SaaS AI Visibility (GEO) Benchmark** plus a **zero-dependency CLI** that checks in 2 seconds whether `GPTBot`, `OAI-SearchBot`, `PerplexityBot`, and `ClaudeBot` can read your site without JavaScript. Built and maintained by **[CitedPulse](https://citedpulse.com/?utm_source=github&utm_medium=intro)** (`citedpulse.com`).

```bash
# Run a 2-second local Technical GEO check on any domain (Node 18+ or Bun)
node scripts/check-geo.mjs https://your-domain.com
```

### CLI (Local Technical Check) vs. CitedPulse Web (Live Multi-Engine Citations)

| Capability | Open-Source CLI (`check-geo.mjs`) | [CitedPulse Free Web Audit](https://citedpulse.com/?utm_source=github&utm_medium=compare) (No Signup) | [CitedPulse $9 7-Day Pass / Pro](https://citedpulse.com/pricing?utm_source=github&utm_medium=compare) |
|---|---|---|---|
| `robots.txt` AI crawler rules (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`) | ✅ Local | ✅ Live | ✅ Automated |
| Non-JS raw HTML readability (catch blank React/Vite SPAs) | ✅ Local | ✅ Live viewer | ✅ Tracked |
| JSON-LD Schema & `/llms.txt` detection | ✅ Check only | ✅ Auto-generator | ✅ Copy-ready fix kit |
| Live unbranded buyer prompts on **Perplexity, Gemini & ChatGPT** | — | ✅ 5 prompts free | ✅ 10–100+ prompts + reruns |
| Exact **Competitor Share of Voice** & third-party cited URLs | — | ✅ Preview | ✅ Full URL list + CSV/PDF |
| Shareable SVG Visibility Badge (`citedpulse.com/badge/<domain>.svg`) | — | ✅ Free embed | ✅ Free embed |
| Local vertical audit (**US Law Firms**: Avvo, Justia, SuperLawyers & GBP gaps) | — | ✅ [1-Click Austin PI Demo](https://citedpulse.com/law-firm-ai-visibility-audit?autorun=1&utm_source=github&utm_medium=compare) | ✅ Full local rival & schema report |

> **Skip local setup — test your own domain in 15 seconds (zero signup, no credit card):**
> 👉 **[Run Free Live AI Visibility Audit →](https://citedpulse.com/?autorun=1&utm_source=github&utm_medium=hero_cta)** · **[Law Firm AI Visibility Audit →](https://citedpulse.com/law-firm-ai-visibility-audit?utm_source=github&utm_medium=hero_cta)** · **[Google + AI Rank Checker →](https://citedpulse.com/site-ranking-checker?utm_source=github&utm_medium=hero_cta)** · **[Pricing ($9 Pass / $29–$149/mo) →](https://citedpulse.com/pricing?utm_source=github&utm_medium=hero_cta)**

---

## 10-Brand Leaderboard (Audited Dec 3, 2026)

| Rank | Brand | Category | Visibility Score | Mention Rate | Avg. Rank | Live Report |
|---|---|---|---:|---:|---:|---|
| 1 | **Plausible** | Privacy Analytics | 97/100 | 100% | #1.2 | [Live Report](https://citedpulse.com/r/plausible-io-b213dd) |
| 2 | **Paddle** | SaaS Merchant of Record | 95/100 | 100% | #1.6 | [Live Report](https://citedpulse.com/r/paddle-com-9b33c4) |
| 3 | **Lemon Squeezy** | Indie Merchant of Record | 95/100 | 100% | #1.6 | [Live Report](https://citedpulse.com/r/lemonsqueezy-com-3dfd83) |
| 4 | **Cal.com** | Open-Source Scheduling | 92/100 | 100% | #2.0 | [Live Report](https://citedpulse.com/r/cal-com-395351) |
| 5 | **Supabase** | Open-Source Postgres BaaS | 91/100 | 100% | #1.6 | [Live Report](https://citedpulse.com/r/supabase-com-cf242a) |
| 6 | **PostHog** | Product Analytics | 87/100 | 80% | #1.0 | [Live Report](https://citedpulse.com/r/posthog-com-5a0f34) |
| 7 | **Tally** | Form Builder (Dual Engine) | 82/100 | 90% | #1.9 | [Live Report](https://citedpulse.com/r/tally-so-cabc30) |
| 8 | **Fathom Analytics** | Privacy Analytics | 80/100 | 80% | #2.0 | [Live Report](https://citedpulse.com/r/usefathom-com-32093d) |
| 9 | **Buttondown** | Minimalist Newsletters | 75/100 | 80% | #2.5 | [Live Report](https://citedpulse.com/r/buttondown-com-785ef1) |
| 10 | **Crisp** | Customer Support | 38/100 | 20% | #1.0 | [Live Report](https://citedpulse.com/r/crisp-chat-5a2797) |

### Key Takeaways
- **Open-source & category-defining positioning dominates AI recommendations** (Plausible, Supabase, Cal.com, PostHog all score 87–97/100).
- **Strong traditional brand recognition does not guarantee AI visibility** — Crisp scored 38/100 despite wide adoption because crowded categories default to bigger incumbents unless third-party comparisons explicitly frame your niche.
- **Technical crawlability is table stakes** — blocking `OAI-SearchBot`, `PerplexityBot`, or `Claude-SearchBot`, or serving an empty JS-only SPA shell, silently removes pages from live AI citations.

---

## Zero-Dependency GEO Technical Readiness CLI

Check any domain's `robots.txt` AI crawler rules (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`), non-JS SSR readability, JSON-LD structured data, and `/llms.txt` in 2 seconds (requires Node 18+ or Bun):

```bash
node scripts/check-geo.mjs https://resend.com
```

Machine-readable benchmark dataset: [`data/benchmark-2026-12.json`](./data/benchmark-2026-12.json).

---

## Scoring Methodology

Each brand is probed with unbranded buyer-intent prompts (discovery, competitor alternative, workflow use-cases, and pricing comparison):

- **65%** Mention rate across probes
- **25%** Rank quality: `max(0, 100 - (avgRank - 1) * 18)`
- **10%** Positive mention sentiment

Full open methodology: [AI Visibility Score Methodology](https://citedpulse.com/guides/ai-visibility-score-methodology)

---

## Free Web Tools & GEO Guides (No Signup)

- **Free 15-Second AI Visibility Audit** (live Perplexity citations + Gemini + competitor share of voice): [citedpulse.com](https://citedpulse.com/?utm_source=github)
- **Free AI Crawler & robots.txt Checker**: [citedpulse.com/tools/ai-crawler-checker](https://citedpulse.com/tools/ai-crawler-checker)
- **Free `llms.txt` Generator**: [citedpulse.com/tools/llms-txt-generator](https://citedpulse.com/tools/llms-txt-generator)
- **ChatGPT Wrapped 2026** (100% browser-local, zero uploads): [citedpulse.com/tools/chatgpt-wrapped-2026](https://citedpulse.com/tools/chatgpt-wrapped-2026)

### Recommended Reading
- [2026 Indie SaaS AI Visibility Benchmark Study](https://citedpulse.com/guides/indie-saas-ai-visibility-benchmark)
- [How to Fix Blocked GPTBot & PerplexityBot in robots.txt](https://citedpulse.com/guides/fix-gptbot-perplexitybot-blocked)
- [How to Get Recommended & Cited by Claude (2026 Guide)](https://citedpulse.com/guides/how-to-get-cited-by-claude)
- [How to Track ChatGPT, Perplexity & Claude Traffic in GA4](https://citedpulse.com/guides/track-ai-search-traffic-ga4)
- [Best Free AI Visibility Checkers in 2026](https://citedpulse.com/compare/best-free-ai-visibility-checkers)
- [HubSpot AI Search Grader vs CitedPulse](https://citedpulse.com/compare/hubspot-ai-search-grader-alternative)


## Free Zero-Signup GEO Tools Suite (v2.1 — December 2026)

All tools below run free with zero login at [citedpulse.com](https://citedpulse.com):

| Tool | What It Checks | Direct Link |
|---|---|---|
| **AI Visibility Audit** | 15s live ChatGPT, Perplexity & Gemini share-of-voice + exact cited URLs | [citedpulse.com](https://citedpulse.com) |
| **Google vs. AI Site Ranking Checker** | Side-by-side Google Top 30 + AI citation rank in 7 languages (EN/JA/DE/ES/KO/FR/PT) | [Site Ranking Checker](https://citedpulse.com/site-ranking-checker) |
| **Non-JS AI Crawler HTML & SSR Checker** | Inspect exact raw HTML seen by GPTBot, OAI-SearchBot, PerplexityBot & ClaudeBot without JS | [Non-JS SSR Checker](https://citedpulse.com/tools/non-js-ssr-checker) |
| **GEO JSON-LD Schema Generator & Validator** | Inspect live JSON-LD or generate copy-ready `Organization.sameAs` + `SoftwareApplication` + `FAQPage` `@graph` | [GEO Schema Generator](https://citedpulse.com/tools/geo-schema-generator) |
| **AI Search & GEO Traffic ROI Calculator** | Estimate Google AI Overviews zero-click risk vs. AI citation pipeline upside | [GEO ROI Calculator](https://citedpulse.com/tools/ai-search-roi-calculator) |
| **AI `robots.txt` Generator** | Generate clean crawl policies separating 18 AI search vs. training crawlers | [AI robots.txt Generator](https://citedpulse.com/tools/robots-txt-ai-generator) |
| **`llms.txt` Validator & Generator** | 8-point `llmstxt.org` spec audit, fake-200 SPA check, dead link patrol & token budget | [llms.txt Validator](https://citedpulse.com/tools/llms-txt-validator) |
| **Live Edge SVG Badge** | Embeddable Shields-style GEO score badge for GitHub READMEs (`/badge/{domain}.svg`) | [Badge Guide](https://citedpulse.com/guides/ai-visibility-badge-for-github-readme) |
| **Free Chrome Extension** | 1-click browser toolbar check on Chrome Web Store | [Chrome Extension](https://citedpulse.com/tools/chrome-extension) |
