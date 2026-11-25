import "server-only";

import { createClient } from "next-sanity";

import { sanityConfig } from "@/lib/sanity/config";

export const sanityClient = createClient({
  ...sanityConfig,
  perspective: "published",
  useCdn: false,
});

const buildCacheKey = Date.now().toString();

export function sanityFetch<T>(query: string, params: Record<string, string> = {}) {
  return sanityClient.fetch<T>(query, params, {
    cache: "force-cache",
    headers: { "x-everspan-static-build": buildCacheKey },
  });
}
