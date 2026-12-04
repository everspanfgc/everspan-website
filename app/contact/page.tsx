import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";

import { ContactFormWithQuery } from "./contact-content";

export const metadata = createPageMetadata({
  title: "Contact Everspan in Hubballi (Hubli)",
  description: "Contact Everspan in Hubballi (Hubli), Karnataka, to discuss GFRP, FRP and construction-material project requirements.",
  pathname: "/contact/",
});

export default function ContactPage() {
  return (
    <main className="contact-page">
      <section className="contact-page-layout container">
        <div className="contact-page-intro">
          <p className="eyebrow eyebrow--blue">
            <span className="eyebrow-line" /> CONTACT US
          </p>
          <h1>
            Contact <span>Everspan.</span>
          </h1>
          <p>
            Tell us a little about your project and the product you are exploring.
            The information helps us start a more useful conversation.
          </p>
          <div className="contact-detail-stack">
            <a className="contact-email-card" href={`mailto:${siteConfig.email}`}>
              <span><Mail size={20} aria-hidden="true" /></span>
              <span><strong>Email</strong><small>{siteConfig.email}</small></span>
            </a>
            <a className="contact-email-card" href={`tel:${siteConfig.phone}`}>
              <span><Phone size={20} aria-hidden="true" /></span>
              <span><strong>Phone</strong><small>{siteConfig.phoneDisplay}</small></span>
            </a>
            <div className="contact-email-card contact-email-card--address" aria-label="Address">
              <span><MapPin size={20} aria-hidden="true" /></span>
              <span><strong>Address</strong><small>{siteConfig.address}</small></span>
            </div>
          </div>
        </div>
        <Suspense fallback={<div className="contact-form" aria-busy="true"><h2>We&apos;d love to hear from you.</h2></div>}>
          <ContactFormWithQuery />
        </Suspense>
      </section>
    </main>
  );
}
