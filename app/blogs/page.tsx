import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { getBlogPosts } from "@/lib/sanity/content";
import { sanityImageUrl } from "@/lib/sanity/image";

export const metadata: Metadata = {
  title: "Insights & Guides",
  description: "Read published product information and application guides from Everspan.",
  alternates: { canonical: "/blogs/" },
};

export default async function BlogIndexPage() {
  const posts = await getBlogPosts();

  return (
    <main className="blog-page">
      <section className="faq-page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light"><span className="eyebrow-line" /> INSIGHTS &amp; GUIDES</p>
          <h1>Information for <span>project teams.</span></h1>
          <p>Explore published product information, material notes and application guidance from Everspan.</p>
        </div>
      </section>
      <section className="container blog-listing" aria-label="Published blog posts">
        {posts.length ? (
          <div className="insight-grid">
            {posts.map((post) => {
              const image = sanityImageUrl({ _type: "image", asset: { _ref: post.coverImage.assetId } }, 900);
              return (
                <article className="insight-card" key={post._id}>
                  <Link href={`/blogs/${post.slug}/`} className="blog-card-link">
                    <div className="blog-card-image">
                      <Image src={image} alt={post.coverImage.alt || post.title} width={900} height={600} sizes="(max-width: 620px) 100vw, (max-width: 860px) 50vw, 33vw" />
                    </div>
                    <div className="insight-card-copy">
                      <div className="insight-meta">
                        <span>{post.category}</span>
                        <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString("en-IN", { dateStyle: "long" })}</time>
                      </div>
                      <h2>{post.title}</h2>
                      <p>{post.excerpt}</p>
                      <span className="insight-arrow" aria-hidden="true">Read article</span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="applications-empty-state">
            <h2>Articles coming soon</h2>
            <p>Published Everspan articles will appear here.</p>
          </div>
        )}
      </section>
    </main>
  );
}
