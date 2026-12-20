import type { Config } from "@netlify/edge-functions";

const ALLOWED_CRAWLERS =
  /googlebot|bingbot|duckduckbot|applebot\/|facebookexternalhit|twitterbot|linkedinbot|slackbot|discordbot|telegrambot|whatsapp/i;

const BLOCKED_AGENTS =
  /bot|crawl|spider|scrape|slurp|headless|phantom|externalagent|python|curl|wget|go-http|java\/|okhttp|axios|node-fetch|undici|libwww|httpie|scanner|nuclei|nikto|zgrab|masscan|sqlmap/i;

export default (req: Request) => {
  const userAgent = req.headers.get("user-agent")?.trim() ?? "";

  if (
    !userAgent ||
    (BLOCKED_AGENTS.test(userAgent) && !ALLOWED_CRAWLERS.test(userAgent))
  ) {
    return new Response("Forbidden", { status: 403 });
  }

  return undefined;
};

export const config: Config = {
  path: "/*",
  excludedPath: [
    "/assets/*",
    "/robots.txt",
    "/manifest.json",
    "/*.ico",
    "/*.png",
    "/*.svg",
  ],
  rateLimit: {
    windowLimit: 60,
    windowSize: 60,
    aggregateBy: ["ip", "domain"],
  },
};
