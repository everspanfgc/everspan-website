import { sanityFetch } from "@/lib/sanity/client";
import {
  applicationBySlugQuery,
  applicationsByProductQuery,
  applicationsQuery,
  blogPostBySlugQuery,
  blogPostsQuery,
  faqsQuery,
  productFaqsQuery,
  rebarCalculatorSettingsQuery,
  resourcesQuery,
} from "@/lib/sanity/queries";
import type {
  ApplicationDocument,
  BlogPostDocument,
  FaqDocument,
  RebarCalculatorSettings,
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

export function getApplicationsByProduct(productSlug: string) {
  return sanityFetch<ApplicationDocument[]>(applicationsByProductQuery, { productSlug });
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

export function getProductFaqs(productSlug: string, productName: string) {
  return sanityFetch<FaqDocument[]>(productFaqsQuery, { productSlug, productName });
}

export function getResources() {
  return sanityFetch<ResourceDocument[]>(resourcesQuery);
}

export function getRebarCalculatorSettings() {
  return sanityFetch<RebarCalculatorSettings | null>(rebarCalculatorSettingsQuery);
}
