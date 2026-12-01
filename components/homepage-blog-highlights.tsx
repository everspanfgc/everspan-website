"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    carousel.scrollBy({
      left: direction * carousel.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  if (!posts.length) {
    return <p className="homepage-insights-status">Published articles will appear here.</p>;
  }

  return (
    <div className="homepage-insights-carousel">
      <div className="insight-grid" ref={carouselRef} role="region" aria-roledescription="carousel" aria-label="Featured blog articles" tabIndex={0}>
        {posts.map((post) => (
          <article className="insight-card" key={post._id}>
            <Link href={`/blogs/${post.slug}/`} className="blog-card-link">
              <div className="blog-card-image">
                <Image src={post.coverImage.url} alt={post.coverImage.alt} width={900} height={600} loading="lazy" sizes="(max-width: 620px) 100vw, (max-width: 860px) 50vw, 33vw" />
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
      {posts.length > 1 ? (
        <div className="homepage-insights-controls" role="group" aria-label="Blog slider controls">
          <button type="button" aria-label="Previous blog" onClick={() => scrollCarousel(-1)}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next blog" onClick={() => scrollCarousel(1)}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
