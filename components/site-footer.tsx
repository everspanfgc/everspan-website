import Image from "next/image";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Image src="/images/everspan-logo.png" alt="Everspan" width={340} height={90} className="footer-logo" />
          <p>Composite construction products for projects that demand thoughtful material choices.</p>
          <a className="footer-text-link" href="#products">Explore products <ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-column">
          <h3>Explore</h3>
          <a href="#products">Products</a>
          <a href="#applications">Applications</a>
          <a href="#calculator">Savings calculator</a>
          <a href="#insights">Insights</a>
        </div>
        <div className="footer-column">
          <h3>Company</h3>
          <a href="#about">About Everspan</a>
          <a href="#contact">Get a quote</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-column footer-contact">
          <h3>Talk to our team</h3>
          <a href={`tel:${siteConfig.phone}`}><Phone size={16} /> {siteConfig.phoneDisplay}</a>
          <a href={`mailto:${siteConfig.email}`}><Mail size={16} /> {siteConfig.email}</a>
          <p><MapPin size={16} /> {siteConfig.address}</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Everspan. All rights reserved.</span>
        <span>Modern building needs modern construction.</span>
      </div>
    </footer>
  );
}
