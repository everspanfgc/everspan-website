"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Download,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Search,
  Truck,
  X,
} from "lucide-react";
import { siteConfig, socialProfiles } from "@/lib/site-data";
import { ThemeToggle } from "@/components/theme-toggle";

type MenuKey = "products" | "company" | "calculators";

type ProductLink = { name: string; href: string; note?: string };
type ProductGroup = { title: string; items: ProductLink[] };

const productGroups: ProductGroup[] = [
  {
    title: "GFRP Reinforcement & Profiles",
    items: [
      { name: "GFRP Rebar", href: "/products/gfrp-rebar/" },
      { name: "GFRP Bent Elements", href: "/products/gfrp-bent-element/" },
      { name: "FRP Profiles", href: "/products/gfrp-profile/" },
      { name: "Concrete Fiber", href: "/products/concrete-fibers/" },
      { name: "Fibre Glass Mesh", href: "/products/frp-mesh-for-plastering/" },
      { name: "GFRP Mesh", href: "/products/gfrp-mesh/" },
    ],
  },
  {
    title: "FRP Infrastructure & Fabrication",
    items: [
      { name: "FRP Manhole Covers", href: "/products/frp-manhole-covers/" },
      { name: "FRP Jali for Bathroom", href: "/products/frp-jali-bathroom/" },
      { name: "FRP Cable Tray", href: "/products/frp-cable-tray/" },
      { name: "FRP Moulded Grating", href: "/products/frp-moulded-grating/" },
      { name: "FRP Handrails", href: "/products/frp-handrails/" },
      { name: "FRP Benches", href: "/products/frp-benches/" },
    ],
  },
  {
    title: "Construction Materials",
    items: [
      { name: "Ready Plaster", href: "/products/ready-plaster/" },
      { name: "Block Joint Mortar", href: "/products/block-joint/" },
    ],
  },
];

const companyLinks: ProductLink[] = [
  { name: "About Us", href: "/about/" },
  { name: "Resources", href: "/resources/" },
  { name: "Blogs", href: "/blogs/" },
  { name: "FAQs", href: "/faqs/" },
];

const calculatorLinks: ProductLink[] = [
  { name: "GFRP Rebar", href: "/products/gfrp-rebar/#calculator" },
  { name: "Concrete Fiber", href: "/products/concrete-fibers/#calculator" },
];

const tickerItems = [
  "One stop solution for newage construction material",
  "Full range of FRP products",
  "BIS Certified",
];

function MenuArrow({ open }: { open: boolean }) {
  return <ChevronDown size={14} strokeWidth={1.8} className={`es-chevron${open ? " is-open" : ""}`} aria-hidden="true" />;
}

function DropdownLinkList({ items, close }: { items: ProductLink[]; close: () => void }) {
  return (
    <div className="es-dropdown-link-list">
      {items.map((item) => (
        <a href={item.href} key={item.name} onClick={close} className="es-dropdown-link">
          <span>{item.name}</span>
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

function SiteSearchForm() {
  return (
    <form className="es-search-panel" action="/search/" method="get" role="search">
      <label htmlFor="everspan-site-search">Search products and resources</label>
      <div className="es-search-field-row">
        <Search size={18} aria-hidden="true" />
        <input id="everspan-site-search" name="q" type="search" placeholder="Try GFRP rebar, FRP manhole covers…" autoFocus />
        <button type="submit">Search <ArrowRight size={15} /></button>
      </div>
    </form>
  );
}

export function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const productsDropdownRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const closeProductsOnOutsidePointer = (event: PointerEvent) => {
      if (
        openMenu === "products"
        && event.target instanceof Node
        && !productsDropdownRef.current?.contains(event.target)
      ) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("pointerdown", closeProductsOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeProductsOnOutsidePointer);
  }, [openMenu]);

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
              className="es-brand-logo es-brand-logo--light"
            />
            <Image
              src="/images/everspan-logo-dark.png"
              alt="Everspan dark logo"
              width={420}
              height={110}
              priority
              className="es-brand-logo es-brand-logo--dark"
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
                <a href={socialProfiles.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram">
                  <Instagram size={16} aria-hidden="true" />
                </a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
                  <Linkedin size={16} aria-hidden="true" />
                </a>
                <ThemeToggle />
              </div>
            </div>

            <nav className="es-main-nav" aria-label="Main navigation">
              <Link href="/#home" className="es-nav-label" onClick={closeMenus}>Home</Link>

              <div className={`es-nav-dropdown es-nav-company${openMenu === "company" ? " is-open" : ""}`} onMouseEnter={() => setOpenMenu((current) => current === "products" ? current : "company")} onMouseLeave={() => setOpenMenu((current) => current === "company" ? null : current)}>
                <button type="button" className="es-nav-trigger" aria-expanded={openMenu === "company"} onClick={() => toggleMenu("company")}>
                  <span>Company</span><MenuArrow open={openMenu === "company"} />
                </button>
                <div className="es-dropdown-panel es-compact-menu es-company-menu">
                  <DropdownLinkList items={companyLinks} close={closeMenus} />
                </div>
              </div>

              <div ref={productsDropdownRef} className={`es-nav-dropdown es-nav-products${openMenu === "products" ? " is-open" : ""}`} onMouseEnter={() => setOpenMenu("products")}>
                <button type="button" className="es-nav-trigger" aria-haspopup="true" aria-expanded={openMenu === "products"} aria-controls="products-menu" onClick={() => { setSearchOpen(false); setOpenMenu("products"); }}>
                  <span>Products</span><MenuArrow open={openMenu === "products"} />
                </button>
                <div className="es-dropdown-panel es-mega-menu" id="products-menu">
                  <div className="es-product-menu-groups">
                    {productGroups.map((group) => (
                      <div className="es-product-menu-group" key={group.title}>
                        <p className="es-product-menu-heading">{group.title}</p>
                        {group.items.map((item) => (
                          <a href={item.href} key={item.name} className="es-dropdown-link" onClick={closeMenus}>
                            <span>{item.name}</span>
                            <ArrowRight size={13} aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <Link href="/applications/" className="es-nav-label" onClick={closeMenus}>Applications</Link>
              <div className={`es-nav-dropdown es-nav-calculators${openMenu === "calculators" ? " is-open" : ""}`} onMouseEnter={() => setOpenMenu((current) => current === "products" ? current : "calculators")} onMouseLeave={() => setOpenMenu((current) => current === "calculators" ? null : current)}>
                <button type="button" className="es-nav-trigger" aria-haspopup="true" aria-expanded={openMenu === "calculators"} aria-controls="calculators-menu" onClick={() => toggleMenu("calculators")}>
                  <span>Calculators</span><MenuArrow open={openMenu === "calculators"} />
                </button>
                <div className="es-dropdown-panel es-compact-menu" id="calculators-menu">
                  <DropdownLinkList items={calculatorLinks} close={closeMenus} />
                </div>
              </div>
              <a href="/contact/" className="es-nav-label" onClick={closeMenus}>Contact Us</a>

              <button type="button" className={`es-search-button${searchOpen ? " is-active" : ""}`} aria-label={searchOpen ? "Close search" : "Search the website"} aria-expanded={searchOpen} onClick={() => { setOpenMenu(null); setSearchOpen((open) => !open); }}>
                {searchOpen ? <X size={19} /> : <Search size={20} />}
              </button>
              <a href="/get-a-quote/" className="button button--nav es-quote-button" onClick={closeMenus}>Get a Quote <ArrowUpRight size={16} /></a>
              <a href="/catalogue/Everspan_Catalogue.pdf" download className="button button--nav es-catalogue-download" onClick={closeMenus}>
                <Download size={16} aria-hidden="true" /><span>Download Catalogue</span>
              </a>
            </nav>
          </div>

          <div className="es-mobile-actions">
            <ThemeToggle />
            <button type="button" className="es-mobile-menu-toggle" aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileOpen} onClick={() => { setSearchOpen(false); setMobileOpen((open) => !open); }}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {searchOpen && !mobileOpen ? <SiteSearchForm /> : null}

        {mobileOpen ? (
          <nav className="es-mobile-panel" aria-label="Mobile navigation">
            <button type="button" className="es-mobile-search-button" aria-label={searchOpen ? "Close search" : "Search the website"} aria-expanded={searchOpen} onClick={() => { setOpenMenu(null); setSearchOpen((open) => !open); }}>
              {searchOpen ? <X size={19} /> : <Search size={20} />}
              <span>{searchOpen ? "Close search" : "Search"}</span>
            </button>
            {searchOpen ? <SiteSearchForm /> : null}
            <Link className="es-mobile-direct-link" href="/#home" onClick={closeMenus}>Home</Link>
            <details className="es-mobile-disclosure">
              <summary>Company <ChevronDown size={16} /></summary>
              <DropdownLinkList items={companyLinks} close={closeMenus} />
            </details>
            <details className="es-mobile-disclosure">
              <summary>Products <ChevronDown size={16} /></summary>
              {productGroups.map((group) => (
                <div className="es-mobile-product-group" key={group.title}>
                  <span>{group.title}</span>
                  {group.items.map((item) => <a href={item.href} key={item.name} onClick={closeMenus}>{item.name}</a>)}
                </div>
              ))}
            </details>
            <Link className="es-mobile-direct-link" href="/applications/" onClick={closeMenus}>Applications</Link>
            <details className="es-mobile-disclosure">
              <summary>Calculators <ChevronDown size={16} /></summary>
              <DropdownLinkList items={calculatorLinks} close={closeMenus} />
            </details>
            <a className="es-mobile-direct-link" href="/contact/" onClick={closeMenus}>Contact Us</a>
            <a href="/get-a-quote/" className="es-mobile-quote" onClick={closeMenus}>Get a Quote <ArrowUpRight size={16} /></a>
            <a href="/catalogue/Everspan_Catalogue.pdf" download className="es-mobile-quote es-mobile-download" onClick={closeMenus}>
              Download Catalogue <Download size={16} />
            </a>
            <div className="es-mobile-contact-row">
              <a href={`tel:${siteConfig.phone}`} aria-label="Call Everspan"><Phone size={16} /> Call</a>
              <a href={`mailto:${siteConfig.email}`} aria-label="Email Everspan"><Mail size={16} /> Email</a>
              <a href={socialProfiles.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16} /></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
            </div>
          </nav>
        ) : null}
      </header>
    </>
  );
}
