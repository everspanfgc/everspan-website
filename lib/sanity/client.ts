import "server-only";

import { createClient } from "next-sanity";

import { sanityConfig } from "@/lib/sanity/config";

export const sanityClient = createClient({
  ...sanityConfig,
  perspective: "published",
  useCdn: false,
});

export function sanityFetch<T>(query: string, params: Record<string, string> = {}) {
  return sanityClient.fetch<T>(query, params);
}
