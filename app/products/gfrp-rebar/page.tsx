import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { GfrpRebarHeroImage } from "@/components/gfrp-rebar-hero-image";
import { ProductCalculator } from "@/components/product-calculator";
import { ApplicationsDirectory } from "@/components/applications-directory";
import { ProductFaqSection } from "@/components/product-faq-section";
import { ProductFeatureIcon } from "@/components/product-feature-icon";
import { ProductSectionNav } from "@/components/product-section-nav";
import { RequestFreeSample } from "@/components/request-free-sample";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { siteConfig } from "@/lib/site-data";
import { siteUrl } from "@/lib/sanity/config";
import { getApplicationsByProduct, getProductFaqs, getRebarCalculatorSettings } from "@/lib/sanity/content";
import { createPageMetadata } from "@/lib/seo";
import { REBAR_CALCULATOR } from "@/lib/product-calculators";
import { productPortfolioImages } from "@/lib/product-catalogue";

export const metadata = createPageMetadata({
  title: "GFRP Rebar in India",
  description: "Explore GFRP rebar product information and an illustrative calculator from Everspan in Hubballi (Hubli), Karnataka, India.",
  pathname: "/products/gfrp-rebar/",
  image: productPortfolioImages["gfrp-rebar"],
});

const rebarSizes = [
  { diameter: 6, strength: 1100, load: 31.10 },
  { diameter: 8, strength: 1100, load: 55.29 },
  { diameter: 10, strength: 1100, load: 86.39 },
  { diameter: 12, strength: 1100, load: 124.41 },
  { diameter: 14, strength: 1100, load: 169.33 },
  { diameter: 16, strength: 1100, load: 221.17 },
  { diameter: 18, strength: 1100, load: 279.92 },
  { diameter: 20, strength: 1100, load: 345.58 },
  { diameter: 22, strength: 1100, load: 418.15 },
  { diameter: 25, strength: 1100, load: 539.96 },
  { diameter: 32, strength: 1100, load: 884.67 },
  { diameter: 34, strength: 1100, load: 998.71 },
];

const benefits = [
  { title: "Corrosion resistant", detail: "A non-corrosive alternative to steel for concrete reinforcement." },
  { title: "High strength", detail: "Tensile strength: 1100 MPa." },
  { title: "Lightweight", detail: "Approximately 4x lighter than steel." },
  { title: "Long service life", detail: "A durable reinforcement option for concrete applications." },
  { title: "Non-conductive", detail: "Non-conductive reinforcement material." },
  { title: "Easy handling", detail: "Lightweight material for easier handling." },
];

export default async function GfrpRebarPage() {
  const [rebarSettings, applicationsByProduct, faqs] = await Promise.all([
    getRebarCalculatorSettings(),
    getApplicationsByProduct("gfrp-rebar"),
    getProductFaqs("gfrp-rebar", "GFRP Rebar"),
  ]);
  const productStructuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "GFRP Rebar",
    image: `${siteUrl}${productPortfolioImages["gfrp-rebar"]}`,
    description: "GFRP rebar for concrete reinforcement. Everspan product information, applications, sizes and an illustrative quantity calculator.",
    category: "Concrete reinforcement",
    brand: { "@type": "Brand", name: "Everspan" },
  };
  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Products", item: `${siteUrl}/products/` },
      { "@type": "ListItem", position: 3, name: "GFRP Rebar", item: `${siteUrl}/products/gfrp-rebar/` },
    ],
  };

  return (
    <main className="gfrp-rebar-page">
      <nav className="gfrp-breadcrumb container" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/#products">Products</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">GFRP Rebar</li>
        </ol>
      </nav>

      <section className="gfrp-hero">
        <div className="container gfrp-hero-grid">
          <div className="gfrp-hero-copy">
            <p className="eyebrow eyebrow--blue"><span className="eyebrow-line" /> CONCRETE REINFORCEMENT</p>
            <h1>GFRP <span>Rebar</span></h1>
            <p className="gfrp-lead">
              Manufactured with high quality Owens Corning ECR class fibre and advanced 4-part resin system, GFRP rebar offers a strong, durable and non-corrosive alternative to steel for concrete reinforcement.
            </p>
            <ul className="gfrp-hero-benefits" aria-label="Product highlights">
              <li><ProductFeatureIcon label="Corrosion resistant" size={17} /> Corrosion resistant</li>
              <li><ProductFeatureIcon label="High strength" size={17} /> High strength</li>
              <li><ProductFeatureIcon label="Lightweight" size={17} /> Lightweight</li>
            </ul>
            <div className="catalogue-hero-actions">
              <a className="button button--primary" href="/get-a-quote/">
                Request a quote <ArrowRight size={17} />
              </a>
              <RequestFreeSample productName="GFRP Rebar" />
            </div>
          </div>
          <div className="gfrp-hero-media">
            <div className="gfrp-hero-image">
              <GfrpRebarHeroImage src={productPortfolioImages["gfrp-rebar"]} />
            </div>
            <span className="gfrp-image-caption">GFRP Rebar</span>
          </div>
        </div>
      </section>

      <section className="catalogue-highlight-band" aria-label="GFRP Rebar at a glance">
        <div className="container catalogue-highlight-grid">
          <div className="catalogue-highlight"><span>01</span><strong>1100 MPa tensile strength</strong></div>
          <div className="catalogue-highlight"><span>02</span><strong>Approx. 1.9 g/cm³ density</strong></div>
          <div className="catalogue-highlight"><span>03</span><strong>Approx. 4× lighter than steel</strong></div>
          <div className="catalogue-highlight"><span>04</span><strong>100 metre coils</strong></div>
        </div>
      </section>

      <ProductSectionNav name="GFRP Rebar" links={[
        { id: "calculator", label: "Calculator" },
        { id: "gfrp-sizes-heading", label: "Sizes" },
        { id: "gfrp-applications-heading", label: "Applications" },
        { id: "faq", label: "FAQ" },
      ]} />

      <section className="calculator-section gfrp-calculator-section" id="calculator" aria-labelledby="gfrp-calculator-heading">
        <div className="container calculator-section-inner">
          <div className="calculator-section-intro">
            <div className="eyebrow eyebrow--light"><span className="eyebrow-line" /> PROJECT PLANNING</div>
            <h2 id="gfrp-calculator-heading">GFRP Rebar <span>Calculator.</span></h2>
            <p>Compare indicative TMT steel, same-diameter Shinestar GFRP and lower-diameter GFRP flooring estimates.</p>
          </div>
          <div className="gfrp-calculator-wrap">
            <ProductCalculator product={REBAR_CALCULATOR} rebarSettings={rebarSettings} />
          </div>
          <p className="calculator-global-disclaimer">
            Calculations are indicative estimates based on the selected grid spacing and material specifications. Actual quantities may vary depending on structural design, site conditions, laps, wastage and cover requirements. Final reinforcement selection must be approved by a qualified structural engineer.
          </p>
        </div>
      </section>

      <section className="gfrp-section" aria-labelledby="gfrp-benefits-heading">
        <div className="container">
          <div className="gfrp-section-heading">
            <p className="eyebrow eyebrow--blue">PRODUCT BENEFITS</p>
            <h2 id="gfrp-benefits-heading">Reinforcement for <span>concrete projects.</span></h2>
          </div>
          <ul className="gfrp-benefit-grid">
            {benefits.map((benefit) => (
              <li className="gfrp-benefit-card" key={benefit.title}>
                <span className="gfrp-benefit-check"><ProductFeatureIcon label={benefit.title} /></span>
                <h3>{benefit.title}</h3>
                <p>{benefit.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="gfrp-specs-section" aria-labelledby="gfrp-specs-heading">
        <div className="container">
          <div className="gfrp-section-heading">
            <p className="eyebrow eyebrow--blue">TECHNICAL PROPERTIES</p>
            <h2 id="gfrp-specs-heading">Key product <span>properties.</span></h2>
          </div>
          <dl className="gfrp-property-grid">
            <div className="gfrp-property-card">
              <dt>Tensile strength</dt>
              <dd>1100 <span>MPa</span></dd>
            </div>
            <div className="gfrp-property-card">
              <dt>Density</dt>
              <dd>Approximately 1.9 <span>g/cm³</span></dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="gfrp-section" aria-labelledby="gfrp-sizes-heading">
        <div className="container">
          <div className="gfrp-section-heading">
            <p className="eyebrow eyebrow--blue">SIZE & STRENGTH</p>
            <h2 id="gfrp-sizes-heading">Available <span>sizes.</span></h2>
          </div>
          <div className="gfrp-table-scroll" role="region" aria-label="GFRP rebar size and strength values" tabIndex={0}>
            <table className="gfrp-size-table">
              <caption>Diameter, tensile strength and ultimate tensile load values for GFRP rebar.</caption>
              <thead>
                <tr>
                  <th scope="col">Diameter</th>
                  <th scope="col">Tensile strength</th>
                  <th scope="col">Ultimate tensile load</th>
                </tr>
              </thead>
              <tbody>
                {rebarSizes.map((row) => (
                  <tr key={row.diameter}>
                    <th scope="row">{row.diameter} mm</th>
                    <td>{row.strength} MPa</td>
                    <td>{row.load.toFixed(2)} kN</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* TODO: Ask the client to confirm the ambiguous second "25" diameter row (677.33 kN) before publishing. */}
        </div>
      </section>

      <section className="gfrp-supply-section" aria-labelledby="gfrp-supply-heading">
        <div className="container gfrp-supply-grid">
          <div>
            <p className="eyebrow eyebrow--blue">STANDARD SUPPLY</p>
            <h2 id="gfrp-supply-heading">Supply options for <span>your project.</span></h2>
          </div>
          <ul className="gfrp-supply-list">
            <li><ProductFeatureIcon label="100 metre coils" /><span>100 metre coils</span></li>
            <li><ProductFeatureIcon label="Custom-length straight bars as required" /><span>Custom-length straight bars as required</span></li>
          </ul>
        </div>
      </section>

      <section className="gfrp-section" aria-labelledby="gfrp-applications-heading">
        <div className="container">
          <div className="gfrp-section-heading">
            <h2 id="gfrp-applications-heading">GFRP Rebar Application</h2>
          </div>
          <ApplicationsDirectory applications={applicationsByProduct} />
        </div>
      </section>

      <section className="gfrp-quote-section" id="quote" aria-labelledby="gfrp-quote-heading">
        <div className="container gfrp-quote-panel">
          <div className="gfrp-quote-copy">
            <p className="eyebrow eyebrow--light">TALK TO OUR TEAM</p>
            <h2 id="gfrp-quote-heading">Discuss your GFRP Rebar requirement.</h2>
            <p>Contact Everspan to discuss your project requirements and request a quote.</p>
          </div>
          <div className="gfrp-quote-actions">
            <a className="button button--white" href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hi Everspan, I am interested in GFRP Rebar. Please share product and project details.")}`} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={19} /> Ask about GFRP Rebar on WhatsApp
            </a>
            <a className="button button--white" href="/get-a-quote/">
              <Mail size={17} /> Request a quote <ArrowUpRight size={16} />
            </a>
            <a href={`tel:${siteConfig.phone}`}><Phone size={16} /> {siteConfig.phoneDisplay}</a>
          </div>
        </div>
      </section>
      <div id="faq"><ProductFaqSection productName="GFRP Rebar" faqs={faqs} /></div>
      <JsonLd data={productStructuredData} />
      <JsonLd data={breadcrumbStructuredData} />
    </main>
  );
}
