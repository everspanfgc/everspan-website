import type { TypedObject } from "@portabletext/types";

export type SanityImageData = {
  assetId: string;
  alt?: string;
};

export type ProjectSpecification = {
  label: string;
  value: string;
};

export type ApplicationDocument = {
  _id: string;
  title: string;
  slug: string;
  category: string;
  location?: string;
  projectSize?: string;
  tags?: string[];
  specifications?: ProjectSpecification[];
  cardDescription?: string;
  body?: TypedObject[];
  coverImage: SanityImageData;
  gallery?: SanityImageData[];
  seoTitle?: string;
  seoDescription?: string;
  _updatedAt: string;
};

export type BlogPostDocument = {
  _id: string;
  title: string;
  slug: string;
  coverImage: SanityImageData;
  socialImage?: SanityImageData;
  excerpt: string;
  body: TypedObject[];
  author: string;
  category: string;
  publishedAt: string;
  seoTitle?: string;
  seoDescription?: string;
  _updatedAt: string;
};

export type FaqDocument = {
  _id: string;
  question: string;
  answer: TypedObject[];
  category: string;
  displayOrder: number;
};

export type ResourceDocument = {
  _id: string;
  title: string;
  description?: string | null;
  category: string;
  publishedAt?: string | null;
  displayOrder: number;
  file: {
    url: string;
    filename: string;
    mimeType: string;
  };
  coverImage?: SanityImageData | null;
};

export type FlooringCalculatorSettingsDocument = {
  tmt?: {
    pricePerKg?: number | null;
    gstPercentage?: number | null;
    priceIncludesGst?: boolean | null;
    weightOverrides?: Array<{
      diameterMm?: number | null;
      weightKgPerMetre?: number | null;
    }> | null;
  } | null;
  gfrp?: {
    priceIncludesGst?: boolean | null;
    byDiameter?: Array<{
      diameterMm?: number | null;
      weightKgPerMetre?: number | null;
      pricePerMetre?: number | null;
      tensileLoadKN?: number | null;
    }> | null;
    lowerDiameterMapping?: Array<{
      selectedDiameterMm?: number | null;
      lowerDiameterMm?: number | null;
    }> | null;
  } | null;
  gridSpacingOptions?: Array<{
    label?: string | null;
    spacingMm?: number | null;
  }> | null;
  co2?: {
    enabled?: boolean | null;
    tmtEmissionFactor?: number | null;
    gfrpEmissionFactor?: number | null;
    unit?: string | null;
  } | null;
};
