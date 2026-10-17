"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Search,
  Truck,
  X,
} from "lucide-react";
import { siteConfig } from "@/lib/site-data";
import { ThemeToggle } from "@/components/theme-toggle";

type MenuKey = "products" | "calculators" | "catalogues" | "company";

type ProductLink = { name: string; href: string; note?: string };
type ProductGroup = { title: string; items: ProductLink[] };

const productGroups: ProductGroup[] = [
  {
    title: "GFRP Reinforcement & Profiles",
    items: [
      { name: "GFRP Rebar", href: "/products/gfrp-rebar" },
      { name: "GFRP Bent Element", href: "/products/gfrp-bent-element" },
      { name: "GFRP Profile", href: "/products/gfrp-profile" },
      { name: "Concrete Fibers", href: "/products/concrete-fibers" },
      { name: "GFRP Mesh", href: "/products/gfrp-mesh" },
      { name: "FRP Mesh for Plastering", href: "/products/frp-mesh-for-plastering" },
    ],
  },
  {
    title: "FRP Infrastructure & Fabrication",
    items: [
      { name: "FRP Manhole Covers", href: "/products/frp-manhole-covers" },
      { name: "FRP Jali for Bathroom", href: "/products/frp-jali-bathroom" },
      { name: "FRP Benches", href: "/products/frp-benches" },
      { name: "FRP Cable Tray", href: "/products/frp-cable-tray" },
      { name: "FRP Moulded Grating", href: "/products/frp-moulded-grating" },
      { name: "FRP Handrails", href: "/products/frp-handrails" },
    ],
  },
  {
    title: "Construction Materials",
    items: [
      { name: "Nanocon Mix", href: "/products/nanocon-mix", note: "Concrete admixture" },
      { name: "Cement", href: "/products/cement" },
      { name: "Gypsum Plaster", href: "/products/gypsum-plaster" },
    ],
  },
];

const calculatorLinks: ProductLink[] = [
  { name: "GFRP Rebar Calculator", href: "/products/gfrp-rebar#calculator" },
  { name: "GFRP Profile Calculator", href: "/products/gfrp-profile#calculator" },
  { name: "Concrete Fiber Calculator", href: "/products/concrete-fibers#calculator" },
  { name: "GFRP Bent Element Calculator", href: "/products/gfrp-bent-element#calculator" },
];

const catalogueLinks = [
  { name: "Everspan Product Catalogue (PDF)", href: "/catalogues/everspan-product-catalogue.pdf" },
];

const companyLinks: ProductLink[] = [
  { name: "About Us", href: "/#about" },
  { name: "Resources", href: "/resources" },
  { name: "Blogs", href: "/blogs" },
  { name: "FAQs", href: "/faqs" },
];

const tickerItems = [
  "One stop solution for newage construction material",
  "Full range of FRP products",
];

function MenuArrow({ open }: { open: boolean }) {
  return <ChevronDown size={14} strokeWidth={1.8} className={`es-chevron${open ? " is-open" : ""}`} aria-hidden="true" />;
}

function DropdownLinkList({ items, close }: { items: ProductLink[]; close: () => void }) {
  return (
    <div className="es-dropdown-link-list">
      {items.map((item) => (
        <Link href={item.href} key={item.name} onClick={close} className="es-dropdown-link">
          <span>{item.name}</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}

export function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenus = () => {
    setOpenMenu(null);
    setSearchOpen(false);
    setMobileOpen(false);
  };

  const toggleMenu = (key: MenuKey) => {
    setSearchOpen(false);
    setOpenMenu((current) => (current === key ? null : key));
  };

  return (
    <>
      <div className="es-promo-ticker" aria-label="Everspan highlights">
        <div className="es-ticker-track">
          {[0, 1, 2, 3, 4, 5].map((copy) => (
            <div className="es-ticker-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {tickerItems.map((item) => (
                <span className="es-ticker-item" key={item}>
                  {item}
                  <span className="es-ticker-star" aria-hidden="true">●</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <header className="site-header es-site-header" onKeyDown={(event) => event.key === "Escape" && closeMenus()}>
        <div className="container es-header-layout">
          <Link href="/#home" className="es-brand-link" aria-label="Everspan homepage" onClick={closeMenus}>
            <Image
              src="/images/everspan-logo.png"
              alt="Everspan — Modern building needs modern construction"
              width={420}
              height={110}
              priority
              className="es-brand-logo"
            />
          </Link>

          <div className="es-header-content">
            <div className="es-meta-strip">
              <div className="es-meta-contact">
                <a href={`tel:${siteConfig.phone}`} className="es-meta-link">
                  <Phone size={14} aria-hidden="true" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
                <a href={`mailto:${siteConfig.email}`} className="es-meta-link es-meta-email">
                  <Mail size={15} aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
                <span className="es-shipping-note">
                  <Truck size={16} aria-hidden="true" />
                  <span>Pan-India and worldwide shipping</span>
                </span>
              </div>
              <div className="es-social-links" aria-label="Social media and display settings">
                {/* Replace these platform homepages with Everspan's official profiles when the client supplies them. */}
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram">
                  <Instagram size={16} aria-hidden="true" />
                </a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
                  <Linkedin size={16} aria-hidden="true" />
                </a>
                <ThemeToggle />
              </div>
            </div>

            <nav className="es-main-nav" aria-label="Main navigation">
              <Link href="/" className="es-nav-label" onClick={closeMenus}>Home</Link>

              <div className={`es-nav-dropdown es-nav-company${openMenu === "company" ? " is-open" : ""}`} onMouseEnter={() => setOpenMenu("company")} onMouseLeave={() => setOpenMenu(null)}>
                <button type="button" className="es-nav-trigger" aria-expanded={openMenu === "company"} onClick={() => toggleMenu("company")}>
                  <span>Company</span><MenuArrow open={openMenu === "company"} />
                </button>
                <div className="es-dropdown-panel es-compact-menu es-company-menu">
                  <DropdownLinkList items={companyLinks} close={closeMenus} />
                </div>
              </div>

              <div className={`es-nav-dropdown es-nav-products${openMenu === "products" ? " is-open" : ""}`} onMouseEnter={() => setOpenMenu("products")} onMouseLeave={() => setOpenMenu(null)}>
                <div className="es-nav-split">
                  <Link href="/products" className="es-nav-label" onClick={closeMenus}>Products</Link>
                  <button type="button" className="es-nav-arrow-button" aria-label="Open products menu" aria-expanded={openMenu === "products"} onClick={() => toggleMenu("products")}>
                    <MenuArrow open={openMenu === "products"} />
                  </button>
                </div>
                <div className="es-dropdown-panel es-mega-menu">
                  <Link href="/products" className="es-dropdown-link es-all-products-link" onClick={closeMenus}>View All Products <ArrowUpRight size={16} /></Link>
                  <div className="es-product-menu-groups">
                    {productGroups.map((group) => (
                      <div className="es-product-menu-group" key={group.title}>
                        <h3>{group.title}</h3>
                        {group.items.map((item) => (
                          <Link href={item.href} key={item.name} className="es-dropdown-link" onClick={closeMenus}>
                            <span>{item.name}</span>
                            <ArrowRight size={13} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className={`es-nav-dropdown es-nav-calculator${openMenu === "calculators" ? " is-open" : ""}`} onMouseEnter={() => setOpenMenu("calculators")} onMouseLeave={() => setOpenMenu(null)}>
                <div className="es-nav-split">
                  <Link href="/#calculator" className="es-nav-label" onClick={closeMenus}>Calculator</Link>
                  <button type="button" className="es-nav-arrow-button" aria-label="Open calculator menu" aria-expanded={openMenu === "calculators"} onClick={() => toggleMenu("calculators")}>
                    <MenuArrow open={openMenu === "calculators"} />
                  </button>
                </div>
                <div className="es-dropdown-panel es-compact-menu">
                  <DropdownLinkList items={calculatorLinks} close={closeMenus} />
                </div>
              </div>

              <div className={`es-nav-dropdown es-nav-catalogues${openMenu === "catalogues" ? " is-open" : ""}`} onMouseEnter={() => setOpenMenu("catalogues")} onMouseLeave={() => setOpenMenu(null)}>
                <button type="button" className="es-nav-trigger" aria-expanded={openMenu === "catalogues"} onClick={() => toggleMenu("catalogues")}>
                  <span>View Catalogue</span><MenuArrow open={openMenu === "catalogues"} />
                </button>
                <div className="es-dropdown-panel es-compact-menu">
                  {catalogueLinks.map((item) => (
                    <a key={item.name} href={item.href} target="_blank" rel="noreferrer" className="es-dropdown-link" onClick={closeMenus}>
                      <span>{item.name}</span><ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              <button type="button" className={`es-search-button${searchOpen ? " is-active" : ""}`} aria-label={searchOpen ? "Close search" : "Search the website"} aria-expanded={searchOpen} onClick={() => { setOpenMenu(null); setSearchOpen((open) => !open); }}>
                {searchOpen ? <X size={19} /> : <Search size={20} />}
              </button>
              <Link href="/#contact" className="button button--nav es-quote-button" onClick={closeMenus}>Get a Quote <ArrowUpRight size={16} /></Link>
            </nav>
          </div>

          <div className="es-mobile-actions">
            <ThemeToggle />
            <button type="button" className="es-search-button" aria-label={searchOpen ? "Close search" : "Search the website"} aria-expanded={searchOpen} onClick={() => { setOpenMenu(null); setSearchOpen((open) => !open); }}>
              {searchOpen ? <X size={19} /> : <Search size={20} />}
            </button>
            <button type="button" className="es-mobile-menu-toggle" aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileOpen} onClick={() => { setSearchOpen(false); setMobileOpen((open) => !open); }}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {searchOpen ? (
          <form className="es-search-panel" action="/products" method="get" role="search" onSubmit={() => { setSearchOpen(false); setMobileOpen(false); }}>
            <label htmlFor="everspan-site-search">Search products and resources</label>
            <div className="es-search-field-row">
              <Search size={18} aria-hidden="true" />
              <input id="everspan-site-search" name="q" type="search" placeholder="Try GFRP rebar, FRP manhole covers…" autoFocus />
              <button type="submit">Search <ArrowRight size={15} /></button>
            </div>
          </form>
        ) : null}

        {mobileOpen ? (
          <nav className="es-mobile-panel" aria-label="Mobile navigation">
            <Link className="es-mobile-direct-link" href="/" onClick={closeMenus}>Home</Link>
            <details className="es-mobile-disclosure">
              <summary>Company <ChevronDown size={16} /></summary>
              <DropdownLinkList items={companyLinks} close={closeMenus} />
            </details>
            <details className="es-mobile-disclosure">
              <summary>Products <ChevronDown size={16} /></summary>
              <Link href="/products" className="es-mobile-all-link" onClick={closeMenus}>View all products <ArrowUpRight size={14} /></Link>
              {productGroups.map((group) => (
                <div className="es-mobile-product-group" key={group.title}>
                  <span>{group.title}</span>
                  {group.items.map((item) => <Link href={item.href} key={item.name} onClick={closeMenus}>{item.name}</Link>)}
                </div>
              ))}
            </details>
            <details className="es-mobile-disclosure">
              <summary>Calculator <ChevronDown size={16} /></summary>
              <DropdownLinkList items={calculatorLinks} close={closeMenus} />
            </details>
            <details className="es-mobile-disclosure">
              <summary>View Catalogue <ChevronDown size={16} /></summary>
              {catalogueLinks.map((item) => <a key={item.name} href={item.href} target="_blank" rel="noreferrer" onClick={closeMenus}>{item.name}</a>)}
            </details>
            <a href="/#contact" className="es-mobile-quote" onClick={closeMenus}>Get a Quote <ArrowUpRight size={16} /></a>
            <div className="es-mobile-contact-row">
              <a href={`tel:${siteConfig.phone}`} aria-label="Call Everspan"><Phone size={16} /> Call</a>
              <a href={`mailto:${siteConfig.email}`} aria-label="Email Everspan"><Mail size={16} /> Email</a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16} /></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
            </div>
          </nav>
        ) : null}
      </header>
    </>
  );
}
