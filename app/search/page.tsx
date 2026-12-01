import { Suspense } from "react";

import { SiteSearchResults, type SiteSearchItem } from "@/components/site-search-results";
import { getApplications, getBlogPosts } from "@/lib/sanity/content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Search",
  description: "Search Everspan products, construction applications and resources.",
  pathname: "/search/",
  noIndex: true,
});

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
    <Suspense
      fallback={
        <main className="search-page" aria-busy="true">
          <section className="faq-page-hero">
            <div className="container">
              <p className="eyebrow eyebrow--light"><span className="eyebrow-line" /> SITE SEARCH</p>
              <h1>Search <span>Everspan.</span></h1>
              <p>Find published project applications and articles.</p>
            </div>
          </section>
        </main>
      }
    >
      <SiteSearchResults items={searchItems} />
    </Suspense>
  );
}
