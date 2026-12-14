import { sanityFetch } from "@/lib/sanity/client";
import {
  applicationBySlugQuery,
  applicationsQuery,
  blogPostBySlugQuery,
  blogPostsQuery,
  faqsQuery,
  flooringCalculatorSettingsQuery,
  resourcesQuery,
} from "@/lib/sanity/queries";
import {
  normalizeFlooringCalculatorSettings,
  type FlooringCalculatorSettings,
} from "@/lib/flooring-calculator";
import type {
  ApplicationDocument,
  BlogPostDocument,
  FaqDocument,
  FlooringCalculatorSettingsDocument,
  ResourceDocument,
} from "@/lib/sanity/types";

// Next.js static export requires at least one generated path for a dynamic route.
export const EMPTY_CMS_ROUTE_SLUG = "no-published-content";

export function getApplications() {
  return sanityFetch<ApplicationDocument[]>(applicationsQuery);
}

export function getApplicationBySlug(slug: string) {
  return sanityFetch<ApplicationDocument | null>(applicationBySlugQuery, { slug });
}

export function getBlogPosts() {
  return sanityFetch<BlogPostDocument[]>(blogPostsQuery);
}

export function getBlogPostBySlug(slug: string) {
  return sanityFetch<BlogPostDocument | null>(blogPostBySlugQuery, { slug });
}

export function getFaqs() {
  return sanityFetch<FaqDocument[]>(faqsQuery);
}

export function getResources() {
  return sanityFetch<ResourceDocument[]>(resourcesQuery);
}

export async function getFlooringCalculatorSettings(): Promise<FlooringCalculatorSettings> {
  const document = await sanityFetch<FlooringCalculatorSettingsDocument | null>(flooringCalculatorSettingsQuery);
  return normalizeFlooringCalculatorSettings(document);
}
