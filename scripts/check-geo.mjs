#!/usr/bin/env node
/**
 * CitedPulse Zero-Dependency GEO Technical Readiness & llms.txt CLI (v2.0)
 * Audits:
 *   1. robots.txt access for 12 major AI Search vs Training bots
 *   2. Non-JS SSR visible HTML readability
 *   3. JSON-LD structured data presence & valid JSON syntax
 *   4. /llms.txt & /llms-full.txt spec hygiene (Content-Type, H1, blockquote, H2 links, token estimate)
 *
 * Usage:
 *   node scripts/check-geo.mjs https://resend.com
 *   bun  scripts/check-geo.mjs tally.so
 *
 * Free web tools & full multi-engine AI Share-of-Voice audit:
 *   https://citedpulse.com
 *   https://citedpulse.com/site-ranking-checker
 *   https://citedpulse.com/tools/robots-txt-ai-generator
 *   https://citedpulse.com/tools/llms-txt-validator
 */

const rawArg = process.argv[2];
if (!rawArg) {
  console.error("Usage: node scripts/check-geo.mjs <domain-or-url>");
  console.error("Example: node scripts/check-geo.mjs resend.com");
  process.exit(1);
}

const targetUrl = /^https?:\/\//i.test(rawArg) ? rawArg : "https://" + rawArg;
const parsed = new URL(targetUrl);
const origin = parsed.origin;
const domain = parsed.hostname.replace(/^www\./i, "");

const AI_SEARCH_BOTS = ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "Claude-SearchBot", "Claude-User"];
const AI_TRAINING_BOTS = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "meta-externalagent"];
const ALL_BOTS = [...AI_SEARCH_BOTS, ...AI_TRAINING_BOTS];

async function safeFetch(url) {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      headers: { "User-Agent": "CitedPulse-GEO-CLI/2.0 (+https://citedpulse.com/tools/ai-crawler-checker)" },
      signal: AbortSignal.timeout(10000),
    });
    return { ok: res.ok, status: res.status, contentType: res.headers.get("content-type") || "", text: await res.text() };
  } catch (err) {
    return { ok: false, status: 0, contentType: "", text: "", error: String(err) };
  }
}

function parseBlockedBots(robotsTxt) {
  const blocks = [];
  let current = null;
  for (const raw of robotsTxt.split(/\r?\n/)) {
    const line = raw.replace(/#.*$/, "").trim();
    if (!line) {
      current = null;
      continue;
    }
    const idx = line.indexOf(":");
    if (idx < 0) continue;
    const key = line.slice(0, idx).trim().toLowerCase();
    const val = line.slice(idx + 1).trim();
    if (key === "user-agent") {
      if (!current || current.rules.length > 0) {
        current = { agents: [], rules: [] };
        blocks.push(current);
      }
      current.agents.push(val.toLowerCase());
    } else if (current && (key === "disallow" || key === "allow")) {
      current.rules.push({ key, val });
    }
  }

  const blocked = [];
  for (const bot of ALL_BOTS) {
    const bLow = bot.toLowerCase();
    const specific = blocks.filter((b) => b.agents.includes(bLow));
    const applicable = specific.length > 0 ? specific : blocks.filter((b) => b.agents.includes("*"));
    let isBlocked = false;
    for (const blk of applicable) {
      for (const r of blk.rules) {
        if (r.key === "disallow" && r.val === "/") isBlocked = true;
        if (r.key === "allow" && r.val === "/") isBlocked = false;
      }
    }
    if (isBlocked) blocked.push(bot);
  }
  return blocked;
}

const [home, robots, llms, llmsFull] = await Promise.all([
  safeFetch(targetUrl),
  safeFetch(origin + "/robots.txt"),
  safeFetch(origin + "/llms.txt"),
  safeFetch(origin + "/llms-full.txt"),
]);

const blockedBots = robots.ok ? parseBlockedBots(robots.text) : [];
const blockedSearchBots = blockedBots.filter((b) => AI_SEARCH_BOTS.includes(b));
const blockedTrainingBots = blockedBots.filter((b) => AI_TRAINING_BOTS.includes(b));

const jsonLdMatches = [...home.text.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
let validJsonLd = 0;
for (const m of jsonLdMatches) {
  try { JSON.parse(m[1]); validJsonLd++; } catch {}
}

const visibleText = home.text
  .replace(/<script[\s\S]*?<\/script>/gi, " ")
  .replace(/<style[\s\S]*?<\/style>/gi, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/\s+/g, " ")
  .trim();

const llmsIsHtml = /text\/html/i.test(llms.contentType) || /^\s*<!doctype\s+html|^\s*<html/i.test(llms.text);
const llmsValid = llms.ok && !llmsIsHtml && llms.text.trim().length > 40;
const llmsHasH1 = llmsValid && /^#\s+\S+/m.test(llms.text);
const llmsHasSummary = llmsValid && /^>\s+\S+/m.test(llms.text);
const llmsLinkCount = llmsValid ? (llms.text.match(/\[[^\]]+\]\(https?:\/\/[^)]+\)/g) || []).length : 0;
const llmsTokensEst = llmsValid ? Math.ceil(llms.text.length / 4) : 0;

let score = 0;
if (blockedSearchBots.length === 0) score += 35;
if (visibleText.length >= 400) score += 25;
if (validJsonLd > 0) score += 20;
if (llmsValid && llmsHasH1) score += 20;

const summary = {
  url: targetUrl,
  tech_geo_score: score,
  robots_txt: {
    found: robots.ok,
    blocked_ai_search_bots: blockedSearchBots,
    blocked_ai_training_bots: blockedTrainingBots,
    generator: "https://citedpulse.com/tools/robots-txt-ai-generator",
  },
  ssr_html: {
    readable_without_js: visibleText.length >= 400,
    non_js_visible_chars: visibleText.length,
  },
  json_ld: {
    total_blocks: jsonLdMatches.length,
    valid_blocks: validJsonLd,
  },
  llms_txt: {
    found: llmsValid,
    false_200_html: llms.ok && llmsIsHtml,
    has_h1: llmsHasH1,
    has_blockquote_summary: llmsHasSummary,
    markdown_links: llmsLinkCount,
    estimated_tokens: llmsTokensEst,
    has_llms_full_txt: llmsFull.ok && !/text\/html/i.test(llmsFull.contentType),
    validator: "https://citedpulse.com/tools/llms-txt-validator",
  },
  next_steps: {
    full_ai_visibility_audit: "https://citedpulse.com/?url=" + encodeURIComponent(domain),
    google_vs_ai_rank_checker: "https://citedpulse.com/site-ranking-checker?url=" + encodeURIComponent(domain),
  },
};

console.log(JSON.stringify(summary, null, 2));
