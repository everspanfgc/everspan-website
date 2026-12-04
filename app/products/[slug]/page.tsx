import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CatalogueProductPage } from "@/components/catalogue-product-page";
import { catalogueProducts, getCatalogueProduct } from "@/lib/product-catalogue";
import { createPageMetadata } from "@/lib/seo";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return catalogueProducts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getCatalogueProduct(slug);
  if (!product) return {};

  return createPageMetadata({
    title: `${product.name} in India`,
    description: `${product.name}: ${product.subtitle} Everspan product information from Hubballi (Hubli), Karnataka, India.`,
    pathname: `/products/${product.slug}/`,
    image: product.image,
  });
}

export default async function CatalogueProductRoute({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getCatalogueProduct(slug);
  if (!product) notFound();

  return <CatalogueProductPage product={product} />;
}
