import { groq } from "next-sanity";

const imageProjection = `{
  "assetId": asset._ref,
  "alt": coalesce(alt, "")
}`;
export const applicationsQuery = groq`*[_type == "application" && defined(slug.current) && defined(coverImage.asset)] | order(displayOrder asc, _createdAt desc) {
  _id,
  title,
  "slug": slug.current,
  category,
  products,
  location,
  projectSize,
  tags,
  specifications[]{label, value},
  cardDescription,
  body,
  "coverImage": coverImage${imageProjection},
  "gallery": gallery[]${imageProjection},
  seoTitle,
  seoDescription,
  _updatedAt
}`;

export const applicationBySlugQuery = groq`*[_type == "application" && slug.current == $slug && defined(coverImage.asset)][0] {
  _id,
  title,
  "slug": slug.current,
  category,
  products,
  location,
  projectSize,
  tags,
  specifications[]{label, value},
  cardDescription,
  body,
  "coverImage": coverImage${imageProjection},
  "gallery": gallery[]${imageProjection},
  seoTitle,
  seoDescription,
  _updatedAt
}`;

export const applicationsByProductQuery = groq`*[_type == "application" && $productSlug in products && defined(slug.current) && defined(coverImage.asset)] | order(displayOrder asc, _createdAt desc) {
  _id,
  title,
  "slug": slug.current,
  category,
  products,
  location,
  projectSize,
  tags,
  specifications[]{label, value},
  cardDescription,
  body,
  "coverImage": coverImage${imageProjection},
  "gallery": gallery[]${imageProjection},
  seoTitle,
  seoDescription,
  _updatedAt
}`;

export const blogPostsQuery = groq`*[_type == "blogPost" && defined(slug.current) && defined(coverImage.asset)] | order(publishedAt desc, _createdAt desc) {
  _id,
  title,
  "slug": slug.current,
  "coverImage": coverImage${imageProjection},
  "socialImage": socialImage${imageProjection},
  excerpt,
  body,
  author,
  category,
  products,
  publishedAt,
  seoTitle,
  seoDescription,
  _updatedAt
}`;

export const blogPostBySlugQuery = groq`*[_type == "blogPost" && slug.current == $slug && defined(coverImage.asset)][0] {
  _id,
  title,
  "slug": slug.current,
  "coverImage": coverImage${imageProjection},
  "socialImage": socialImage${imageProjection},
  excerpt,
  body,
  author,
  category,
  products,
  publishedAt,
  seoTitle,
  seoDescription,
  _updatedAt
}`;

export const faqsQuery = groq`*[_type == "faq"] | order(displayOrder asc, _createdAt asc) {
  _id,
  question,
  answer,
  category,
  products,
  displayOrder
}`;

export const productFaqsQuery = groq`*[_type == "faq" && ($productSlug in products || (!defined(products) && category == $productName))] | order(displayOrder asc, _createdAt asc) {
  _id,
  question,
  answer,
  category,
  products,
  displayOrder
}`;

export const resourcesQuery = groq`*[_type == "resource" && defined(file.asset)] | order(displayOrder asc, publishedAt desc, _createdAt desc) {
  _id,
  title,
  description,
  category,
  publishedAt,
  displayOrder,
  "file": {
    "url": file.asset->url,
    "filename": coalesce(file.asset->originalFilename, title + ".pdf"),
    "mimeType": file.asset->mimeType
  },
  "coverImage": coverImage${imageProjection}
}`;

export const rebarCalculatorSettingsQuery = groq`*[_type == "rebarCalculatorSettings" && _id == "rebarCalculatorSettings"][0] {
  tmtRatePerKg,
  tmtPriceIncludesGst,
  gfrpPriceIncludesGst,
  gstPercentage,
  diameters[]{diameterMm, tmtWeightKgPerMetre, gfrpWeightKgPerMetre, gfrpPricePerMetre, tmtTensileLoadKN, tensileLoadKN},
  gridSpacingOptions[]{label, spacingMm},
  co2 {verified, tmtEmissionFactor, gfrpEmissionFactor, unit}
}`;
