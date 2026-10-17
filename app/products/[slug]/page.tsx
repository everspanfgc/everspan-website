import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CatalogueProductPage } from "@/components/catalogue-product-page";
import { catalogueProducts, getCatalogueProduct } from "@/lib/product-catalogue";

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

  return {
    title: product.name,
    description: `${product.subtitle} Explore Everspan ${product.name} information, applications and catalogue details.`,
  };
}

export default async function CatalogueProductRoute({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getCatalogueProduct(slug);
  if (!product) notFound();

  return <CatalogueProductPage product={product} />;
}
