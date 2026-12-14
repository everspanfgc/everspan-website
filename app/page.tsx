import HomePageContent from "@/components/homepage-content";
import type { HomepageBlogHighlight } from "@/components/homepage-blog-highlights";
import { getBlogPosts, getFlooringCalculatorSettings } from "@/lib/sanity/content";
import { sanityImageUrl } from "@/lib/sanity/image";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "GFRP & FRP Products in Hubballi (Hubli)",
  description: "Explore GFRP rebar, mesh, FRP profiles and construction products from Everspan in Hubballi (Hubli), Karnataka. Product enquiries welcome across India.",
  pathname: "/",
});

export default async function HomePage() {
  const [posts, flooringCalculatorSettings] = await Promise.all([
    getBlogPosts(),
    getFlooringCalculatorSettings(),
  ]);
  const blogHighlights: HomepageBlogHighlight[] = posts.slice(0, 3).map((post) => ({
    _id: post._id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    category: post.category,
    publishedAt: post.publishedAt,
    coverImage: {
      alt: post.coverImage.alt || post.title,
      url: sanityImageUrl({ _type: "image", asset: { _ref: post.coverImage.assetId } }, 900),
    },
  }));

  return (
    <HomePageContent
      blogHighlights={blogHighlights}
      flooringCalculatorSettings={flooringCalculatorSettings}
    />
  );
}
