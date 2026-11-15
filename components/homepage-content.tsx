"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Check,
  ChevronLeft,
  ChevronRight,
  Construction,
  DraftingCompass,
  Droplets,
  Factory,
  Feather,
  FlaskConical,
  Layers,
  Layers3,
  MoveRight,
  Ruler,
  Shapes,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { ImagePlaceholder } from "@/components/image-placeholder";
import { ProductCalculator } from "@/components/product-calculator";
import { CALCULATOR_PRODUCTS, type ProductId } from "@/lib/product-calculators";
import { HomepageBlogHighlights, type HomepageBlogHighlight } from "@/components/homepage-blog-highlights";

/* -------------------------------------------------------------------------- */
/* Decorative brand graphics reused in the existing About and Contact blocks. */
/* -------------------------------------------------------------------------- */

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const FIBRES = (() => {
  const r = seeded(99);
  const pts: { x: number; y: number; r: number }[] = [];
  let tries = 0;
  while (tries < 6000 && pts.length < 420) {
    tries++;
    const a = r() * Math.PI * 2;
    const rad = Math.sqrt(r()) * 88;
    const x = 100 + Math.cos(a) * rad;
    const y = 100 + Math.sin(a) * rad;
    if (pts.every((p) => (p.x - x) ** 2 + (p.y - y) ** 2 >= 5.8 * 5.8)) {
      pts.push({ x, y, r: 1.9 + r() * 0.9 });
    }
  }
  return pts;
})();

function FibreInset() {
  return (
    <div className="xp-fibre">
      <svg viewBox="0 0 200 200" role="img" aria-label="Illustrative cross-section of a composite bar: glass fibres held in a resin matrix">
        <defs>
          <radialGradient id="xpMatrix" cx=".38" cy=".32" r=".85">
            <stop offset="0" stopColor="#1F6BC2" />
            <stop offset="1" stopColor="#09265D" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="98" fill="url(#xpMatrix)" />
        <g fill="#DCEBFF" fillOpacity=".92">
          {FIBRES.map((p, i) => <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={p.r.toFixed(1)} />)}
        </g>
      </svg>
      <span>Inside a composite bar. Illustrative.</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero slideshow. The image, highlighted headline and benefit row are linked. */
/* -------------------------------------------------------------------------- */

type Benefit = { title: string; detail: string; icon: LucideIcon };
type HeroSlide = {
  id: string;
  product: string;
  phrase: string;
  variant: string;
  icon: LucideIcon;
  description: string;
  benefits: Benefit[];
};

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "rebar",
    product: "GFRP rebar",
    phrase: "traditional rebar.",
    variant: "rebar",
    icon: Layers3,
    description: "Explore GFRP and FRP construction products for modern infrastructure, civil works and industrial projects.",
    benefits: [
      { title: "Corrosion-aware solutions", detail: "Reinforcement that does not rust like steel", icon: ShieldCheck },
      { title: "Lightweight materials", detail: "Designed for easier handling", icon: Feather },
      { title: "Available sizes", detail: "Review options for project layouts", icon: Ruler },
      { title: "Concrete reinforcement", detail: "For suitable slabs and structures", icon: Layers3 },
    ],
  },
  {
    id: "profiles",
    product: "GFRP profiles",
    phrase: "conventional profiles.",
    variant: "profiles",
    icon: Shapes,
    description: "Explore lightweight composite profiles for structural frames, outdoor fabrication and industrial environments.",
    benefits: [
      { title: "Composite profiles", detail: "Profile options for project requirements", icon: Factory },
      { title: "Lightweight sections", detail: "Easier handling and installation", icon: Layers },
      { title: "Profile shapes", detail: "Options for frames and fabrication", icon: Shapes },
      { title: "Outdoor fabrication", detail: "Discuss frames, sheds and supports", icon: Wrench },
    ],
  },
  {
    id: "fiber",
    product: "concrete reinforcement fibre",
    phrase: "ordinary concrete mixes.",
    variant: "fibres",
    icon: Blocks,
    description: "Explore dispersed reinforcement fibres intended for concrete crack-control and performance needs.",
    benefits: [
      { title: "Distributed reinforcement", detail: "Fibres mixed through the concrete", icon: Layers },
      { title: "Dosage guidance", detail: "Use a project-approved mix design", icon: Droplets },
      { title: "Material options", detail: "Glass fibre and polypropylene options", icon: Blocks },
      { title: "Multiple applications", detail: "Flooring, plaster and concrete works", icon: Construction },
    ],
  },
  {
    id: "bent",
    product: "GFRP bent elements",
    phrase: "standard bar shapes.",
    variant: "bent",
    icon: DraftingCompass,
    description: "Explore custom-shaped GFRP reinforcement options for project drawings and construction requirements.",
    benefits: [
      { title: "Corrosion-resistant", detail: "Composite reinforcement for concrete", icon: ShieldCheck },
      { title: "Custom shapes", detail: "Formed to suitable project requirements", icon: DraftingCompass },
      { title: "Available sizes", detail: "Select dimensions for project layouts", icon: Ruler },
      { title: "Project-led supply", detail: "Discuss drawings and requirements", icon: Shapes },
    ],
  },
];

function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [outgoingSlide, setOutgoingSlide] = useState<number | null>(null);
  const slide = HERO_SLIDES[activeSlide];

  // Warm the four hero images before the first transition to avoid a blank flash
  // while a new image is fetched from the remote image host.
  useEffect(() => {
    const sources = [
      "https://images.unsplash.com/photo-1768677903496-becc4be07258?auto=format&fit=crop&w=1100&q=82",
      "https://images.unsplash.com/photo-1745162451436-2593789f3c94?auto=format&fit=crop&w=1100&q=82",
      "https://images.unsplash.com/photo-1772305336606-989a457ffbae?auto=format&fit=crop&w=1100&q=82",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=84",
    ];
    const images = sources.map((src) => {
      const image = new window.Image();
      image.src = src;
      return image;
    });
    return () => { images.forEach((image) => { image.onload = null; image.onerror = null; }); };
  }, []);

  useEffect(() => {
    // Advance after each slide; manual navigation restarts the timer.
    const timer = window.setTimeout(() => {
      setOutgoingSlide(activeSlide);
      setActiveSlide((current) => (current + 1) % HERO_SLIDES.length);
    }, 3800);
    return () => window.clearTimeout(timer);
  }, [activeSlide]);

  useEffect(() => {
    if (outgoingSlide === null) return;
    const timer = window.setTimeout(() => setOutgoingSlide(null), 900);
    return () => window.clearTimeout(timer);
  }, [outgoingSlide, activeSlide]);

  const selectSlide = (nextIndex: number) => {
    if (nextIndex === activeSlide) return;
    setOutgoingSlide(activeSlide);
    setActiveSlide(nextIndex);
  };

  const moveSlide = (direction: -1 | 1) => {
    selectSlide((activeSlide + direction + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section className="hero-section" aria-label="Everspan composite construction products">
      <div className="hero-orb hero-orb--one" aria-hidden="true" />
      <div className="hero-orb hero-orb--two" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> ADVANCED COMPOSITE SOLUTIONS</div>
          <h1 aria-label={`Build beyond the limits of ${slide.phrase}`}>
            <span className="hero-title-static" aria-hidden="true">
              <span>Build beyond the</span>
              <span>limits of</span>
            </span>
            <span key={slide.id} className="hero-title-changing" aria-live="polite">{slide.phrase}</span>
          </h1>
          <p className="hero-description" key={`${slide.id}-description`}>{slide.description}</p>
          <div className="hero-actions">
            <a href="#products" className="button button--primary">Explore products <ArrowUpRight size={17} /></a>
            <a href="/contact" className="button button--text">Discuss a project <MoveRight size={18} /></a>
          </div>
        </div>

        <div className="hero-media-wrap">
          <div className="hero-media-frame">
            <div className="hero-slide-image-stack" aria-label={`${slide.product} featured image`}>
              {outgoingSlide !== null && (
                <div key={`outgoing-${HERO_SLIDES[outgoingSlide].id}`} className="hero-slide-image-wrap hero-slide-image-wrap--outgoing" aria-hidden="true">
                  <ImagePlaceholder label={`${HERO_SLIDES[outgoingSlide].product} product / application photograph`} variant={HERO_SLIDES[outgoingSlide].variant} className="hero-image-placeholder" />
                </div>
              )}
              <div key={`incoming-${slide.id}`} className="hero-slide-image-wrap hero-slide-image-wrap--incoming">
                <ImagePlaceholder label={`${slide.product} product / application photograph`} variant={slide.variant} className="hero-image-placeholder" />
              </div>
            </div>
            <div className="hero-media-index"><i /> PRODUCT SPOTLIGHT <span>{String(activeSlide + 1).padStart(2, "0")}/{String(HERO_SLIDES.length).padStart(2, "0")}</span></div>
            <div className="hero-floating-card">
              <div className="hero-floating-icon"><slide.icon size={20} /></div>
              <div><strong>{slide.product}</strong><span>Explore product possibilities</span></div>
              <ArrowUpRight size={17} className="floating-card-arrow" />
            </div>
            <div className="hero-slide-controls" aria-label="Hero slideshow controls">
              <button type="button" onClick={() => moveSlide(-1)} aria-label="Previous featured product"><ChevronLeft size={18} /></button>
              <div className="hero-slide-dots" role="group" aria-label="Choose featured product">
                {HERO_SLIDES.map((item, index) => (
                  <button key={item.id} type="button" className={index === activeSlide ? "is-active" : ""} onClick={() => selectSlide(index)} aria-label={`Show ${item.product}`} aria-pressed={index === activeSlide} />
                ))}
              </div>
              <button type="button" onClick={() => moveSlide(1)} aria-label="Next featured product"><ChevronRight size={18} /></button>
            </div>
          </div>
          <div className="hero-side-label">ENGINEERED FOR MODERN CONSTRUCTION</div>
        </div>
      </div>

      <div className="container hero-benefits" aria-live="polite">
        <div className="hero-benefits-heading"><span>WHY COMPOSITES</span><span className="hero-benefits-current">{slide.product}</span></div>
        <div className="hero-benefits-grid" key={`${slide.id}-benefits`}>
          {slide.benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div className="hero-benefit-card" key={benefit.title}>
                <div className="hero-benefit-icon"><Icon size={21} strokeWidth={1.6} /></div>
                <div><strong>{benefit.title}</strong><span>{benefit.detail}</span></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const FEATURED_PRODUCTS = [
  {
    name: "GFRP Rebar",
    category: "CONCRETE REINFORCEMENT",
    short: "Lightweight, non-corrosive reinforcement for suitable concrete applications.",
    variant: "rebar",
    href: "/products/gfrp-rebar",
  },
  {
    name: "GFRP Profiles",
    category: "STRUCTURAL PROFILES",
    short: "Composite profile options for frames, outdoor structures and fabrication.",
    variant: "profiles",
    href: "/products/gfrp-profile",
  },
  {
    name: "Concrete Reinforcement Fiber",
    category: "CONCRETE TECHNOLOGY",
    short: "Dispersed fibre options for concrete crack-control and performance needs.",
    variant: "fibres",
    href: "/products/concrete-fibers",
  },
  {
    name: "GFRP Bent Elements",
    category: "CUSTOM REINFORCEMENT",
    short: "Shaped reinforcement elements for suitable project drawings and layouts.",
    variant: "bent",
    href: "/products/gfrp-bent-element",
  },
];

function ProductsSection() {
  return (
    <section className="section products-section" id="products">
      <div className="container">
        <div className="section-heading-row">
          <div>
            <div className="eyebrow eyebrow--blue">PRODUCT PORTFOLIO</div>
            <h2>Materials for a more <span>considered build.</span></h2>
          </div>
          <div className="section-heading-aside">
            <p>Explore four featured Everspan product families for reinforcement, infrastructure and structural applications.</p>
          </div>
        </div>
        <div className="featured-product-grid" aria-label="Featured products">
          {FEATURED_PRODUCTS.map((product, index) => (
            <a className="featured-product-card" href={product.href} key={product.name}>
              <div className="featured-product-image-wrap">
                <ImagePlaceholder label={`${product.name} product photograph`} variant={product.variant} className="featured-product-image" />
                <span className="featured-product-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="featured-product-image-arrow"><ArrowUpRight size={19} /></span>
              </div>
              <div className="featured-product-copy">
                <h3>{product.name}</h3>
                <span className="featured-product-link">View product <ArrowRight size={16} /></span>
              </div>
            </a>
          ))}
        </div>
        <div className="featured-products-footer">
          <span>Explore the complete Everspan product range.</span>
          <a href="/contact" className="button button--primary featured-products-view-all">Ask about products <ArrowUpRight size={18} /></a>
        </div>
      </div>
    </section>
  );
}

function CalculatorSection() {
  const [activeProductId, setActiveProductId] = useState<ProductId>("rebar");
  const selectedProduct = CALCULATOR_PRODUCTS.find((product) => product.id === activeProductId) ?? CALCULATOR_PRODUCTS[0];
  const productIcons = {
    rebar: Layers3,
    fiber: Feather,
    admixture: FlaskConical,
  } satisfies Record<ProductId, LucideIcon>;

  const isCalculatorProductId = (id: string): id is ProductId =>
    CALCULATOR_PRODUCTS.some((product) => product.id === id);

  useEffect(() => {
    const selectCalculatorFromHash = () => {
      const requestedId = window.location.hash.replace("#calculator-", "");
      if (isCalculatorProductId(requestedId)) {
        setActiveProductId(requestedId);
      }
    };

    selectCalculatorFromHash();
    window.addEventListener("hashchange", selectCalculatorFromHash);
    return () => window.removeEventListener("hashchange", selectCalculatorFromHash);
  }, []);

  return (
    <section className="calculator-section" id="calculator">
      <div className="container calculator-section-inner">
        <div className="calculator-section-intro">
          <div className="eyebrow eyebrow--light"><span className="eyebrow-line" /> PLAN WITH CLARITY</div>
          <h2>Estimate your requirement. <span>Explore the numbers.</span></h2>
        </div>

        <div className="calculator-product-picker" aria-label="Choose a product calculator">
          <div className="calculator-picker-label">SELECT A PRODUCT</div>
          <div className="calculator-product-options">
            {CALCULATOR_PRODUCTS.map((product) => {
              const Icon = productIcons[product.id];
              return (
                <button id={`calculator-${product.id}`} key={product.id} type="button" className={`calculator-product-option${product.id === activeProductId ? " is-active" : ""}`} data-product={product.id} onClick={() => setActiveProductId(product.id)} aria-pressed={product.id === activeProductId}>
                  <span className="calculator-option-icon"><Icon size={20} /></span>
                  <strong>{product.id === "fiber" ? "Concrete Reinforcement Fibre" : product.name}</strong>
                </button>
              );
            })}
          </div>
        </div>

        <div className="calculator-workspace">
          <aside className="calculator-product-info" aria-live="polite">
            <h3>{selectedProduct.name}</h3>
            <p>{selectedProduct.description}</p>
          </aside>
          <div className="calculator-active-tool">
            <ProductCalculator key={selectedProduct.id} product={selectedProduct} />
          </div>
        </div>
        <p className="calculator-global-disclaimer"><strong>Preview disclaimer:</strong> Quantity previews multiply the project inputs entered above. Any displayed cost comparison uses illustrative demo rates only; it is not a quote or approved savings estimate. Calculations are not engineering advice or approved dosage recommendations. Confirm specifications and dosage with the project design and product guidance. Calculator data still requires client approval.</p>
      </div>
    </section>
  );
}

export default function HomePage({ blogHighlights }: { blogHighlights: HomepageBlogHighlight[] }) {
  return (
    <main id="home">
      <HeroSection />
      <ProductsSection />
      <CalculatorSection />


      <section className="section about-section" id="about">

        <div className="container about-grid">

          <div className="about-visual-column">

            <ImagePlaceholder label="Everspan facility / quality inspection" variant="about" className="about-image-placeholder" />

            <FibreInset />

            <div className="about-image-caption">

              <span className="caption-mark" /> BUILT AROUND PRACTICAL PROJECT NEEDS

            </div>

          </div>

          <div className="about-copy">

            <div className="eyebrow eyebrow--blue">WHY EVERSPAN</div>
            <div className="about-mobile-title">About Us</div>

            <h2>

              Modern construction needs <span>better material choices.</span>

            </h2>

            <p className="about-lead">

              Every project has its own demands. Everspan brings together composite product options for construction teams looking for practical alternatives and fit-for-purpose solutions.

            </p>

            <div className="about-points">

              <div>

                <span className="about-point-icon">

                  <Check size={16} />

                </span>

                <div>

                  <strong>Product-focused guidance</strong>

                  <p>Start with the application, project conditions and the requirements that matter on site.</p>

                </div>

              </div>

              <div>

                <span className="about-point-icon">

                  <Check size={16} />

                </span>

                <div>

                  <strong>A range of composite solutions</strong>

                  <p>Explore reinforcement, structural profiles, fibres and infrastructure products in one place.</p>

                </div>

              </div>

              <div>

                <span className="about-point-icon">

                  <Check size={16} />

                </span>

                <div>

                  <strong>Support for specification conversations</strong>

                  <p>Share your dimensions, drawings or project context to begin a more useful discussion.</p>

                </div>

              </div>

            </div>

            <a href="/contact" className="button button--primary">

              Get to know Everspan <ArrowUpRight size={17} />

            </a>

            <p className="content-note">Company history, quality process, certifications and project credentials will be added after client verification.</p>

          </div>

        </div>

      </section>

      <section className="section insights-section" id="insights">

        <div className="container">

          <div className="section-heading-row">

            <div>

              <div className="eyebrow eyebrow--blue">INSIGHTS &amp; GUIDES</div>

              <h2>

                Clear answers for <span>better decisions.</span>

              </h2>

            </div>

            <div className="section-heading-aside">

              <p>Practical product explainers and application guides will help customers evaluate materials with more confidence.</p>

              <Link href="/blogs/" className="button button--primary view-all-blogs">

                View all blogs <ArrowUpRight size={17} />

              </Link>

            </div>

          </div>

          <HomepageBlogHighlights posts={blogHighlights} />

        </div>

      </section>

    </main>
  );
}
