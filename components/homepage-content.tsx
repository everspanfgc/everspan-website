"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bug,
  Cable,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Dumbbell,
  Feather,
  Hammer,
  Infinity,
  LockKeyhole,
  MoveRight,
  PlugZap,
  Settings,
  Shield,
  ShieldCheck,
  Sun,
  Weight,
  Waves,
  Wrench,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { ImagePlaceholder } from "@/components/image-placeholder";
import { FlooringCalculator } from "@/components/flooring-calculator";
import { ProductCalculator } from "@/components/product-calculator";
import { CALCULATOR_PRODUCTS, type ProductId } from "@/lib/product-calculators";
import type { FlooringCalculatorSettings } from "@/lib/flooring-calculator";
import { HomepageBlogHighlights, type HomepageBlogHighlight } from "@/components/homepage-blog-highlights";
import { productDirectoryItems } from "@/lib/product-catalogue";

/* -------------------------------------------------------------------------- */
/* Hero slideshow. The image, highlighted headline and benefit row are linked. */
/* -------------------------------------------------------------------------- */

type Benefit = { title: string; icon: LucideIcon };
type HeroSlide = {
  id: string;
  product: string;
  phrase: string;
  variant: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  description: string;
  benefits: Benefit[];
};

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "flooring-reinforcement",
    product: "GFRP flooring reinforcement",
    phrase: "WITH GFRP FLOORING REINFORCEMENT",
    variant: "rebar",
    image: "/hero-images/flooring-reinforcement.webp",
    imageAlt: "GFRP reinforcement used in flooring construction",
    icon: ShieldCheck,
    description: "A high-performance alternative to steel reinforcement, delivering an impressive tensile strength of 1100 MPa.",
    benefits: [
      { title: "CORROSION RESISTANT", icon: ShieldCheck },
      { title: "HIGH STRENGTH", icon: Dumbbell },
      { title: "LIGHTWEIGHT (~4x lighter)", icon: Feather },
      { title: "LONG SERVICE LIFE", icon: Infinity },
      { title: "NON-CONDUCTIVE", icon: Zap },
      { title: "EASY HANDLING", icon: Settings },
    ],
  },
  {
    id: "fabrication",
    product: "GFRP fabrication",
    phrase: "WITH GFRP FABRICATION",
    variant: "profiles",
    image: "/hero-images/fabrication.webp",
    imageAlt: "GFRP fabrication work in a workshop",
    icon: Wrench,
    description: "A one-time investment, lightweight and corrosion-resistant alternative to Steel Fabrication, engineered for strength, durability and long-lasting performance.",
    benefits: [
      { title: "RUST FREE", icon: ShieldCheck },
      { title: "NO PAINTING", icon: Wrench },
      { title: "LIGHTWEIGHT", icon: Feather },
      { title: "LOW MAINTENANCE", icon: Settings },
      { title: "WEATHER RESISTANT", icon: Sun },
      { title: "PEST & CHEMICAL FREE", icon: Bug },
      { title: "ELECTRICAL INSULATOR", icon: Zap },
    ],
  },
  {
    id: "concrete-reinforcement",
    product: "Concrete reinforcement",
    phrase: "WITH CONCRETE REINFORCEMENT",
    variant: "fibres",
    image: "/hero-images/everspan-fibers-pouring-fixed.webp",
    imageAlt: "Concrete being poured with reinforcement fibers",
    icon: Activity,
    description: "Enhancing concrete from within, our advanced fibers help in crack control and strength by eliminating honeycomb structures",
    benefits: [
      { title: "CRACK CONTROL", icon: Activity },
      { title: "REDUCED SHRINKAGE CRACKING", icon: Waves },
      { title: "IMPROVED TOUGHNESS / DUCTILITY", icon: Dumbbell },
      { title: "REDUCED WATER PERMEABILITY", icon: Droplets },
      { title: "BETTER DURABILITY", icon: ShieldCheck },
    ],
  },
  {
    id: "plastering",
    product: "Advanced plastering solutions",
    phrase: "WITH ADVANCED PLASTERING SOLUTIONS",
    variant: "mesh",
    image: "/hero-images/crack-control-plastering-in-progress.webp",
    imageAlt: "Crack-control mesh being applied during plastering",
    icon: Hammer,
    description: "A smarter approach to plastering, combining ready plaster, fiber mesh and microfiber for improved crack control, 2 days curing and a durable finish.",
    benefits: [
      { title: "HIGH BOND STRENGTH", icon: Cable },
      { title: "CRACK RESISTANT", icon: Shield },
      { title: "WATER RESISTANT", icon: Droplets },
      { title: "EASY APPLICATION", icon: Hammer },
      { title: "HIGH FLEXIBILITY", icon: Waves },
    ],
  },
  {
    id: "frp-products",
    product: "High-quality FRP products",
    phrase: "WITH HIGH-QUALITY FRP PRODUCTS",
    variant: "cover",
    image: "/hero-images/frp-product-showcase-with-bathroom-jali.webp",
    imageAlt: "FRP product showcase including a bathroom jali",
    icon: PlugZap,
    description: "From manhole covers and bathroom jalis to cable trays, gratings and park benches — one-time investment, rust-proof alternatives to conventional steel.",
    benefits: [
      { title: "NON-CONDUCTIVE", icon: PlugZap },
      { title: "LIGHTWEIGHT", icon: Feather },
      { title: "HIGH LOAD BEARING", icon: Weight },
      { title: "PEST PROOF", icon: Bug },
      { title: "THEFT PROOF", icon: LockKeyhole },
      { title: "ZERO MAINTENANCE", icon: Settings },
    ],
  },
];

function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [outgoingSlide, setOutgoingSlide] = useState<number | null>(null);
  const slide = HERO_SLIDES[activeSlide];

  // Warm the supplied local hero images before the first transition.
  useEffect(() => {
    const images = HERO_SLIDES.map(({ image: src }) => {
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
          <h1 aria-label={`Build beyond ordinary ${slide.phrase.toLowerCase()}`}>
            <span className="hero-title-static" aria-hidden="true">Build beyond ordinary</span>
            <span key={slide.id} className="hero-title-changing" aria-live="polite">{slide.phrase}</span>
          </h1>
          <p className="hero-description" key={`${slide.id}-description`}>{slide.description}</p>
          <div className="hero-actions">
            <a href="#products" className="button button--primary">Explore products <ArrowUpRight size={17} /></a>
            <a href="/contact/" className="button button--text">Discuss a project <MoveRight size={18} /></a>
          </div>
        </div>

        <div className="hero-media-wrap">
          <div className="hero-media-frame">
            <div className="hero-slide-image-stack" aria-label={`${slide.product} featured image`}>
              {outgoingSlide !== null && (
                <div key={`outgoing-${HERO_SLIDES[outgoingSlide].id}`} className="hero-slide-image-wrap hero-slide-image-wrap--outgoing" aria-hidden="true">
                  <Image src={HERO_SLIDES[outgoingSlide].image} alt="" fill sizes="(max-width: 800px) 100vw, 52vw" className="hero-slide-photo" />
                </div>
              )}
              <div key={`incoming-${slide.id}`} className="hero-slide-image-wrap hero-slide-image-wrap--incoming">
                <Image src={slide.image} alt={slide.imageAlt} fill priority={activeSlide === 0} fetchPriority={activeSlide === 0 ? "high" : "auto"} sizes="(max-width: 800px) 100vw, 52vw" className="hero-slide-photo" />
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
                <strong>{benefit.title}</strong>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const PRODUCT_SLIDES = Array.from({ length: Math.ceil(productDirectoryItems.length / 4) }, (_, index) =>
  productDirectoryItems.slice(index * 4, index * 4 + 4),
);

function ProductsSection() {
  const [activeProductPage, setActiveProductPage] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const getProductPageStride = (carousel: HTMLDivElement) => {
    const pages = carousel.querySelectorAll<HTMLElement>(".featured-product-grid");
    const firstPage = pages.item(0);
    const secondPage = pages.item(1);
    if (!firstPage || !secondPage) return carousel.clientWidth;
    return secondPage.getBoundingClientRect().left - firstPage.getBoundingClientRect().left;
  };
  const changeProductPage = (page: number) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    carousel.scrollTo({ left: page * getProductPageStride(carousel), behavior: "smooth" });
    setActiveProductPage(page);
  };

  return (
    <section className="section products-section" id="products">
      <div className="container">
        <div className="section-heading-row">
          <div>
            <div className="eyebrow eyebrow--blue">PRODUCT PORTFOLIO</div>
            <h2>Discover the Next Generation of Construction Materials.</h2>
          </div>
        </div>
        <div className="featured-product-carousel-shell">
          <div className="featured-product-controls" role="group" aria-label="Product portfolio navigation">
            <button type="button" aria-label="Previous products" disabled={activeProductPage === 0} onClick={() => changeProductPage(activeProductPage - 1)}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" aria-label="Next products" disabled={activeProductPage === PRODUCT_SLIDES.length - 1} onClick={() => changeProductPage(activeProductPage + 1)}>
              <ChevronRight size={18} />
            </button>
          </div>
          <div
            ref={carouselRef}
            className="featured-product-carousel"
            role="region"
            aria-roledescription="carousel"
            aria-label="Product portfolio"
            tabIndex={0}
            onScroll={(event) => {
              const carousel = event.currentTarget;
              const page = Math.round(carousel.scrollLeft / getProductPageStride(carousel));
              setActiveProductPage((current) => current === page ? current : page);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" && activeProductPage < PRODUCT_SLIDES.length - 1) {
                event.preventDefault();
                changeProductPage(activeProductPage + 1);
              } else if (event.key === "ArrowLeft" && activeProductPage > 0) {
                event.preventDefault();
                changeProductPage(activeProductPage - 1);
              }
            }}
          >
            <div className="featured-product-track">
              {PRODUCT_SLIDES.map((products, pageIndex) => (
                <div className="featured-product-grid" key={pageIndex} aria-hidden={activeProductPage !== pageIndex}>
                  {products.map((product, productIndex) => {
                    const index = pageIndex * 4 + productIndex;
                    return (
                      <Link
                        className="featured-product-card"
                        href={`/products/${product.slug}/`}
                        key={product.slug}
                        tabIndex={activeProductPage === pageIndex ? 0 : -1}
                      >
                        <div className="featured-product-image-wrap">
                          {product.image ? (
                            <Image src={product.image} alt={product.imageAlt ?? `${product.name} product image`} width={900} height={600} loading="lazy" sizes="(max-width: 620px) 50vw, 25vw" className={`featured-product-image featured-product-photo${product.slug === "ready-plaster" ? " featured-product-photo--contain" : ""}`} />
                          ) : (
                            <ImagePlaceholder label={`${product.name} product photograph`} variant={product.variant} className="featured-product-image" />
                          )}
                          <span className="featured-product-index">{String(index + 1).padStart(2, "0")}</span>
                          <span className="featured-product-image-arrow"><ArrowUpRight size={19} /></span>
                        </div>
                        <div className="featured-product-copy">
                          <span className="product-tag">{product.category}</span>
                          <h3>{product.name}</h3>
                          <span className="featured-product-link">View product <ArrowRight size={16} /></span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="featured-products-footer">
          <span className="featured-product-page-indicator" aria-live="polite">{activeProductPage + 1} / {PRODUCT_SLIDES.length}</span>
          <Link href="/products/" className="button button--primary featured-products-view-all">View all products <ArrowUpRight size={18} /></Link>
        </div>
      </div>
    </section>
  );
}

type HomepageCalculatorId = ProductId | "flooring";

function CalculatorSection({ settings }: { settings: FlooringCalculatorSettings }) {
  const [activeCalculatorId, setActiveCalculatorId] = useState<HomepageCalculatorId>("rebar");
  const selectedProduct = CALCULATOR_PRODUCTS.find((product) => product.id === activeCalculatorId);
  const productIcons = {
    rebar: ShieldCheck,
    fiber: Feather,
  } satisfies Record<ProductId, LucideIcon>;
  const calculatorOptions = [
    ...CALCULATOR_PRODUCTS.map((product) => ({
      id: product.id,
      name: product.name,
      icon: productIcons[product.id],
    })),
    { id: "flooring" as const, name: "Flooring Cost & Savings", icon: Calculator },
  ];

  const isCalculatorId = (id: string): id is HomepageCalculatorId =>
    id === "flooring" || CALCULATOR_PRODUCTS.some((product) => product.id === id);

  useEffect(() => {
    const selectCalculatorFromHash = () => {
      const requestedId = window.location.hash.replace("#calculator-", "");
      if (isCalculatorId(requestedId)) {
        setActiveCalculatorId(requestedId);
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
          <h2>Estimate Your Quantity. <span>Plan Your Budget</span></h2>
        </div>

        <div className={`calculator-product-picker${activeCalculatorId === "flooring" ? " calculator-product-picker--flooring" : ""}`} aria-label="Choose a calculator">
          <div className="calculator-picker-label">SELECT A CALCULATOR</div>
          <div className="calculator-product-options">
            {calculatorOptions.map(({ id, name, icon: Icon }) => {
              return (
                <button id={`calculator-${id}`} key={id} type="button" className={`calculator-product-option${id === activeCalculatorId ? " is-active" : ""}`} data-product={id} onClick={() => setActiveCalculatorId(id)} aria-pressed={id === activeCalculatorId}>
                  <span className="calculator-option-icon"><Icon size={20} /></span>
                  <strong>{name}</strong>
                </button>
              );
            })}
          </div>
        </div>

        <div className={`calculator-workspace${activeCalculatorId === "flooring" ? " calculator-workspace--flooring" : ""}`}>
          <div className="calculator-active-tool">
            {activeCalculatorId === "flooring"
              ? <FlooringCalculator key="flooring" layout="split" settings={settings} />
              : selectedProduct && <ProductCalculator key={selectedProduct.id} product={selectedProduct} />}
          </div>
        </div>
        {activeCalculatorId !== "flooring" && (
          <p className="calculator-global-disclaimer">
            {activeCalculatorId === "rebar"
              ? "Uses average GFRP and steel reference rates and includes 18% GST. The 6 mm steel weight is scaled from the 8 mm reference by diameter squared. Assumes one layer in both directions; excludes wastage, laps and cutting allowance. Not a quotation or engineering advice; this material comparison does not establish structural equivalence."
              : "Illustrative estimates only—not a quote or engineering advice. Demo rates and formulas require confirmation before project use."}
          </p>
        )}
      </div>
    </section>
  );
}

export default function HomePage({
  blogHighlights,
  flooringCalculatorSettings,
}: {
  blogHighlights: HomepageBlogHighlight[];
  flooringCalculatorSettings: FlooringCalculatorSettings;
}) {
  return (
    <main id="home">
      <HeroSection />
      <ProductsSection />
      <CalculatorSection settings={flooringCalculatorSettings} />


      <section className="section about-section" id="about">
        <div className="container about-grid">
          <div className="about-visual-column">
            <div className="about-image-placeholder">
              <Image
                src="/about-us-images/same-structure-15-years-later.png"
                alt="The same structure shown at two points in time"
                fill
                loading="lazy"
                unoptimized
                sizes="(max-width: 800px) 100vw, 48vw"
              />
            </div>
          </div>
          <div className="about-copy">
            <div className="eyebrow eyebrow--blue">WHY EVERSPAN?</div>
            <h2>CONSTRUCTION HAS MOVED ON.<br /><span>SO SHOULD YOUR MATERIALS.</span></h2>
            <p className="about-lead">We bring smarter materials to everyday construction — from reinforcement and plastering to durable FRP solutions.</p>
            <p className="about-lead">Our focus is simple: help builders, engineers and project owners explore better material choices without making construction unnecessarily complicated.</p>
            <div className="about-approach">
              <h3>Our approach</h3>
              <p>We don&apos;t believe every new material is automatically better.</p>
              <p>We believe the right material, used in the right application, can make a meaningful difference.</p>
              <p>That&apos;s the thinking behind Everspan.</p>
            </div>
            <p className="about-tagline">Build Beyond Ordinary.</p>
            <Link href="/about/" className="button button--primary">About Everspan <ArrowUpRight size={17} /></Link>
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
