import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { ImagePlaceholder } from "@/components/image-placeholder";
import { productDirectoryItems } from "@/lib/product-catalogue";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "GFRP & FRP Products in India",
  description: "Browse Everspan GFRP reinforcement, FRP profiles and construction products. Based in Hubballi (Hubli), Karnataka, with product enquiries from across India.",
  pathname: "/products/",
});

export default function ProductsPage() {
  return (
    <main className="products-directory-page">
      <header className="simple-page-header">
        <div className="container"><h1>GFRP &amp; FRP Products</h1></div>
      </header>
      <section className="container products-directory" aria-label="All products">
        <div className="products-directory-grid">
          {productDirectoryItems.map((product, index) => (
            <Link className="featured-product-card" href={`/products/${product.slug}/`} key={product.slug}>
              <div className="featured-product-image-wrap">
                {product.image ? (
                  <Image src={product.image} alt={product.imageAlt ?? `${product.name} product image`} width={900} height={600} loading="lazy" sizes="(max-width: 620px) 50vw, 25vw" className={`featured-product-image featured-product-photo${product.slug === "ready-plaster" ? " featured-product-photo--contain" : ""}`} />
                ) : (
                  <ImagePlaceholder label={`${product.name} product photograph`} variant={product.variant} className="featured-product-image" />
                )}
                <span className="featured-product-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="featured-product-image-arrow"><ArrowUpRight size={19} /></span>
              </div>
              <div className="featured-product-copy">
                <span className="product-tag">{product.category}</span>
                <h2>{product.name}</h2>
                <span className="featured-product-link">View product <ArrowRight size={16} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
