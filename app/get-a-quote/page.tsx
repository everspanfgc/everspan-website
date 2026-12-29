import { Mail, MapPin, Phone } from "lucide-react";

import { QuoteRequestForm } from "@/components/quote-request-form";
import { siteConfig } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Get a Quote from Everspan",
  description: "Share your project requirements with Everspan to request a quote.",
  pathname: "/get-a-quote/",
});

export default function GetAQuotePage() {
  return (
    <main className="contact-page">
      <section className="contact-page-layout container">
        <div className="contact-page-intro">
          <p className="eyebrow eyebrow--blue"><span className="eyebrow-line" /> GET A QUOTE</p>
          <h1>Get a <span>quote.</span></h1>
          <p>Tell us about your product and project requirements. The information helps us start a more useful conversation.</p>
          <div className="contact-detail-stack">
            <a className="contact-email-card" href={`mailto:${siteConfig.email}`}><span><Mail size={20} aria-hidden="true" /></span><span><strong>Email</strong><small>{siteConfig.email}</small></span></a>
            <a className="contact-email-card" href={`tel:${siteConfig.phone}`}><span><Phone size={20} aria-hidden="true" /></span><span><strong>Phone</strong><small>{siteConfig.phoneDisplay}</small></span></a>
            <div className="contact-email-card contact-email-card--address" aria-label="Address"><span><MapPin size={20} aria-hidden="true" /></span><span><strong>Address</strong><small>{siteConfig.address}</small></span></div>
          </div>
        </div>
        <QuoteRequestForm />
      </section>
    </main>
  );
}
