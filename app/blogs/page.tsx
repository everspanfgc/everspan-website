import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";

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
        <div className="container"><h1>Blog</h1></div>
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
                    <span className="blog-card-cta">
                      <span className="blog-card-cta-title">{post.title}</span>
                      <span className="blog-card-cta-arrow"><ArrowUpRight size={20} /></span>
                    </span>
                    <div className="insight-card-copy">
                      <div className="insight-meta">
                        <span>{post.author}</span>
                        <Star size={12} aria-hidden="true" />
                        <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</time>
                      </div>
                      <h2>{post.title}</h2>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="applications-empty-state"><h2>Articles coming soon</h2></div>
        )}
      </section>
    </main>
  );
}
