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
  products?: string[];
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
  products?: string[];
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
  products?: string[];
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

export type RebarCalculatorSettings = {
  tmtRatePerKg: number;
  tmtPriceIncludesGst: boolean;
  gfrpPriceIncludesGst: boolean;
  gstPercentage: number;
  diameters: Array<{
    diameterMm: number;
    tmtWeightKgPerMetre: number;
    gfrpWeightKgPerMetre: number;
    gfrpPricePerMetre: number;
    tmtTensileLoadKN?: number | null;
    tensileLoadKN?: number | null;
  }>;
  gridSpacingOptions: Array<{ label: string; spacingMm: number }>;
  co2: {
    verified: boolean;
    tmtEmissionFactor?: number | null;
    gfrpEmissionFactor?: number | null;
    unit: "kgCO2ePerKg" | "kgCO2ePerTonne";
  };
};
