"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import {
  ArrowDownRight,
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
  MapPin,
  MessageCircle,
  MoveRight,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { applications, insightIdeas, products, siteConfig } from "@/lib/site-data";

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const hexToRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
function mixColor(a: string, b: string, t: number) {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`;
}

/* -------------------------------------------------------------------------- */
/* GFRP rod graphic (brand blues, helical wrap that keeps turning)            */
/* -------------------------------------------------------------------------- */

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
            {xs.map((x) => (
              <line key={x} x1={x.toFixed(2)} y1={-2} x2={(x + slant).toFixed(2)} y2={d + 2} />
            ))}
          </g>
          <g stroke="#BFD9FF" strokeOpacity=".4" strokeWidth={(d * 0.035).toFixed(2)}>
            {xs.map((x) => (
              <line key={x} x1={(x + step * 0.32).toFixed(2)} y1={-2} x2={(x + step * 0.32 + slant).toFixed(2)} y2={d + 2} />
            ))}
          </g>
        </g>
        <rect width={len} height={d} fill={`url(#${id}g)`} />
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Fibre cross-section (decorative inset in the About section)                */
/* -------------------------------------------------------------------------- */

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
    if (pts.every((p) => (p.x - x) ** 2 + (p.y - y) ** 2 >= 5.8 * 5.8)) pts.push({ x, y, r: 1.9 + r() * 0.9 });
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
          {FIBRES.map((p, i) => (
            <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={p.r.toFixed(1)} />
          ))}
        </g>
      </svg>
      <span>Inside a composite bar. Illustrative.</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Time test: scroll-driven comparison of steel and GFRP reinforcement        */
/* -------------------------------------------------------------------------- */

const BX = [30, 415];
const BY = 90;
const BW = 355;
const BH = 300;
const BAR = 325;
const BOT = BY + BH;
const barsX = (x0: number) => [0, 1, 2, 3].map((i) => x0 + 55 + i * 82);
const STEEL_X = barsX(BX[0]);
const GFRP_X = barsX(BX[1]);
const SPALL = `150,${BOT} 235,${BOT} 228,362 205,350 165,356`;

type Crack = { d: string; t0: number; span: number; stain?: number };
const CRACKS: Crack[] = (() => {
  const r = seeded(42);
  const jag = (x: number, y0: number, y1: number, j: number) => {
    let d = `M${x} ${y0}`;
    let cx = x;
    for (let y = y0 + 12; y < y1 + 12; y += 12) {
      cx += (r() - 0.5) * j;
      d += ` L${cx.toFixed(1)} ${Math.min(y, y1)}`;
    }
    return d;
  };
  const hjag = (x0: number, x1: number, y: number, j: number) => {
    let d = `M${x0} ${y}`;
    let cy = y;
    for (let x = x0 + 14; x < x1 + 14; x += 14) {
      cy += (r() - 0.5) * j;
      d += ` L${Math.min(x, x1)} ${cy.toFixed(1)}`;
    }
    return d;
  };
  const list: Crack[] = STEEL_X.map((x, k) => ({ d: jag(x, BAR, BOT, 16), t0: 0.2 + k * 0.06, span: 0.32, stain: x }));
  list.push({ d: hjag(STEEL_X[0] - 18, STEEL_X[3] + 18, BAR + 14, 5), t0: 0.44, span: 0.3 });
  list.push({ d: `M${STEEL_X[1]} ${BAR} L${STEEL_X[1] + 26} ${BAR + 28} L${STEEL_X[1] + 22} ${BAR + 50}`, t0: 0.5, span: 0.25 });
  list.push({ d: `M${STEEL_X[2]} ${BAR} L${STEEL_X[2] - 20} ${BAR + 26} L${STEEL_X[2] - 26} ${BAR + 52}`, t0: 0.54, span: 0.25 });
  return list;
})();

const MILESTONES = [
  { y: 0, title: "Day one", text: "Two slabs, poured the same way, with the same cover over the bars." },
  { y: 8, title: "Water and salts move in", text: "Moisture and chlorides slowly work through the concrete cover toward the reinforcement." },
  { y: 22, title: "Steel starts to rust", text: "Rust takes up more room than the steel it came from, so it pushes on the concrete around it. A GFRP bar has nothing to rust." },
  { y: 38, title: "Cracks open up", text: "Cracks reach the surface and let in more water and more salt, which speeds things up." },
  { y: 52, title: "Cover breaks away", text: "Pieces of concrete come loose and the steel is exposed. On the GFRP side the bars are unchanged." },
];

const START = 0.04;
const SPAN = 0.86;

function TimeTest() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [swap, setSwap] = useState(false);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const el = sectionRef.current;
      const stick = stickyRef.current;
      if (!el || !stick) return;
      const r = el.getBoundingClientRect();
      const total = r.height - stick.offsetHeight;
      if (total <= 0) return;
      setP(clamp((clamp(-r.top / total) - START) / SPAN));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const years = p * 60;
  let milestone = 0;
  MILESTONES.forEach((m, i) => {
    if (years >= m.y) milestone = i;
  });

  // Cross-fade the caption when the milestone changes.
  useEffect(() => {
    if (milestone === shown) return;
    setSwap(true);
    const t = window.setTimeout(() => {
      setShown(milestone);
      setSwap(false);
    }, 180);
    return () => window.clearTimeout(t);
  }, [milestone, shown]);

  const onScrub = (value: number) => {
    setP(value / 60); // works even where the page itself can't scroll (e.g. embedded previews)
    const el = sectionRef.current;
    const stick = stickyRef.current;
    if (!el || !stick) return;
    const r = el.getBoundingClientRect();
    const total = r.height - stick.offsetHeight;
    const top = window.scrollY + r.top + (START + (value / 60) * SPAN) * total;
    window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
  };

  const sp = clamp((p - 0.82) / 0.18);
  const status =
    p < 0.14 ? "Sound" : p < 0.37 ? "Salts reaching the bars" : p < 0.63 ? "Rust is swelling" : p < 0.86 ? "Concrete cracking" : "Cover breaking away";

  return (
    <section className="xp-time" id="time" ref={sectionRef} aria-label="Interactive comparison of steel and GFRP reinforcement over time">
      <div className="xp-time-sticky container" ref={stickyRef}>
        <div className="xp-time-copy">
          <div className="eyebrow eyebrow--light">
            <span className="eyebrow-line" /> WHY COMPOSITE REINFORCEMENT
          </div>
          <h2>
            Same slab. Same weather. <span>Different reinforcement.</span>
          </h2>
          <div className="xp-year">
            <b>{Math.round(years)}</b>
            <small>years in service</small>
          </div>
          <div className={`xp-cap${swap ? " is-swapping" : ""}`}>
            <h3>{MILESTONES[shown].title}</h3>
            <p>{MILESTONES[shown].text}</p>
          </div>
          <div className="xp-scrub">
            <label className="xp-sr" htmlFor="xp-years">
              Years in service
            </label>
            <input id="xp-years" type="range" min={0} max={60} step={1} value={Math.round(years)} onChange={(e) => onScrub(Number(e.target.value))} />
            <div>
              <span>Scroll or drag to move through time</span>
              <span>60 years</span>
            </div>
          </div>
        </div>

        <div className="xp-scene-wrap">
          <svg
            className="xp-scene"
            viewBox="0 0 800 470"
            role="img"
            aria-label="Cross-section of two concrete slabs. The steel-reinforced slab rusts, cracks and loses cover over time. The GFRP-reinforced slab stays unchanged."
          >
            <defs>
              <filter id="xpSoft" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" />
              </filter>
              <pattern id="xpAgg" width="52" height="52" patternUnits="userSpaceOnUse">
                <circle cx="8" cy="10" r="3" fill="#6F7C90" opacity=".45" />
                <circle cx="30" cy="6" r="2" fill="#fff" opacity=".4" />
                <circle cx="42" cy="22" r="3.6" fill="#6F7C90" opacity=".38" />
                <circle cx="18" cy="32" r="2.2" fill="#fff" opacity=".42" />
                <circle cx="34" cy="44" r="2.8" fill="#6F7C90" opacity=".45" />
                <circle cx="6" cy="46" r="1.8" fill="#fff" opacity=".38" />
                <circle cx="24" cy="20" r="1.4" fill="#566178" opacity=".5" />
              </pattern>
              <pattern id="xpHelix" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
                <line x1="0" y1="0" x2="0" y2="7" stroke="#09265D" strokeOpacity=".6" strokeWidth="2.4" />
              </pattern>
            </defs>

            {[0, 1].map((k) => (
              <g key={k}>
                <rect x={BX[k]} y={BY} width={BW} height={BH} rx="8" fill="#C5CFDC" />
                <rect x={BX[k]} y={BY} width={BW} height={BH} rx="8" fill="url(#xpAgg)" />
              </g>
            ))}

            <text x={BX[0]} y="56" fill="#fff" fontSize="21" fontWeight="700" fontFamily="Montserrat, Inter, Arial, sans-serif">
              Steel reinforcement
            </text>
            <text x={BX[0]} y="78" fill="#F0A57A" fontSize="14" fontWeight="600" fontFamily="Inter, Arial, sans-serif">
              {status}
            </text>
            <text x={BX[1]} y="56" fill="#fff" fontSize="21" fontWeight="700" fontFamily="Montserrat, Inter, Arial, sans-serif">
              GFRP reinforcement
            </text>
            <text x={BX[1]} y="78" fill="#9FC2F3" fontSize="14" fontWeight="600" fontFamily="Inter, Arial, sans-serif">
              Bars unchanged
            </text>

            <polygon points={SPALL} fill="#06152A" opacity={Math.min(1, sp * 6)} />

            {CRACKS.map((c, i) =>
              c.stain !== undefined ? (
                <ellipse key={`s${i}`} cx={c.stain} cy={BOT} rx="22" ry="8" fill="#A8552B" filter="url(#xpSoft)" opacity={clamp((p - c.t0) / c.span) * 0.75} />
              ) : null,
            )}

            {STEEL_X.map((x, k) => {
              const q = clamp((p - 0.1 - k * 0.03) / 0.5);
              return <circle key={`h${k}`} cx={x} cy={BAR} r={12 + q * 28} fill="#A8552B" opacity={q * 0.7} filter="url(#xpSoft)" />;
            })}
            {STEEL_X.map((x, k) => {
              const q = clamp((p - 0.08 - k * 0.03) / 0.55);
              return <circle key={`b${k}`} cx={x} cy={BAR} r={11 + q * 3.5} fill={mixColor("#8E9BAE", "#A8552B", q)} stroke="#5B6678" strokeWidth="1.5" />;
            })}

            {GFRP_X.map((x) => (
              <g key={x}>
                <circle cx={x} cy={BAR} r="11" fill="#84B9FF" />
                <circle cx={x} cy={BAR} r="11" fill="url(#xpHelix)" />
                <circle cx={x} cy={BAR} r="11" fill="none" stroke="#1456A0" strokeWidth="1.5" />
              </g>
            ))}

            {CRACKS.map((c, i) => {
              const q = clamp((p - c.t0) / c.span);
              return (
                <path
                  key={`c${i}`}
                  d={c.d}
                  pathLength={1}
                  fill="none"
                  stroke="#1B2536"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="1"
                  strokeDashoffset={1 - q}
                  opacity={q > 0 ? 1 : 0}
                />
              );
            })}

            <g
              style={{
                transformBox: "fill-box",
                transformOrigin: "50% 0",
                transform: `translateY(${(sp * 90).toFixed(1)}px) rotate(${(sp * 18).toFixed(1)}deg)`,
                opacity: 1 - clamp((sp - 0.45) * 1.9),
              }}
            >
              <polygon points={SPALL} fill="#C5CFDC" />
              <polygon points={SPALL} fill="url(#xpAgg)" />
              <polygon points={SPALL} fill="none" stroke="#4B5870" strokeWidth="2" strokeOpacity={sp > 0 ? 1 : 0} />
            </g>
          </svg>
          <p className="xp-fine">
            Illustrative sketch of corrosion-induced cracking in steel-reinforced concrete. Actual performance depends on environment, design, installation and applicable specifications.
          </p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Product panels                                                             */
/* -------------------------------------------------------------------------- */

function ProductPanels() {
  const [active, setActive] = useState(0);
  return (
    <div className="xp-panels">
      {products.map((product, i) => (
        <a
          key={product.name}
          href={product.href}
          className={`xp-panel${i === active ? " is-active" : ""}`}
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
          onClick={(e) => {
            // On touch devices the first tap opens the panel; the second follows the link.
            if (i !== active) {
              e.preventDefault();
              setActive(i);
            }
          }}
          aria-label={`${product.name}. ${product.short}`}
        >
          <ImagePlaceholder label={`${product.name} product image`} variant={product.variant} className="xp-panel-img" />
          <span className="xp-panel-num">{String(i + 1).padStart(2, "0")}</span>
          <span className="xp-panel-vname">{product.name}</span>
          <div className="xp-panel-body">
            <span className="xp-tag">{product.tag}</span>
            <h3>{product.name}</h3>
            <p>{product.short}</p>
            <span className="xp-panel-link">
              Explore product <ArrowRight size={15} />
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Calculator preview (inputs work; pricing stays pending client approval)    */
/* -------------------------------------------------------------------------- */

const DIAMETERS = [8, 10, 12, 16, 20];

function CalculatorPreview() {
  const [dia, setDia] = useState(12);
  const [len, setLen] = useState(6);
  const [qty, setQty] = useState(400);
  const total = new Intl.NumberFormat("en-IN").format(len * qty);

  return (
    <div className="calculator-preview" aria-label="Calculator preview">
      <div className="calculator-preview-head">
        <div className="calculator-icon">
          <Calculator size={20} />
        </div>
        <div>
          <span>EV TOOL · COST PLANNING</span>
          <strong>Cost comparison</strong>
        </div>
        <span className="preview-status">PREVIEW</span>
      </div>

      <div className="xp-field">
        <div className="xp-field-label" id="xp-dia-label">
          Bar diameter
        </div>
        <div className="xp-seg" role="radiogroup" aria-labelledby="xp-dia-label">
          {DIAMETERS.map((d) => (
            <button key={d} type="button" role="radio" aria-checked={dia === d} className={dia === d ? "is-on" : ""} onClick={() => setDia(d)}>
              {d} mm
            </button>
          ))}
        </div>
      </div>
      <div className="xp-field">
        <label className="xp-field-label" htmlFor="xp-len">
          Length per bar <output>{len} m</output>
        </label>
        <input id="xp-len" type="range" min={1} max={12} step={0.5} value={len} onChange={(e) => setLen(Number(e.target.value))} />
      </div>
      <div className="xp-field">
        <label className="xp-field-label" htmlFor="xp-qty">
          Number of bars <output>{new Intl.NumberFormat("en-IN").format(qty)}</output>
        </label>
        <input id="xp-qty" type="range" min={10} max={2000} step={10} value={qty} onChange={(e) => setQty(Number(e.target.value))} />
      </div>

      <div className="xp-total">
        <span>TOTAL RUNNING LENGTH</span>
        <strong>{total} m</strong>
        <small>
          {new Intl.NumberFormat("en-IN").format(qty)} bars · {dia} mm · {len} m each
        </small>
      </div>

      <div className="preview-result-row">
        <div>
          <span>ESTIMATED PRODUCT COST</span>
          <strong>₹ — — —</strong>
        </div>
        <div>
          <span>POTENTIAL SAVINGS</span>
          <strong>— %</strong>
        </div>
      </div>
      <div className="preview-foot">
        <CircleDollarSign size={16} />
        <span>Indicative estimates. Final pricing is confirmed by the Everspan team.</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export default function HomePage() {
  const applicationTrackRef = useRef<HTMLDivElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const [appProgress, setAppProgress] = useState(0);

  const scrollApplications = (direction: -1 | 1) => {
    const track = applicationTrackRef.current;
    if (!track) return;
    const firstCard = track.querySelector<HTMLElement>(".application-card");
    const cardWidth = firstCard?.getBoundingClientRect().width ?? 320;
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 18;
    track.scrollBy({ left: direction * (cardWidth + gap), behavior: "smooth" });
  };

  const onApplicationsScroll = () => {
    const track = applicationTrackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setAppProgress(max > 0 ? track.scrollLeft / max : 0);
  };

  const onHeroMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = heroMediaRef.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
  };
  const onHeroLeave = () => {
    const el = heroMediaRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi Everspan, I would like to discuss a product requirement. Please get in touch.",
  )}`;

  return (
    <main id="home">
      {/* ------------------------------ HERO ------------------------------ */}
      <section className="hero-section">
        <div className="hero-orb hero-orb--one" aria-hidden="true" />
        <div className="hero-orb hero-orb--two" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow xp-rise" style={{ "--d": "0s" } as CSSProperties}>
              <span className="eyebrow-line" /> ADVANCED COMPOSITE SOLUTIONS
            </div>
            <h1 aria-label="Build beyond the limits of traditional materials.">
              <span className="xp-ln" aria-hidden="true">
                <span style={{ "--i": 0 } as CSSProperties}>Build beyond the limits of</span>
              </span>
              <span className="xp-ln" aria-hidden="true">
                <span style={{ "--i": 1 } as CSSProperties}>
                  <em>traditional materials.</em>
                </span>
              </span>
            </h1>
            <p className="hero-description xp-rise" style={{ "--d": ".55s" } as CSSProperties}>
              Explore GFRP and FRP construction products designed for modern infrastructure, civil works and industrial applications.
            </p>
            <div className="hero-actions xp-rise" style={{ "--d": ".7s" } as CSSProperties}>
              <a href="#products" className="button button--primary">
                Explore products <ArrowUpRight size={17} />
              </a>
              <a href="#contact" className="button button--text">
                Discuss a project <MoveRight size={18} />
              </a>
            </div>
            <div className="hero-note xp-rise" style={{ "--d": ".85s" } as CSSProperties}>
              <span className="hero-note-dot" /> Supporting construction needs from Hubballi, Karnataka
            </div>
          </div>

          <div className="hero-media-wrap" ref={heroMediaRef} onPointerMove={onHeroMove} onPointerLeave={onHeroLeave}>
            <div className="hero-media-frame">
              <ImagePlaceholder label="Construction / product hero photograph" variant="hero" className="hero-image-placeholder" />
              <div className="hero-media-index">
                <i /> MATERIALS FOR WHAT&apos;S NEXT
              </div>
              <div className="xp-chip">
                <MapPin size={14} /> Hubballi, Karnataka
              </div>
              <div className="hero-floating-card">
                <div className="hero-floating-icon">
                  <Layers3 size={20} />
                </div>
                <div>
                  <strong>GFRP &amp; FRP solutions</strong>
                  <span>For a range of project needs</span>
                </div>
                <ArrowUpRight size={17} className="floating-card-arrow" />
              </div>
            </div>
            <div className="hero-side-label">ENGINEERED FOR MODERN CONSTRUCTION</div>
          </div>
        </div>
        <div className="container hero-bottomline">
          <span>COMPOSITE MATERIALS</span>
          <span>CONSTRUCTION SYSTEMS</span>
          <span>PROJECT-LED SOLUTIONS</span>
          <ArrowDownRight size={17} />
        </div>
      </section>

      {/* ---------------------------- BENEFITS ---------------------------- */}
      <section className="benefit-strip" aria-label="Product benefits">
        <div className="container benefit-grid">
          <div className="benefit-item">
            <ShieldCheck size={22} />
            <div>
              <strong>Corrosion-aware solutions</strong>
              <span>Options for demanding environments</span>
            </div>
          </div>
          <div className="benefit-item">
            <Feather size={22} />
            <div>
              <strong>Lightweight materials</strong>
              <span>Designed for easier handling</span>
            </div>
          </div>
          <div className="benefit-item">
            <BadgeCheck size={22} />
            <div>
              <strong>Built for service life</strong>
              <span>Explore low-maintenance options</span>
            </div>
          </div>
          <div className="benefit-item">
            <Wrench size={22} />
            <div>
              <strong>Application-led range</strong>
              <span>Products for varied project needs</span>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------- TIME TEST ---------------------------- */}
      <TimeTest />

      {/* ----------------------------- PRODUCTS --------------------------- */}
      <section className="section products-section" id="products">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <div className="eyebrow eyebrow--blue">PRODUCT PORTFOLIO</div>
              <h2>
                Materials for a more <span>considered build.</span>
              </h2>
            </div>
            <div className="section-heading-aside">
              <p>Explore selected GFRP and FRP product families for reinforcement, infrastructure and structural applications.</p>
              <a href="#contact" className="text-link">
                Ask about a product <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <ProductPanels />
          <div className="section-end-link">
            <span>Need help identifying the right material?</span>
            <a href="#contact" className="button button--outline">
              Talk to our team <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* -------------------------- APPLICATIONS -------------------------- */}
      <section className="section applications-section" id="applications">
        <div className="container">
          <div className="section-heading-row applications-heading">
            <div>
              <div className="eyebrow eyebrow--blue">WHERE OUR PRODUCTS FIT</div>
              <h2>
                One portfolio. <span>Many applications.</span>
              </h2>
            </div>
            <p>Find product possibilities by the kind of project you are planning. Final suitability should be confirmed against your project specifications.</p>
          </div>
          <div className="application-carousel-toolbar">
            <div className="application-carousel-hint">
              <span className="application-live-dot" /> Explore by project type <span className="application-carousel-divider" /> Swipe or use the arrows
            </div>
            <div className="application-carousel-controls" aria-label="Application carousel controls">
              <button type="button" onClick={() => scrollApplications(-1)} aria-label="Previous applications">
                <ChevronLeft size={20} />
              </button>
              <button type="button" onClick={() => scrollApplications(1)} aria-label="Next applications">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          <div className="application-grid application-carousel-track" ref={applicationTrackRef} onScroll={onApplicationsScroll} aria-label="Project applications">
            {applications.map((application) => (
              <a className="application-card" href="#contact" key={application.title}>
                <div className="application-card-top">
                  <span>APPLICATION AREA</span>
                  <ArrowUpRight size={18} />
                </div>
                <ImagePlaceholder label={`${application.title} project image`} variant={application.variant} className="application-image-placeholder" />
                <div className="application-card-copy">
                  <h3>{application.title}</h3>
                  <p>{application.description}</p>
                  <span className="application-more">
                    Discuss this application <ChevronRight size={15} />
                  </span>
                </div>
              </a>
            ))}
          </div>
          <div className="xp-progress" aria-hidden="true">
            <i style={{ transform: `scaleX(${Math.max(0.12, appProgress)})` }} />
          </div>
          <div className="application-footnote">
            <span className="footnote-mark">i</span>
            <p>Application examples shown for orientation. Material selection and performance depend on project design, installation conditions and applicable specifications.</p>
          </div>
        </div>
      </section>

      {/* ------------------------------ ABOUT ----------------------------- */}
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

      {/* --------------------------- CALCULATOR --------------------------- */}
      <section className="calculator-section" id="calculator">
        <div className="container calculator-shell">
          <div className="calculator-copy">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-line" /> PLAN WITH CLARITY
            </div>
            <h2>
              Understand the cost. <span>See the difference.</span>
            </h2>
            <p>Use the upcoming savings calculator to estimate product cost and compare it with a reference material cost using your project dimensions.</p>
            <a href="#contact" className="button button--white">
              Ask about your project <ArrowUpRight size={17} />
            </a>
            <div className="calculator-disclaimer">Calculator values and savings comparisons will be based on pricing rules approved by Everspan.</div>
          </div>
          <CalculatorPreview />
        </div>
      </section>

      {/* ----------------------------- INSIGHTS --------------------------- */}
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
              <a href="#contact" className="text-link">
                Suggest a topic <ArrowUpRight size={16} />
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

      {/* ------------------------------ CONTACT --------------------------- */}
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
    </main>
  );
}