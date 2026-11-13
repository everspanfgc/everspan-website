import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Image src="/images/everspan-logo.png" alt="Everspan" width={340} height={90} className="footer-logo footer-logo--light" />
          <Image src="/images/everspan-logo-dark.png" alt="" width={340} height={90} className="footer-logo footer-logo--dark" />
          <p>Composite construction products for projects that demand thoughtful material choices.</p>
          <Link className="footer-text-link" href="/#products">Explore products <ArrowUpRight size={15} /></Link>
        </div>
        <div className="footer-column">
          <h3>Explore</h3>
          <Link href="/products/gfrp-rebar/">Products</Link>
          <Link href="/applications/">Applications</Link>
          <Link href="/blogs/">Blogs</Link>
          <Link href="/faqs/">FAQs</Link>
        </div>
        <div className="footer-column">
          <h3>Company</h3>
          <Link href="/#about">About Everspan</Link>
          <Link href="/contact/">Contact</Link>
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
