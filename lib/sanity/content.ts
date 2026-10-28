import { sanityFetch } from "@/lib/sanity/client";
import {
  applicationBySlugQuery,
  applicationsQuery,
  blogPostBySlugQuery,
  blogPostsQuery,
  faqsQuery,
} from "@/lib/sanity/queries";
import type { ApplicationDocument, BlogPostDocument, FaqDocument } from "@/lib/sanity/types";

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
