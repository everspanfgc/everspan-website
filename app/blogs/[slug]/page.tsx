import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PortableTextContent } from "@/components/portable-text-content";
import { JsonLd } from "@/components/json-ld";
import { EMPTY_CMS_ROUTE_SLUG, getBlogPostBySlug, getBlogPosts } from "@/lib/sanity/content";
import { sanityImageUrl } from "@/lib/sanity/image";
import { siteUrl } from "@/lib/sanity/config";
import { createPageMetadata } from "@/lib/seo";

type BlogRouteProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.length
    ? posts.map(({ slug }) => ({ slug }))
    : [{ slug: EMPTY_CMS_ROUTE_SLUG }];
}

export async function generateMetadata({ params }: BlogRouteProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === EMPTY_CMS_ROUTE_SLUG) return { robots: { index: false, follow: false } };
  const post = await getBlogPostBySlug(slug);
  if (!post) return { robots: { index: false, follow: false } };

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const canonical = `/blogs/${post.slug}/`;
  const imageSource = post.socialImage || post.coverImage;
  const image = sanityImageUrl({ _type: "image", asset: { _ref: imageSource.assetId } }, 1200);
  return createPageMetadata({
    title,
    description,
    pathname: canonical,
    image,
    imageAlt: imageSource.alt || post.title,
    type: "article",
    publishedTime: post.publishedAt,
    authors: [post.author],
  });
}

export default async function BlogArticlePage({ params }: BlogRouteProps) {
  const { slug } = await params;
  if (slug === EMPTY_CMS_ROUTE_SLUG) notFound();
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const coverImage = sanityImageUrl({ _type: "image", asset: { _ref: post.coverImage.assetId } }, 1600);
  const socialImageSource = post.socialImage || post.coverImage;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image: sanityImageUrl({ _type: "image", asset: { _ref: socialImageSource.assetId } }, 1200),
    datePublished: post.publishedAt,
    dateModified: post._updatedAt,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: "Everspan", url: siteUrl },
    mainEntityOfPage: `${siteUrl}/blogs/${post.slug}/`,
  };
  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blogs/` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${siteUrl}/blogs/${post.slug}/` },
    ],
  };

  return (
    <main className="blog-article-page">
      <article className="container blog-article">
        <nav className="gfrp-breadcrumb container" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/blogs/">Blog</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{post.title}</li>
          </ol>
        </nav>
        <header className="blog-article-header">
          <p className="eyebrow eyebrow--blue">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="blog-article-excerpt">{post.excerpt}</p>
          <p className="blog-article-byline">
            <span>By {post.author}</span>
            <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString("en-IN", { dateStyle: "long" })}</time>
          </p>
        </header>
        <figure className="blog-article-cover">
          <Image src={coverImage} alt={post.coverImage.alt || post.title} fill priority sizes="(max-width: 900px) 100vw, 1000px" />
        </figure>
        <PortableTextContent value={post.body} />
        <JsonLd data={structuredData} />
        <JsonLd data={breadcrumbStructuredData} />
      </article>
    </main>
  );
}
