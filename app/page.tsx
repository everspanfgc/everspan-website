"use client";

import { useEffect, useId, useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpenText,
  Calculator,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Construction,
  Feather,
  Layers3,
  MessageCircle,
  MoveRight,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { ImagePlaceholder } from "@/components/image-placeholder";
import { insightIdeas, siteConfig } from "@/lib/site-data";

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

function Rod({ len = 560, d = 38, dur = 1.6 }: { len?: number; d?: number; dur?: number }) {
  const raw = useId();
  const id = "xr" + raw.replace(/[^a-zA-Z0-9]/g, "");
  const step = d * 0.46;
  const slant = d * 0.6;
  const xs: number[] = [];
  for (let x = -step * 2; x < len + step * 2; x += step) xs.push(x);

  return (
    <svg className="xp-rod" viewBox={`0 0 ${len} ${d}`} width={len} height={d} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`${id}c`}>
          <rect x="0" y="0" width={len} height={d} rx={d / 2} />
        </clipPath>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".5" />
          <stop offset=".2" stopColor="#fff" stopOpacity=".42" />
          <stop offset=".4" stopColor="#fff" stopOpacity="0" />
          <stop offset=".78" stopColor="#000" stopOpacity=".1" />
          <stop offset="1" stopColor="#000" stopOpacity=".55" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect width={len} height={d} fill="#1456A0" />
        <g className="xp-stripes" style={{ "--step": `${step.toFixed(2)}px`, "--dur": `${dur}s` } as CSSProperties}>
          <g stroke="#09265D" strokeOpacity=".62" strokeWidth={(d * 0.11).toFixed(2)}>
            {xs.map((x) => <line key={x} x1={x.toFixed(2)} y1={-2} x2={(x + slant).toFixed(2)} y2={d + 2} />)}
          </g>
          <g stroke="#BFD9FF" strokeOpacity=".4" strokeWidth={(d * 0.035).toFixed(2)}>
            {xs.map((x) => <line key={x} x1={(x + step * 0.32).toFixed(2)} y1={-2} x2={(x + step * 0.32 + slant).toFixed(2)} y2={d + 2} />)}
          </g>
        </g>
        <rect width={len} height={d} fill={`url(#${id}g)`} />
      </g>
    </svg>
  );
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
  description: string;
  benefits: Benefit[];
};

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "rebar",
    product: "GFRP rebar",
    phrase: "traditional rebar.",
    variant: "rebar",
    description: "Explore GFRP and FRP construction products for modern infrastructure, civil works and industrial projects.",
    benefits: [
      { title: "Corrosion-aware solutions", detail: "Reinforcement that does not rust like steel", icon: ShieldCheck },
      { title: "Lightweight materials", detail: "Designed for easier handling", icon: Feather },
      { title: "Built for service life", detail: "Explore low-maintenance options", icon: BadgeCheck },
      { title: "Concrete reinforcement", detail: "For suitable slabs and structures", icon: Wrench },
    ],
  },
  {
    id: "profiles",
    product: "GFRP profiles",
    phrase: "conventional profiles.",
    variant: "profiles",
    description: "Explore lightweight composite profiles for structural frames, outdoor fabrication and industrial environments.",
    benefits: [
      { title: "Rust-free material", detail: "Suitable for demanding environments", icon: ShieldCheck },
      { title: "Lightweight sections", detail: "Easier handling and installation", icon: Feather },
      { title: "Low maintenance", detail: "Selected profiles need no routine painting", icon: BadgeCheck },
      { title: "Versatile shapes", detail: "Options for frames, sheds and supports", icon: Wrench },
    ],
  },
  {
    id: "fiber",
    product: "concrete reinforcement fibre",
    phrase: "ordinary concrete mixes.",
    variant: "fibres",
    description: "Explore dispersed reinforcement fibres intended for concrete crack-control and performance needs.",
    benefits: [
      { title: "Distributed reinforcement", detail: "Fibres mixed through the concrete", icon: ShieldCheck },
      { title: "Crack-control support", detail: "Performance depends on the mix design", icon: Feather },
      { title: "Material options", detail: "Glass fibre and polypropylene options", icon: BadgeCheck },
      { title: "Multiple applications", detail: "Flooring, plaster and concrete works", icon: Wrench },
    ],
  },
  {
    id: "bent",
    product: "GFRP bent elements",
    phrase: "standard bar shapes.",
    variant: "bent",
    description: "Explore custom-shaped GFRP reinforcement options for project drawings and construction requirements.",
    benefits: [
      { title: "Corrosion-resistant", detail: "Composite reinforcement for concrete", icon: ShieldCheck },
      { title: "Custom shapes", detail: "Formed to suitable project requirements", icon: Feather },
      { title: "Consistent geometry", detail: "Shape options for repeatable layouts", icon: BadgeCheck },
      { title: "Project-led supply", detail: "Discuss drawings and requirements", icon: Wrench },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Four provisional calculators. DEMO rates only; replace after client approval. */
/* -------------------------------------------------------------------------- */

type ProductId = "rebar" | "profiles" | "fiber" | "bent";
type CalculatorProduct = { id: ProductId; name: string; description: string; referenceName: string; icon: LucideIcon };
type CalculationResult = { cost: number; referenceCost: number; savings: number; savingsAmount: number; inputSummary: string; referenceName: string };

const CALCULATOR_PRODUCTS: CalculatorProduct[] = [
  { id: "rebar", name: "GFRP Rebar", description: "Diameter, length and quantity", referenceName: "standard steel reinforcement bars", icon: Layers3 },
  { id: "profiles", name: "GFRP Profiles", description: "Section, length and quantity", referenceName: "conventional steel structural profiles", icon: Construction },
  { id: "fiber", name: "Concrete Reinforcement Fiber", description: "Fibre type, dosage and volume", referenceName: "conventional concrete reinforcement fibre", icon: Feather },
  { id: "bent", name: "GFRP Bent Elements", description: "Diameter, length and quantity", referenceName: "standard steel bent reinforcement bars", icon: Wrench },
];

const formatINR = (value: number) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
}).format(value);

function ProductCalculator({ product }: { product: CalculatorProduct }) {
  const [diameter, setDiameter] = useState(12);
  const [length, setLength] = useState(6);
  const [quantity, setQuantity] = useState(400);
  const [profileType, setProfileType] = useState("medium");
  const [fiberType, setFiberType] = useState("glass");
  const [volume, setVolume] = useState(30);
  const [dosage, setDosage] = useState(1);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const calculate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let cost = 0;
    let referenceCost = 0;
    let inputSummary = "";

    if (product.id === "rebar") {
      const rates: Record<number, { everspan: number; reference: number }> = {
        8: { everspan: 12, reference: 16 },
        10: { everspan: 17, reference: 22 },
        12: { everspan: 23, reference: 30 },
        16: { everspan: 34, reference: 44 },
        20: { everspan: 45, reference: 58 },
      };
      cost = rates[diameter].everspan * length * quantity;
      referenceCost = rates[diameter].reference * length * quantity;
      inputSummary = `${diameter} mm diameter, ${length} m per bar, ${quantity} bars`;
    } else if (product.id === "profiles") {
      const rates: Record<string, { everspan: number; reference: number; label: string }> = {
        light: { everspan: 150, reference: 190, label: "Light section" },
        medium: { everspan: 235, reference: 300, label: "Medium section" },
        heavy: { everspan: 340, reference: 425, label: "Heavy section" },
      };
      cost = rates[profileType].everspan * length * quantity;
      referenceCost = rates[profileType].reference * length * quantity;
      inputSummary = `${rates[profileType].label}, ${length} m per piece, ${quantity} pieces`;
    } else if (product.id === "fiber") {
      const rates: Record<string, { everspan: number; reference: number; label: string }> = {
        glass: { everspan: 235, reference: 285, label: "AR glass fibre" },
        pp: { everspan: 110, reference: 140, label: "PP fibre" },
      };
      cost = rates[fiberType].everspan * dosage * volume;
      referenceCost = rates[fiberType].reference * dosage * volume;
      inputSummary = `${rates[fiberType].label}, ${dosage} kg/m³ dosage, ${volume} m³ concrete`;
    } else {
      const rates: Record<number, { everspan: number; reference: number }> = {
        8: { everspan: 16, reference: 21 },
        10: { everspan: 22, reference: 28 },
        12: { everspan: 30, reference: 39 },
        16: { everspan: 43, reference: 55 },
        20: { everspan: 56, reference: 70 },
      };
      // A provisional fabrication allowance is included in these illustrative bent-element rates.
      cost = rates[diameter].everspan * length * quantity;
      referenceCost = rates[diameter].reference * length * quantity;
      inputSummary = `${diameter} mm diameter, ${length} m per element, ${quantity} elements`;
    }

    const roundedCost = Math.round(cost);
    const roundedReferenceCost = Math.round(referenceCost);
    const savingsAmount = roundedReferenceCost - roundedCost;
    const savings = roundedReferenceCost > 0
      ? Math.round((savingsAmount / roundedReferenceCost) * 100)
      : 0;
    const referenceName = product.id === "fiber" && fiberType === "pp"
      ? "conventional polypropylene concrete fibre benchmark"
      : product.referenceName;
    setResult({ cost: roundedCost, referenceCost: roundedReferenceCost, savings, savingsAmount, inputSummary, referenceName });
  };

  const productTitle = product.name;
  const amountLabel = result && result.savingsAmount >= 0 ? "indicative savings" : "indicative extra cost";
  const whatsappMessage = result
    ? `Hi Everspan, I used the ${productTitle} calculator on your website. Inputs: ${result.inputSummary}. Illustrative ${productTitle} estimate: ${formatINR(result.cost)}. Illustrative comparison against ${result.referenceName}: ${formatINR(result.referenceCost)}. Indicative difference: ${result.savings}% (${amountLabel}: ${formatINR(Math.abs(result.savingsAmount))}). These are preview calculations; please confirm actual pricing, specifications and availability.`
    : "";
  const whatsappHref = result
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : undefined;

  return (
    <div className="calculator-preview">
      <div className="calculator-preview-head">
        <div className="calculator-icon"><Calculator size={20} /></div>
        <div>
          <span>EV TOOL · DEMO CALCULATION</span>
          <strong>{product.name}</strong>
        </div>
        <span className="preview-status">DEMO</span>
      </div>

      <form onSubmit={calculate} className="calculator-form">
        {product.id === "rebar" && (
          <>
            <div className="calculator-input-group">
              <label htmlFor="rebar-diameter">Bar diameter</label>
              <select id="rebar-diameter" value={diameter} onChange={(e) => { setDiameter(Number(e.target.value)); setResult(null); }}>
                {[8, 10, 12, 16, 20].map((d) => <option key={d} value={d}>{d} mm</option>)}
              </select>
            </div>
            <div className="calculator-input-grid">
              <div className="calculator-input-group">
                <label htmlFor="rebar-length">Length per bar (m)</label>
                <input id="rebar-length" type="number" min="0.5" max="100" step="0.5" required value={length} onChange={(e) => { setLength(Number(e.target.value)); setResult(null); }} />
              </div>
              <div className="calculator-input-group">
                <label htmlFor="rebar-quantity">Number of bars</label>
                <input id="rebar-quantity" type="number" min="1" max="100000" step="1" required value={quantity} onChange={(e) => { setQuantity(Number(e.target.value)); setResult(null); }} />
              </div>
            </div>
          </>
        )}

        {product.id === "profiles" && (
          <>
            <div className="calculator-input-group">
              <label htmlFor="profile-type">Profile size class</label>
              <select id="profile-type" value={profileType} onChange={(e) => { setProfileType(e.target.value); setResult(null); }}>
                <option value="light">Light section</option>
                <option value="medium">Medium section</option>
                <option value="heavy">Heavy section</option>
              </select>
            </div>
            <div className="calculator-input-grid">
              <div className="calculator-input-group">
                <label htmlFor="profile-length">Length per piece (m)</label>
                <input id="profile-length" type="number" min="0.5" max="100" step="0.5" required value={length} onChange={(e) => { setLength(Number(e.target.value)); setResult(null); }} />
              </div>
              <div className="calculator-input-group">
                <label htmlFor="profile-quantity">Number of pieces</label>
                <input id="profile-quantity" type="number" min="1" max="100000" step="1" required value={quantity} onChange={(e) => { setQuantity(Number(e.target.value)); setResult(null); }} />
              </div>
            </div>
          </>
        )}

        {product.id === "fiber" && (
          <>
            <div className="calculator-input-group">
              <label htmlFor="fiber-type">Fibre type</label>
              <select id="fiber-type" value={fiberType} onChange={(e) => { setFiberType(e.target.value); setResult(null); }}>
                <option value="glass">AR glass fibre</option>
                <option value="pp">Polypropylene (PP) fibre</option>
              </select>
            </div>
            <div className="calculator-input-grid">
              <div className="calculator-input-group">
                <label htmlFor="fiber-dosage">Dosage (kg/m³)</label>
                <input id="fiber-dosage" type="number" min="0.1" max="100" step="0.1" required value={dosage} onChange={(e) => { setDosage(Number(e.target.value)); setResult(null); }} />
              </div>
              <div className="calculator-input-group">
                <label htmlFor="fiber-volume">Concrete volume (m³)</label>
                <input id="fiber-volume" type="number" min="0.1" max="100000" step="0.1" required value={volume} onChange={(e) => { setVolume(Number(e.target.value)); setResult(null); }} />
              </div>
            </div>
          </>
        )}

        {product.id === "bent" && (
          <>
            <div className="calculator-input-group">
              <label htmlFor="bent-diameter">Bar diameter</label>
              <select id="bent-diameter" value={diameter} onChange={(e) => { setDiameter(Number(e.target.value)); setResult(null); }}>
                {[8, 10, 12, 16, 20].map((d) => <option key={d} value={d}>{d} mm</option>)}
              </select>
            </div>
            <div className="calculator-input-grid">
              <div className="calculator-input-group">
                <label htmlFor="bent-length">Length per element (m)</label>
                <input id="bent-length" type="number" min="0.2" max="100" step="0.1" required value={length} onChange={(e) => { setLength(Number(e.target.value)); setResult(null); }} />
              </div>
              <div className="calculator-input-group">
                <label htmlFor="bent-quantity">Number of elements</label>
                <input id="bent-quantity" type="number" min="1" max="100000" step="1" required value={quantity} onChange={(e) => { setQuantity(Number(e.target.value)); setResult(null); }} />
              </div>
            </div>
          </>
        )}

        <button type="submit" className="button button--primary calculator-submit">
          Calculate estimate <ArrowRight size={16} />
        </button>
      </form>

      {result ? (
        <div className="calculator-results" aria-live="polite">
          <div className="calculator-result-metrics">
            <div className="calculator-result-cost">
              <span>ILLUSTRATIVE {product.name.toUpperCase()} COST</span>
              <strong>{formatINR(result.cost)}</strong>
              <small>Demo rate only</small>
            </div>
            <div className="calculator-result-savings">
              <span>INDICATIVE DIFFERENCE</span>
              <strong>{result.savings >= 0 ? `${result.savings}%` : `${Math.abs(result.savings)}% higher`}</strong>
              <small>Versus the reference product</small>
            </div>
            <div className="calculator-result-amount">
              <span>{result.savingsAmount >= 0 ? "INDICATIVE COST SAVED" : "INDICATIVE EXTRA COST"}</span>
              <strong>{formatINR(Math.abs(result.savingsAmount))}</strong>
              <small>Illustrative difference only</small>
            </div>
          </div>
          <div className="calculator-reference-line">Compared with <strong>{result.referenceName}</strong>: {formatINR(result.referenceCost)} (illustrative benchmark)</div>
          <a className="button button--whatsapp-estimate" href={whatsappHref} target="_blank" rel="noreferrer">
            <MessageCircle size={17} /> Discuss this estimate on WhatsApp <ArrowUpRight size={16} />
          </a>
        </div>
      ) : (
        <div className="calculator-empty-state">
          <CircleDollarSign size={19} />
          <span>Enter your project details, then calculate to see an illustrative estimate and WhatsApp enquiry option.</span>
        </div>
      )}
    </div>
  );
}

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
    }, 4800);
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
            <a href="#contact" className="button button--text">Discuss a project <MoveRight size={18} /></a>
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
              <div className="hero-floating-icon"><Layers3 size={20} /></div>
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
    href: "#contact",
  },
  {
    name: "GFRP Profiles",
    category: "STRUCTURAL PROFILES",
    short: "Composite profile options for frames, outdoor structures and fabrication.",
    variant: "profiles",
    href: "#contact",
  },
  {
    name: "Concrete Reinforcement Fiber",
    category: "CONCRETE TECHNOLOGY",
    short: "Dispersed fibre options for concrete crack-control and performance needs.",
    variant: "fibres",
    href: "#contact",
  },
  {
    name: "GFRP Bent Elements",
    category: "CUSTOM REINFORCEMENT",
    short: "Shaped reinforcement elements for suitable project drawings and layouts.",
    variant: "bent",
    href: "#contact",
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
        <div className="featured-product-grid">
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
          <a href="#contact" className="button button--primary featured-products-view-all">View all products <ArrowUpRight size={18} /></a>
        </div>
      </div>
    </section>
  );
}

function CalculatorSection() {
  const [activeProductId, setActiveProductId] = useState<ProductId>("rebar");
  const selectedProduct = CALCULATOR_PRODUCTS.find((product) => product.id === activeProductId) ?? CALCULATOR_PRODUCTS[0];

  return (
    <section className="calculator-section" id="calculator">
      <div className="container calculator-section-inner">
        <div className="calculator-section-intro">
          <div className="eyebrow eyebrow--light"><span className="eyebrow-line" /> PLAN WITH CLARITY</div>
          <h2>Estimate your requirement. <span>Explore the numbers.</span></h2>
        </div>

        <div className="calculator-workspace">
          <aside className="calculator-product-picker" aria-label="Choose a product calculator">
            <div className="calculator-picker-label">SELECT A PRODUCT</div>
            {CALCULATOR_PRODUCTS.map((product, index) => {
              const Icon = product.icon;
              return (
                <button key={product.id} type="button" className={`calculator-product-option${product.id === activeProductId ? " is-active" : ""}`} data-product={product.id} onClick={() => setActiveProductId(product.id)} aria-pressed={product.id === activeProductId}>
                  <span className="calculator-option-number">0{index + 1}</span>
                  <span className="calculator-option-icon"><Icon size={20} /></span>
                  <span className="calculator-option-copy">
                    <strong>{product.name}</strong>
                    <small>{product.description}</small>
                  </span>
                  <ChevronRight size={19} className="calculator-option-arrow" />
                </button>
              );
            })}
          </aside>
          <div className="calculator-active-tool">
            <ProductCalculator key={selectedProduct.id} product={selectedProduct} />
          </div>
        </div>
        <p className="calculator-global-disclaimer"><strong>Preview disclaimer:</strong> All displayed rates, reference costs and savings are illustrative placeholders for design testing. They are not Everspan prices, engineering advice or a quotation. The client must approve the formulas and benchmark rates before this calculator is used publicly.</p>
      </div>
    </section>
  );
}

export default function HomePage() {
  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi Everspan, I would like to discuss a product requirement. Please get in touch.",
  )}`;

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

            <a href="#contact" className="button button--primary">

              Get to know Everspan <ArrowUpRight size={17} />

            </a>

            <p className="content-note">Company history, quality process, certifications and project credentials will be added after client verification.</p>

          </div>

        </div>

      </section>

      <section className="section contact-section" id="contact">

        <div className="container contact-panel">

          <div className="xp-contact-rod" aria-hidden="true">

            <Rod len={760} d={54} dur={2.4} />

          </div>

          <div className="contact-panel-copy">

            <div className="eyebrow eyebrow--light">

              <span className="eyebrow-line" /> LET&apos;S TALK ABOUT YOUR PROJECT

            </div>

            <h2>

              Have a requirement? <span>Let&apos;s find the right fit.</span>

            </h2>

            <p>Share your product requirement, dimensions or application with our team. We&apos;ll help you take the next step.</p>

            <div className="contact-actions">

              <a href={whatsappHref} target="_blank" rel="noreferrer" className="button button--white">

                <MessageCircle size={17} /> Start a WhatsApp chat

              </a>

              <a href={`mailto:${siteConfig.email}`} className="contact-email-link">

                Or email our team <ArrowUpRight size={15} />

              </a>

            </div>

          </div>

          <div className="contact-panel-aside">

            <div className="contact-aside-number">LOCAL SUPPORT</div>

            <Construction size={32} strokeWidth={1.3} />

            <p>GFRP &amp; FRP product enquiries</p>

            <span>Hubballi, Karnataka, India</span>

            <a href={`tel:${siteConfig.phone}`}>

              {siteConfig.phoneDisplay} <ArrowUpRight size={15} />

            </a>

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

              <a href="/blogs" className="button button--primary view-all-blogs">

                View all blogs <ArrowUpRight size={17} />

              </a>

            </div>

          </div>

          <div className="insight-grid">

            {insightIdeas.map((insight) => (

              <article className="insight-card" key={insight.title}>

                <ImagePlaceholder label={`Editorial image for ${insight.title}`} variant={insight.variant} className="insight-image-placeholder" />

                <div className="insight-card-copy">

                  <div className="insight-meta">

                    <span>{insight.category}</span>

                    <span>{insight.time}</span>

                  </div>

                  <h3>{insight.title}</h3>

                  <p className="insight-note">Draft topic for the future Everspan knowledge centre</p>

                  <a href="#contact" aria-label={`Ask about: ${insight.title}`} className="insight-arrow">

                    <ArrowUpRight size={18} />

                  </a>

                </div>

              </article>

            ))}

          </div>

          <div className="insights-admin-note">

            <BookOpenText size={17} />

            <span>Blog publishing will be connected to the Everspan admin dashboard in a later build phase.</span>

          </div>

        </div>

      </section>

    </main>
  );
}
