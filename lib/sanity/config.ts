export const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "cmpbwv81",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-02-19",
};

const productionSiteUrl = "https://everspan.in";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const configuredHost = configuredSiteUrl ? new URL(configuredSiteUrl).hostname.toLowerCase() : "";
const localHosts = new Set(["localhost", "127.0.0.1", "0.0.0.0", "::1", "[::1]"]);

export const siteUrl = !configuredSiteUrl || localHosts.has(configuredHost)
  ? productionSiteUrl
  : configuredSiteUrl.replace(/\/$/, "");
