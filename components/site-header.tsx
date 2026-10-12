import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, MapPin, Phone } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig } from "@/lib/site-data";

const navItems = [
  { label: "Products", href: "#products", hasMenu: true },
  { label: "Applications", href: "#applications", hasMenu: true },
  { label: "Calculator", href: "#calculator", hasMenu: false },
  { label: "Insights", href: "#insights", hasMenu: false },
  { label: "About", href: "#about", hasMenu: false },
];

export function SiteHeader() {
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span className="topbar-location"><MapPin size={13} strokeWidth={2.2} /> Hubballi, Karnataka, India</span>
          <span className="topbar-tagline">Composite solutions for modern construction</span>
          <a className="topbar-phone" href={`tel:${siteConfig.phone}`}><Phone size={13} /> {siteConfig.phoneDisplay}</a>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="#home" className="brand-link" aria-label="Everspan homepage">
            <Image src="/images/everspan-logo.png" alt="Everspan — Modern building needs modern construction" width={420} height={110} priority className="brand-logo" />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <a href={item.href} key={item.label} className="nav-link">
                {item.label}{item.hasMenu ? <ChevronDown size={14} strokeWidth={1.8} /> : null}
              </a>
            ))}
          </nav>
          <ThemeToggle />
          <a href="#contact" className="button button--nav">Get a Quote <ArrowUpRight size={16} /></a>
          <details className="mobile-nav">
            <summary aria-label="Open navigation menu"><span /><span /><span /></summary>
            <nav className="mobile-nav-panel" aria-label="Mobile navigation">
              {navItems.map((item) => <a href={item.href} key={item.label}>{item.label}</a>)}
              <a href="#contact" className="mobile-nav-cta">Get a Quote <ArrowUpRight size={16} /></a>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
