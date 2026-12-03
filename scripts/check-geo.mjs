#!/usr/bin/env node
/**
 * CitedPulse Zero-Dependency GEO Technical Readiness Checker (CLI)
 * Checks robots.txt AI crawler rules, /llms.txt, non-JS SSR text, and JSON-LD schema.
 *
 * Usage:
 *   node scripts/check-geo.mjs https://resend.com
 *   bun  scripts/check-geo.mjs tally.so
 *
 * Full web tool & live AI Share-of-Voice audit:
 *   https://citedpulse.com/tools/ai-crawler-checker
 *   https://citedpulse.com
 */

const rawArg = process.argv[2];
if (!rawArg) {
  console.error("Usage: node scripts/check-geo.mjs <domain-or-url>");
  console.error("Example: node scripts/check-geo.mjs resend.com");
  process.exit(1);
}

const targetUrl = /^https?:\/\//i.test(rawArg) ? rawArg : "https://" + rawArg;
const origin = new URL(targetUrl).origin;
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Google-Extended"];

async function safeFetch(url) {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      headers: { "User-Agent": "CitedPulse-GEO-CLI/1.0 (+https://citedpulse.com/tools/ai-crawler-checker)" },
      signal: AbortSignal.timeout(10000),
    });
    return { ok: res.ok, status: res.status, text: await res.text() };
  } catch (err) {
    return { ok: false, status: 0, text: "", error: String(err) };
  }
}

function parseBlockedBots(robotsTxt) {
  const lines = robotsTxt.split(/\r?\n/).map((l) => l.replace(/#.*$/, "").trim()).filter(Boolean);
  let activeAgents = [];
  const blocked = new Set();
  for (const line of lines) {
    const [kRaw, ...vParts] = line.split(":");
    const key = (kRaw || "").trim().toLowerCase();
    const val = vParts.join(":").trim();
    if (key === "user-agent") {
      activeAgents.push(val.toLowerCase());
    } else if (key === "disallow" && val === "/") {
      for (const bot of AI_BOTS) {
        if (activeAgents.includes("*") || activeAgents.includes(bot.toLowerCase())) {
          blocked.add(bot);
        }
      }
    } else if (key === "allow" && val === "/") {
      for (const bot of AI_BOTS) {
        if (activeAgents.includes(bot.toLowerCase())) blocked.delete(bot);
      }
    }
    if (key !== "user-agent" && !["disallow", "allow"].includes(key)) {
      activeAgents = [];
    }
  }
  return [...blocked];
}

const [home, robots, llms] = await Promise.all([
  safeFetch(targetUrl),
  safeFetch(origin + "/robots.txt"),
  safeFetch(origin + "/llms.txt"),
]);

const blockedBots = robots.ok ? parseBlockedBots(robots.text) : [];
const jsonLdMatches = [...home.text.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
const visibleText = home.text
  .replace(/<script[\s\S]*?<\/script>/gi, " ")
  .replace(/<style[\s\S]*?<\/style>/gi, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/\s+/g, " ")
  .trim();

let score = 0;
if (blockedBots.length === 0) score += 35;
if (visibleText.length >= 400) score += 25;
if (jsonLdMatches.length > 0) score += 25;
if (llms.ok && llms.text.trim().length > 40) score += 15;

const summary = {
  url: targetUrl,
  tech_geo_score: score,
  robots_txt_found: robots.ok,
  blocked_ai_bots: blockedBots,
  ssr_readable: visibleText.length >= 400,
  non_js_visible_chars: visibleText.length,
  json_ld_blocks: jsonLdMatches.length,
  llms_txt_found: llms.ok && llms.text.trim().length > 40,
  next_step: "Run a full multi-engine AI Share-of-Voice audit at https://citedpulse.com",
};

console.log(JSON.stringify(summary, null, 2));
