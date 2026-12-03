# 2026 Indie SaaS AI Visibility (GEO) Benchmark

Open benchmark dataset measuring how often AI search engines (**Perplexity**, **Google Gemini**, and **ChatGPT Search**) recommend 10 well-known bootstrapped and indie SaaS brands across real buyer-intent prompts.

Built and maintained by **[CitedPulse](https://citedpulse.com)** (`citedpulse.com`) — an AI Search Visibility & Generative Engine Optimization (GEO) tracker.

## 10-Brand Leaderboard (Audited Dec 3, 2026)

| Rank | Brand | Category | Visibility Score | Mention Rate | Avg. Rank | Live Report |
|---|---|---|---:|---:|---:|---|
| 1 | **Plausible** | Privacy Analytics | 97/100 | 100% | #1.2 | [Report](https://citedpulse.com/r/plausible-io-b213dd) |
| 2 | **Paddle** | SaaS Merchant of Record | 95/100 | 100% | #1.6 | [Report](https://citedpulse.com/r/paddle-com-9b33c4) |
| 3 | **Lemon Squeezy** | Indie Merchant of Record | 95/100 | 100% | #1.6 | [Report](https://citedpulse.com/r/lemonsqueezy-com-3dfd83) |
| 4 | **Cal.com** | Open-Source Scheduling | 92/100 | 100% | #2.0 | [Report](https://citedpulse.com/r/cal-com-395351) |
| 5 | **Supabase** | Open-Source Postgres BaaS | 91/100 | 100% | #1.6 | [Report](https://citedpulse.com/r/supabase-com-cf242a) |
| 6 | **PostHog** | Product Analytics | 87/100 | 80% | #1.0 | [Report](https://citedpulse.com/r/posthog-com-5a0f34) |
| 7 | **Tally** | Form Builder (Dual Engine) | 82/100 | 90% | #1.9 | [Report](https://citedpulse.com/r/tally-so-cabc30) |
| 8 | **Fathom Analytics** | Privacy Analytics | 80/100 | 80% | #2.0 | [Report](https://citedpulse.com/r/usefathom-com-32093d) |
| 9 | **Buttondown** | Minimalist Newsletters | 75/100 | 80% | #2.5 | [Report](https://citedpulse.com/r/buttondown-com-785ef1) |
| 10 | **Crisp** | Customer Support | 38/100 | 20% | #1.0 | [Report](https://citedpulse.com/r/crisp-chat-5a2797) |

## Scoring Methodology

Each brand is probed with 5 buyer-intent prompts (discovery, competitor alternative, two workflow use-cases, and pricing comparison):

- **65%** Mention rate across probes
- **25%** Rank quality: `max(0, 100 - (avgRank - 1) * 18)`
- **10%** Positive mention sentiment

Full methodology & limitations: [AI Visibility Score Methodology](https://citedpulse.com/guides/ai-visibility-score-methodology)

## Free Tools

- **Free 30-second AI Visibility Audit** (with live Perplexity citations & technical AI crawler check): https://citedpulse.com
- **Free `llms.txt` Generator** (no signup): https://citedpulse.com/tools/llms-txt-generator
- **Full Benchmark Analysis**: https://citedpulse.com/guides/indie-saas-ai-visibility-benchmark

## Machine-Readable Dataset & Zero-Dependency CLI

- **Structured JSON dataset**: [`data/benchmark-2026-12.json`](./data/benchmark-2026-12.json) (11 live indie SaaS brands with visibility scores and direct live audit URLs).
- **Free CLI GEO Technical Readiness Checker** (zero dependencies, Node 18+ or Bun):

```bash
node scripts/check-geo.mjs https://resend.com
```

Checks `robots.txt` AI crawler rules (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`), `/llms.txt`, non-JS SSR readability, and JSON-LD schema.

Prefer a browser UI? Try the free [AI Crawler Checker](https://citedpulse.com/tools/ai-crawler-checker) or run a full multi-engine AI Share-of-Voice audit at [citedpulse.com](https://citedpulse.com).
