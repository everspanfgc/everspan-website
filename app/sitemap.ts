import type { MetadataRoute } from "next";

import { getApplications, getBlogPosts } from "@/lib/sanity/content";
import { siteUrl } from "@/lib/sanity/config";
import { catalogueProducts } from "@/lib/product-catalogue";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [applications, blogPosts] = await Promise.all([getApplications(), getBlogPosts()]);
  const generatedAt = new Date();
  const staticPageDetails: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/about/`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/products/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/resources/`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/applications/`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blogs/`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/faqs/`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/contact/`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${siteUrl}/products/gfrp-rebar/`, changeFrequency: "monthly", priority: 0.7 },
    ...catalogueProducts.map(({ slug }) => ({ url: `${siteUrl}/products/${slug}/`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
  const staticPages = staticPageDetails.map((page) => ({ ...page, lastModified: generatedAt }));

  return [
    ...staticPages,
    ...applications.map(({ slug, _updatedAt }) => ({
      url: `${siteUrl}/applications/${slug}/`,
      lastModified: _updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...blogPosts.map(({ slug, _updatedAt }) => ({
      url: `${siteUrl}/blogs/${slug}/`,
      lastModified: _updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
