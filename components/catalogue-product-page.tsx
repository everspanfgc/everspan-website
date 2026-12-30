import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";

import { ProductCalculator } from "@/components/product-calculator";
import { ApplicationsDirectory } from "@/components/applications-directory";
import { ProductFaqSection } from "@/components/product-faq-section";
import { ProductFeatureIcon } from "@/components/product-feature-icon";
import { ProductSectionNav } from "@/components/product-section-nav";
import { RequestFreeSample } from "@/components/request-free-sample";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { JsonLd } from "@/components/json-ld";
import { CALCULATOR_PRODUCTS } from "@/lib/product-calculators";
import type { CatalogueProduct } from "@/lib/product-catalogue";
import { siteUrl } from "@/lib/sanity/config";
import { siteConfig } from "@/lib/site-data";
import { getApplicationsByProduct, getProductFaqs } from "@/lib/sanity/content";

const containSlugs = ["concrete-fibers", "frp-jali-bathroom", "ready-plaster", "block-joint"];
const cropSlugs = ["frp-manhole-covers", "frp-mesh-for-plastering", "gfrp-mesh", "gfrp-profile"];
export async function CatalogueProductPage({ product }: { product: CatalogueProduct }) {
  const [applications, faqs] = await Promise.all([
    getApplicationsByProduct(product.slug),
    getProductFaqs(product.slug, product.name),
  ]);
  const { slug, name, tables = [], notes = [] } = product;
  const calculator = CALCULATOR_PRODUCTS.find((item) => item.id === product.calculatorId);
  const hasData = tables.length > 0 || notes.length > 0;
  const heroImageClassName = [
    "gfrp-hero-image",
    containSlugs.includes(slug) && "gfrp-hero-image--contain",
    cropSlugs.includes(slug) && `gfrp-hero-image--${slug}`,
    slug === "ready-plaster" && "gfrp-hero-image--ready-plaster",
  ].filter(Boolean).join(" ");
  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(`Hi Everspan, I am interested in ${name}. Please share product and project details.`)}`;
  const links = [
    ...(calculator ? [{ id: "calculator", label: "Calculator" }] : []),
    { id: "details", label: "Benefits" },
    ...(hasData ? [{ id: "specs", label: "Technical data" }] : []),
    { id: "applications", label: "Applications" },
    { id: "faq", label: "FAQ" },
  ];
  const canonicalUrl = `${siteUrl}/products/${slug}/`;
  const productStructuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    image: new URL(product.image, siteUrl).toString(),
    description: product.description,
    category: product.eyebrow,
    brand: { "@type": "Brand", name: "Everspan" },
  };
  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Products", item: `${siteUrl}/products/` },
      { "@type": "ListItem", position: 3, name, item: canonicalUrl },
    ],
  };

  return (
    <main className="gfrp-rebar-page catalogue-product-page">
      <nav className="gfrp-breadcrumb container" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/products/">Products</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{name}</li>
        </ol>
      </nav>

      <section className="gfrp-hero catalogue-hero">
        <div className="container gfrp-hero-grid">
          <div className="gfrp-hero-copy">
            <p className="eyebrow eyebrow--blue"><span className="eyebrow-line" /> {product.eyebrow}</p>
            <h1>{name}</h1>
            <p className="catalogue-hero-subtitle">{product.subtitle}</p>
            <p className="gfrp-lead">{product.description}</p>
            <div className="catalogue-hero-actions">
              <a className="button button--primary" href="#quote">Discuss your project <ArrowRight size={17} /></a>
              <a className="button button--outline" href={whatsappHref} target="_blank" rel="noreferrer"><WhatsAppIcon size={18} /> WhatsApp us</a>
            </div>
          </div>
          <div className="gfrp-hero-media catalogue-hero-media">
            <div className={heroImageClassName}>
              <Image src={product.image} alt={product.imageAlt} fill priority fetchPriority="high" sizes="(max-width: 800px) 100vw, 52vw" />
            </div>
            <span className="gfrp-image-caption">{name}</span>
          </div>
        </div>
      </section>

      <section className="catalogue-highlight-band" aria-label="Product highlights">
        <ul className="container catalogue-highlight-grid pp-highlights">
          {product.highlights.map((highlight) => (
            <li className="catalogue-highlight" key={highlight}><ProductFeatureIcon label={highlight} size={18} /><strong>{highlight}</strong></li>
          ))}
        </ul>
      </section>

      <ProductSectionNav name={name} links={links} />

      {calculator && (
        <section className="calculator-section gfrp-calculator-section" id="calculator" aria-labelledby={`${slug}-calculator`}>
          <div className="container calculator-section-inner">
            <div className="calculator-section-intro">
              <div className="eyebrow eyebrow--light"><span className="eyebrow-line" /> PROJECT PLANNING</div>
              <h2 id={`${slug}-calculator`}>{name} <span>calculator.</span></h2>
              <p>Enter project details to view an illustrative quantity preview.</p>
            </div>
            <div className="gfrp-calculator-wrap">
              <ProductCalculator product={calculator} />
            </div>
            <p className="calculator-global-disclaimer">
              <strong>Preview disclaimer:</strong> Illustrative dosage preview only. Final application-specific dosage and fibre selection need to be configured.
            </p>
          </div>
        </section>
      )}

      <section className="gfrp-section" id="details" aria-labelledby={`${slug}-benefits`}>
        <div className="container">
          <div className="gfrp-section-heading">
            <p className="eyebrow eyebrow--blue">PRODUCT DETAILS</p>
            <h2 id={`${slug}-benefits`}>Designed for <span>project requirements.</span></h2>
          </div>
          <ul className="gfrp-benefit-grid catalogue-benefit-grid">
            {product.benefits.map((benefit) => {
              return (
                <li className="gfrp-benefit-card" key={benefit.title}>
                  <span className="gfrp-benefit-check"><ProductFeatureIcon label={benefit.title} icon={benefit.icon} /></span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {hasData && (
        <section className="gfrp-specs-section" id="specs" aria-labelledby={`${slug}-specs`}>
          <div className="container">
            <div className="gfrp-section-heading">
              <p className="eyebrow eyebrow--blue">PRODUCT INFORMATION</p>
              <h2 id={`${slug}-specs`}>Technical data</h2>
            </div>
            <div className="catalogue-tables-grid">
              {tables.map((table) => (
                <div className="catalogue-table-block" key={table.title}>
                  <h3>{table.title}</h3>
                  <div className="gfrp-table-scroll" role="region" aria-label={table.title} tabIndex={0}>
                    <table className={`gfrp-size-table${table.columns.length < 3 ? " pp-table-narrow" : ""}`}>
                      <thead><tr>{table.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
                      <tbody>
                        {table.rows.map((row, rowIndex) => (
                          <tr key={rowIndex}>
                            {row.map((cell, cellIndex) => cellIndex === 0
                              ? <th scope="row" key={cellIndex}>{cell}</th>
                              : <td key={cellIndex}>{cell}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
            {notes.length > 0 && <div className="catalogue-notes">{notes.map((note) => <p key={note}>{note}</p>)}</div>}
          </div>
        </section>
      )}

      <section className="gfrp-section catalogue-applications" id="applications" aria-labelledby={`${slug}-applications`}>
        <div className="container">
          <div className="gfrp-section-heading">
            <h2 id={`${slug}-applications`}>{name} applications</h2>
          </div>
          <ApplicationsDirectory applications={applications} />
        </div>
      </section>

      <section className="gfrp-quote-section" id="quote" aria-labelledby={`${slug}-quote-heading`}>
        <div className="container gfrp-quote-panel">
          <div className="gfrp-quote-copy">
            <p className="eyebrow eyebrow--light">TALK TO OUR TEAM</p>
            <h2 id={`${slug}-quote-heading`}>Discuss your {name} requirement.</h2>
            <p>Contact Everspan to discuss your project requirements and request a quote.</p>
          </div>
          <div className="gfrp-quote-actions">
            <a className="button button--white" href={whatsappHref} target="_blank" rel="noreferrer"><WhatsAppIcon size={19} /> Ask about this product on WhatsApp</a>
            <Link className="button button--white" href="/get-a-quote/"><Mail size={17} /> Request a quote</Link>
            <RequestFreeSample productName={name} />
            <a href={`tel:${siteConfig.phone}`}><Phone size={16} /> {siteConfig.phoneDisplay}</a>
          </div>
        </div>
      </section>

      <div id="faq"><ProductFaqSection productName={name} faqs={faqs} /></div>
      <JsonLd data={productStructuredData} />
      <JsonLd data={breadcrumbStructuredData} />
    </main>
  );
}
