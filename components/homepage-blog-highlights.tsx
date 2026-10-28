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
    <div className="insight-grid">
      {posts.map((post) => (
        <article className="insight-card" key={post._id}>
          <Link href={`/blogs/${post.slug}/`} className="blog-card-link">
            <div className="blog-card-image">
              <Image src={post.coverImage.url} alt={post.coverImage.alt} width={900} height={600} sizes="(max-width: 620px) 100vw, (max-width: 860px) 50vw, 33vw" />
            </div>
            <div className="insight-card-copy">
              <div className="insight-meta">
                <span>{post.category}</span>
                <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString("en-IN", { dateStyle: "long" })}</time>
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <span className="insight-arrow" aria-hidden="true">Read article</span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
