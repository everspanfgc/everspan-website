import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Mail, Phone } from "lucide-react";

import { ProductCalculator } from "@/components/product-calculator";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { JsonLd } from "@/components/json-ld";
import { CALCULATOR_PRODUCTS } from "@/lib/product-calculators";
import type { CatalogueProduct } from "@/lib/product-catalogue";
import { siteUrl } from "@/lib/sanity/config";
import { siteConfig } from "@/lib/site-data";

export function CatalogueProductPage({ product }: { product: CatalogueProduct }) {
  const canonicalUrl = `${siteUrl}/products/${product.slug}/`;
  const productStructuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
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
      { "@type": "ListItem", position: 3, name: product.name, item: canonicalUrl },
    ],
  };
  const calculator = product.calculatorId
    ? CALCULATOR_PRODUCTS.find((item) => item.id === product.calculatorId)
    : undefined;
  const containHeroImage = [
    "concrete-fibers",
    "frp-jali-bathroom",
    "crack-control-fibres",
    "ready-plaster",
    "block-joint",
  ].includes(product.slug);
  const cropHeroImage = [
    "frp-manhole-covers",
    "frp-mesh-for-plastering",
    "gfrp-mesh",
    "gfrp-profile",
  ].includes(product.slug);
  const heroImageClassName = `gfrp-hero-image${containHeroImage ? " gfrp-hero-image--contain" : ""}${cropHeroImage ? ` gfrp-hero-image--${product.slug}` : ""}${product.slug === "ready-plaster" ? " gfrp-hero-image--ready-plaster" : ""}`;
  const whatsappMessage = `Hi Everspan, I am interested in ${product.name}. Please share product and project details.`;
  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <main className="gfrp-rebar-page catalogue-product-page">
      <nav className="gfrp-breadcrumb container" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/#products">Products</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <section className="gfrp-hero catalogue-hero">
        <div className="container gfrp-hero-grid">
          <div className="gfrp-hero-copy">
            <p className="eyebrow eyebrow--blue"><span className="eyebrow-line" /> {product.eyebrow}</p>
            <h1>{product.name}</h1>
            <p className="catalogue-hero-subtitle">{product.subtitle}</p>
            <p className="gfrp-lead">{product.description}</p>
            <ul className="gfrp-hero-benefits" aria-label="Product highlights">
              {product.highlights.map((highlight) => (
                <li key={highlight}><Check size={17} /> {highlight}</li>
              ))}
            </ul>
            <div className="catalogue-hero-actions">
              <a className="button button--primary" href="#quote">Discuss your project <ArrowRight size={17} /></a>
              {calculator && <a className="button button--outline" href="#calculator">Try the calculator <ArrowRight size={17} /></a>}
            </div>
          </div>
          <div className="gfrp-hero-media catalogue-hero-media">
            <div className={heroImageClassName}>
              <Image src={product.image} alt={product.imageAlt} fill priority fetchPriority="high" sizes="(max-width: 800px) 100vw, 52vw" />
            </div>
            <span className="gfrp-image-caption">{product.name}</span>
          </div>
        </div>
      </section>

      <section className="catalogue-highlight-band" aria-label="Product highlights">
        <div className="container catalogue-highlight-grid">
          {product.highlights.map((highlight, index) => (
            <div className="catalogue-highlight" key={highlight}>
              <span aria-hidden="true">0{index + 1}</span>
              <strong>{highlight}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="gfrp-section" aria-labelledby={`${product.slug}-benefits`}>
        <div className="container">
          <div className="gfrp-section-heading">
            <p className="eyebrow eyebrow--blue">PRODUCT DETAILS</p>
            <h2 id={`${product.slug}-benefits`}>Designed for <span>project requirements.</span></h2>
          </div>
          <ul className="gfrp-benefit-grid catalogue-benefit-grid">
            {product.benefits.map((benefit) => (
              <li className="gfrp-benefit-card" key={benefit.title}>
                <span className="gfrp-benefit-check" aria-hidden="true"><Check size={19} /></span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {product.tables && (
        <section className="gfrp-specs-section catalogue-specs-section" aria-label="Product specifications">
          <div className="container catalogue-tables-grid">
            {product.tables.map((table) => (
              <div className="catalogue-table-block" key={table.title}>
                <div className="gfrp-section-heading">
                  <p className="eyebrow eyebrow--blue">PRODUCT INFORMATION</p>
                  <h2>{table.title}</h2>
                </div>
                <div className="gfrp-table-scroll" role="region" aria-label={table.title} tabIndex={0}>
                  <table className="gfrp-size-table">
                    <thead>
                      <tr>{table.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr>
                    </thead>
                    <tbody>
                      {table.rows.map((row, rowIndex) => (
                        <tr key={`${table.title}-${rowIndex}`}>
                          {row.map((value, cellIndex) => (
                            cellIndex === 0
                              ? <th scope="row" key={`${rowIndex}-${cellIndex}`}>{value}</th>
                              : <td key={`${rowIndex}-${cellIndex}`}>{value}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
          {product.notes && (
            <div className="container catalogue-notes">
              {product.notes.map((note) => <p key={note}>{note}</p>)}
            </div>
          )}
        </section>
      )}

      {product.productSheet && (
        <section className="gfrp-section catalogue-product-sheet-section" aria-labelledby={`${product.slug}-sheet-heading`}>
          <div className="container">
            <div className="gfrp-section-heading">
              <p className="eyebrow eyebrow--blue">SUPPLIED PRODUCT INFORMATION</p>
              <h2 id={`${product.slug}-sheet-heading`}>Product <span>sheet.</span></h2>
            </div>
            <a className="catalogue-product-sheet" href={product.productSheet.image} target="_blank" rel="noreferrer">
              <Image
                src={product.productSheet.image}
                alt={product.productSheet.alt}
                width={product.productSheet.width}
                height={product.productSheet.height}
                loading="lazy"
                sizes="(max-width: 800px) 100vw, 900px"
              />
              <span>Open full-size product sheet <ArrowUpRight size={16} /></span>
            </a>
          </div>
        </section>
      )}

      <section className="gfrp-section catalogue-applications" aria-labelledby={`${product.slug}-applications`}>
        <div className="container">
          <div className="gfrp-section-heading">
            <p className="eyebrow eyebrow--blue">APPLICATIONS</p>
            <h2 id={`${product.slug}-applications`}>Where it can <span>be used.</span></h2>
          </div>
          <ul className="gfrp-application-list">
            {product.applications.map((application) => <li key={application}>{application}</li>)}
          </ul>
        </div>
      </section>

      {calculator && (
        <section className="calculator-section gfrp-calculator-section" id="calculator" aria-labelledby={`${product.slug}-calculator`}>
          <div className="container calculator-section-inner">
            <div className="calculator-section-intro">
              <div className="eyebrow eyebrow--light"><span className="eyebrow-line" /> PROJECT PLANNING</div>
              <h2 id={`${product.slug}-calculator`}>{product.name} <span>calculator.</span></h2>
              <p>Enter project details to view an illustrative quantity preview.</p>
            </div>
            <div className="gfrp-calculator-wrap">
              <ProductCalculator product={calculator} />
            </div>
            <p className="calculator-global-disclaimer">
              <strong>Preview disclaimer:</strong> Quantity previews only multiply the project inputs entered above. Any displayed cost comparison uses illustrative demo rates only; it is not a quote or approved savings estimate. These calculations are not engineering advice or approved dosage recommendations. Confirm specifications and dosage with the project design and product guidance.
            </p>
          </div>
        </section>
      )}

      <section className="catalogue-faq-cta" aria-labelledby={`${product.slug}-faq-heading`}>
        <div className="container catalogue-faq-panel">
          <div>
            <p className="eyebrow eyebrow--blue">NEED MORE INFORMATION?</p>
            <h2 id={`${product.slug}-faq-heading`}>Questions about {product.name}?</h2>
            <p>Contact Everspan for product-specific information and project requirements.</p>
          </div>
          <Link href="/contact/" className="button button--outline">
            Ask Everspan <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <section className="gfrp-quote-section" id="quote" aria-labelledby={`${product.slug}-quote-heading`}>
        <div className="container gfrp-quote-panel">
          <div className="gfrp-quote-copy">
            <p className="eyebrow eyebrow--light">TALK TO OUR TEAM</p>
            <h2 id={`${product.slug}-quote-heading`}>Discuss your {product.name} requirement.</h2>
            <p>Contact Everspan to discuss your project requirements and request a quote.</p>
          </div>
          <div className="gfrp-quote-actions">
            <a className="button button--white" href={whatsappHref} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={19} /> Ask about this product on WhatsApp
            </a>
            <a className="button button--white" href="/contact/">
              <Mail size={17} /> Request a quote <ArrowUpRight size={16} />
            </a>
            <a href={`tel:${siteConfig.phone}`}><Phone size={16} /> {siteConfig.phoneDisplay}</a>
          </div>
        </div>
      </section>
      <JsonLd data={productStructuredData} />
      <JsonLd data={breadcrumbStructuredData} />
    </main>
  );
}
