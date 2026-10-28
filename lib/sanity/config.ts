export const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "cmpbwv81",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-02-19",
};

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://everspan.in").replace(/\/$/, "");
