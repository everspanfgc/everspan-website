import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Ruler } from "lucide-react";

import { PortableTextContent } from "@/components/portable-text-content";
import { EMPTY_CMS_ROUTE_SLUG, getApplicationBySlug, getApplications } from "@/lib/sanity/content";
import { sanityImageUrl } from "@/lib/sanity/image";
import { siteUrl } from "@/lib/sanity/config";

type ApplicationRouteProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const applications = await getApplications();
  return applications.length
    ? applications.map(({ slug }) => ({ slug }))
    : [{ slug: EMPTY_CMS_ROUTE_SLUG }];
}

export async function generateMetadata({ params }: ApplicationRouteProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === EMPTY_CMS_ROUTE_SLUG) return { robots: { index: false, follow: false } };
  const application = await getApplicationBySlug(slug);
  if (!application) return { robots: { index: false, follow: false } };

  const title = application.seoTitle || application.title;
  const description = application.seoDescription || application.cardDescription || `${application.title} application example from Everspan.`;
  const canonical = `/applications/${application.slug}/`;
  const image = sanityImageUrl(
    { _type: "image", asset: { _ref: application.coverImage.assetId } },
    1200,
  );

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      images: [{ url: image, alt: application.coverImage.alt || application.title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ApplicationDetailPage({ params }: ApplicationRouteProps) {
  const { slug } = await params;
  if (slug === EMPTY_CMS_ROUTE_SLUG) notFound();
  const application = await getApplicationBySlug(slug);
  if (!application) notFound();

  const image = sanityImageUrl(
    { _type: "image", asset: { _ref: application.coverImage.assetId } },
    1600,
  );
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: application.title,
    description: application.cardDescription || application.seoDescription,
    image,
    url: `${siteUrl}/applications/${application.slug}/`,
  };

  return (
    <main className="application-detail-page">
      <article className="container application-detail">
        <Link className="application-detail-back" href="/applications/"><ArrowLeft size={16} /> All applications</Link>
        <p className="eyebrow eyebrow--blue">{application.category}</p>
        <h1>{application.title}</h1>
        <div className="application-detail-meta">
          {application.location && <span><MapPin size={15} />{application.location}</span>}
          {application.projectSize && <span><Ruler size={15} />{application.projectSize}</span>}
        </div>
        <figure className="application-detail-cover">
          <Image
            src={image}
            alt={application.coverImage.alt || application.title}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 1100px"
          />
        </figure>
        {application.tags?.length ? (
          <div className="application-detail-tags">
            {application.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        ) : null}
        {application.cardDescription && <p className="application-detail-summary">{application.cardDescription}</p>}
        {application.specifications?.length ? (
          <dl className="application-detail-specs">
            {application.specifications.map((specification) => (
              <div key={`${specification.label}-${specification.value}`}>
                <dt>{specification.label}</dt><dd>{specification.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <PortableTextContent value={application.body} />
        {application.gallery?.length ? (
          <section className="application-detail-gallery" aria-label="More project photographs">
            {application.gallery.map((photo, index) => (
              <figure key={`${photo.assetId}-${index}`}>
                <Image
                  src={sanityImageUrl({ _type: "image", asset: { _ref: photo.assetId } }, 1000)}
                  alt={photo.alt || `${application.title} project photograph ${index + 1}`}
                  width={1000}
                  height={700}
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
              </figure>
            ))}
          </section>
        ) : null}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      </article>
    </main>
  );
}
