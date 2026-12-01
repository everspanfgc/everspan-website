import type { Metadata } from "next";
import Image from "next/image";
import { Download, FileText } from "lucide-react";

import { getResources } from "@/lib/sanity/content";
import { sanityImageUrl } from "@/lib/sanity/image";

export const metadata: Metadata = {
  title: "Resources",
  description: "Browse and download Everspan catalogues, product brochures, technical datasheets and company documents.",
  alternates: { canonical: "/resources/" },
  openGraph: {
    title: "Resources | Everspan",
    description: "Browse and download Everspan product and company resources.",
    url: "/resources/",
    type: "website",
  },
};

function downloadUrl(url: string, filename: string) {
  const fileUrl = new URL(url);
  fileUrl.searchParams.set("dl", filename);
  return fileUrl.toString();
}

function formatPublicationDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export default async function ResourcesPage() {
  const resources = await getResources();

  return (
    <main className="resources-page">
      <section className="faq-page-hero resources-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light"><span className="eyebrow-line" /> RESOURCE LIBRARY</p>
          <h1>Resources</h1>
          <p>Browse Everspan catalogues, product brochures, technical datasheets and other useful documents.</p>
        </div>
      </section>
      <section className="container resources-listing" aria-label="Published resources">
        {resources.length ? (
          <div className="resource-grid">
            {resources.map((resource) => {
              const coverImage = resource.coverImage?.assetId
                ? sanityImageUrl({ _type: "image", asset: { _ref: resource.coverImage.assetId } }, 900)
                : null;

              return (
                <article className="resource-card" key={resource._id}>
                  <div className="resource-card-cover">
                    {coverImage ? (
                      <Image
                        src={coverImage}
                        alt={resource.coverImage?.alt || `${resource.title} cover`}
                        width={900}
                        height={560}
                        sizes="(max-width: 620px) 100vw, (max-width: 1050px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="resource-pdf-placeholder" role="img" aria-label="PDF document preview">
                        <span className="resource-pdf-icon"><FileText size={30} aria-hidden="true" /></span>
                        <span>PDF DOCUMENT</span>
                      </div>
                    )}
                  </div>
                  <div className="resource-card-content">
                    <div className="resource-card-meta">
                      <span className="resource-category">{resource.category}</span>
                      {resource.publishedAt ? (
                        <time dateTime={resource.publishedAt}>{formatPublicationDate(resource.publishedAt)}</time>
                      ) : null}
                    </div>
                    <h2>{resource.title}</h2>
                    <p>{resource.description || "A downloadable PDF resource from Everspan."}</p>
                    <a
                      className="resource-download-link"
                      href={downloadUrl(resource.file.url, resource.file.filename)}
                    >
                      <Download size={17} aria-hidden="true" />
                      Download PDF
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="resource-empty-state">
            <span className="resource-empty-icon"><FileText size={30} aria-hidden="true" /></span>
            <p className="eyebrow eyebrow--blue">RESOURCE LIBRARY</p>
            <h2>Resources coming soon</h2>
            <p>Published catalogues, brochures and technical documents will be available here.</p>
          </div>
        )}
      </section>
    </main>
  );
}
