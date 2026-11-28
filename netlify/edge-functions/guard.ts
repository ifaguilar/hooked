import type { Config } from "@netlify/edge-functions";

const ALLOWED_CRAWLERS =
  /googlebot|bingbot|duckduckbot|applebot\/|facebookexternalhit|twitterbot|linkedinbot|slackbot|discordbot|telegrambot|whatsapp/i;

// Catches AI scrapers (GPTBot, ClaudeBot, Bytespider, meta-externalagent…),
// SEO crawlers, headless browsers and HTTP libraries without listing each one.
const BLOCKED_AGENTS =
  /bot|crawl|spider|scrape|slurp|headless|phantom|externalagent|python|curl|wget|go-http|java\/|okhttp|axios|node-fetch|undici|libwww|httpie|scanner|nuclei|nikto|zgrab|masscan|sqlmap/i;

export default async (req: Request) => {
  const userAgent = req.headers.get("user-agent")?.trim() ?? "";

  if (
    !userAgent ||
    (BLOCKED_AGENTS.test(userAgent) && !ALLOWED_CRAWLERS.test(userAgent))
  ) {
    return new Response("Forbidden", { status: 403 });
  }

  if (new URL(req.url).pathname.startsWith("/_serverFn/")) {
    return;
  }

  // Every page is the same prerendered SPA shell served from the CDN, so page
  // views never run the SSR function; only cached data requests do.
  return new URL("/_shell.html", req.url);
};

export const config: Config = {
  path: "/*",
  excludedPath: [
    "/assets/*",
    "/_shell.html",
    "/robots.txt",
    "/manifest.json",
    "/*.ico",
    "/*.png",
    "/*.svg",
  ],
  rateLimit: {
    windowLimit: 100,
    windowSize: 60,
    aggregateBy: ["ip", "domain"],
  },
};
