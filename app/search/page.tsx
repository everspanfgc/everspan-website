import type { Metadata } from "next";
import { Suspense } from "react";

import { SiteSearchResults, type SiteSearchItem } from "@/components/site-search-results";
import { getApplications, getBlogPosts } from "@/lib/sanity/content";

export const metadata: Metadata = {
  title: "Search",
  robots: { index: false, follow: true },
};

export default async function SearchPage() {
  const [applications, posts] = await Promise.all([getApplications(), getBlogPosts()]);
  const searchItems: SiteSearchItem[] = [
    ...applications.map((application) => ({
      id: `application-${application._id}`,
      title: application.title,
      category: "Application",
      description: application.cardDescription || application.seoDescription || "",
      href: `/applications/${application.slug}/`,
    })),
    ...posts.map((post) => ({
      id: `blog-${post._id}`,
      title: post.title,
      category: "Blog",
      description: post.excerpt,
      href: `/blogs/${post.slug}/`,
    })),
  ];

  return (
    <Suspense fallback={<main className="search-page" aria-busy="true" />}>
      <SiteSearchResults items={searchItems} />
    </Suspense>
  );
}
