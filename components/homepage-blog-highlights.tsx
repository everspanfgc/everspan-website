"use client";

import Image from "next/image";
import Link from "next/link";

export type HomepageBlogHighlight = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  coverImage: { alt: string; url: string };
};

export function HomepageBlogHighlights({ posts }: { posts: HomepageBlogHighlight[] }) {
  if (!posts.length) {
    return <p className="homepage-insights-status">Published articles will appear here.</p>;
  }

  return (
    <div className="homepage-insights-carousel">
      <div className="insight-grid">
        {posts.map((post) => (
          <article className="featured-product-card homepage-blog-card" key={post._id}>
            <Link href={`/blogs/${post.slug}/`} className="blog-card-link">
              <div className="featured-product-image-wrap blog-card-image">
                <Image className="featured-product-image" src={post.coverImage.url} alt={post.coverImage.alt} width={900} height={600} loading="lazy" sizes="(max-width: 620px) 50vw, (max-width: 860px) 50vw, 25vw" />
              </div>
              <div className="featured-product-copy homepage-blog-card-copy">
                <div className="insight-meta">
                  <span>{post.category}</span>
                  <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString("en-IN", { dateStyle: "long" })}</time>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="featured-product-link">Read article</span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
