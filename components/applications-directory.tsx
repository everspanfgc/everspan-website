import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Ruler, Tag } from "lucide-react";

import { sanityImageUrl } from "@/lib/sanity/image";
import type { ApplicationDocument } from "@/lib/sanity/types";

export function ApplicationsDirectory({ applications }: { applications: ApplicationDocument[] }) {
  return (
    <section className="container applications-directory" aria-label="Application examples">
      <div className="applications-directory-header">
        <div>
          <p className="eyebrow eyebrow--blue">PROJECT GALLERY</p>
          <h2>Application examples</h2>
        </div>
        <p>Explore project applications shared by Everspan. Project details are shown only when provided.</p>
      </div>

      {applications.length ? (
        <div className="applications-directory-grid">
          {applications.map((application, index) => (
            <article className="application-directory-card" key={application._id}>
              <Link
                href={`/applications/${application.slug}/`}
                className="application-directory-link"
                aria-label={`View project: ${application.title}`}
              >
                <div className="application-directory-image-wrap">
                  <Image
                    className="application-directory-image"
                    src={sanityImageUrl({ _type: "image", asset: { _ref: application.coverImage.assetId } }, 960)}
                    alt={application.coverImage.alt || application.title}
                    width={960}
                    height={640}
                    loading="lazy"
                    sizes="(max-width: 620px) 100vw, (max-width: 860px) 50vw, 33vw"
                  />
                  <span className="application-directory-number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="application-directory-copy">
                  <span className="application-directory-category">{application.category}</span>
                  <h3>{application.title}</h3>
                  {(application.location || application.projectSize) && (
                    <div className="application-directory-metadata-row">
                      {application.location && <span><MapPin size={12} />{application.location}</span>}
                      {application.projectSize && <span><Ruler size={12} />{application.projectSize}</span>}
                    </div>
                  )}
                  {application.tags?.length ? (
                    <div className="application-directory-tags" aria-label={`Tags for ${application.title}`}>
                      {application.tags.map((tag) => (
                        <span key={tag} className="application-directory-tag"><Tag size={10} />{tag}</span>
                      ))}
                    </div>
                  ) : null}
                  {application.specifications?.length ? (
                    <ul className="application-directory-specs">
                      {application.specifications.map((specification) => (
                        <li key={`${specification.label}-${specification.value}`}>
                          {specification.label}: {specification.value}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {application.cardDescription && (
                    <p className="application-directory-description">{application.cardDescription}</p>
                  )}
                  <span className="application-directory-action">View project <ArrowRight size={16} /></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="applications-empty-state">
          <span aria-hidden="true"><Ruler size={24} /></span>
          <h3>Project gallery coming soon</h3>
          <p>Approved project photographs and details will appear here when published.</p>
        </div>
      )}

      <p className="applications-directory-note">
        Project information is supplied for general reference. Confirm project-specific product suitability with the project team.
      </p>
    </section>
  );
}
