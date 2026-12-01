import type { Metadata } from "next";

import { siteUrl } from "@/lib/sanity/config";

const defaultSocialImage = `${siteUrl}/images/everspan-logo.png`;
const maximumTitleLength = 60;
const maximumDescriptionLength = 155;

function truncateText(value: string, maximumLength: number) {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= maximumLength) return normalized;

  const truncated = normalized.slice(0, maximumLength - 1);
  const lastSpace = truncated.lastIndexOf(" ");
  return `${truncated.slice(0, lastSpace > 0 ? lastSpace : truncated.length).trimEnd()}…`;
}

function formatTitle(value: string) {
  const brandSuffix = " | Everspan";
  const normalized = value.replace(/\s+/g, " ").trim();
  const titleWithoutBrandSuffix = normalized.replace(/\s*\|\s*Everspan$/i, "");
  return `${truncateText(titleWithoutBrandSuffix, maximumTitleLength - brandSuffix.length)}${brandSuffix}`;
}

function canonicalUrl(pathname: string) {
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const withTrailingSlash = normalizedPath.endsWith("/") ? normalizedPath : `${normalizedPath}/`;
  return `${siteUrl}${withTrailingSlash}`;
}

type PageMetadataOptions = {
  title: string;
  description: string;
  pathname: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  pathname,
  image,
  imageAlt = "Everspan GFRP and FRP construction products",
  type = "website",
  publishedTime,
  authors,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const absoluteTitle = formatTitle(title);
  const pageDescription = truncateText(description, maximumDescriptionLength);
  const url = canonicalUrl(pathname);
  const socialImage = image ? new URL(image, siteUrl).toString() : defaultSocialImage;
  const openGraph = type === "article"
    ? {
        type,
        locale: "en_IN",
        siteName: "Everspan",
        title: absoluteTitle,
        description: pageDescription,
        url,
        publishedTime,
        authors,
        images: [{ url: socialImage, alt: imageAlt }],
      }
    : {
        type,
        locale: "en_IN",
        siteName: "Everspan",
        title: absoluteTitle,
        description: pageDescription,
        url,
        images: [{ url: socialImage, alt: imageAlt }],
      };

  return {
    title: { absolute: absoluteTitle },
    description: pageDescription,
    alternates: { canonical: url },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle,
      description: pageDescription,
      images: [socialImage],
    },
    robots: noIndex ? { index: false, follow: true } : { index: true, follow: true },
  };
}
