
"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { siteConfig } from "@/lib/site-data";

const products: Record<string, string> = {
  rebar: "GFRP Rebar",
  fiber: "Concrete Fiber",
  "ready-plaster": "Ready Plaster",
  "block-joint": "Block Joint",
  "crack-control-fibres": "Crack Control Fibres",
  profile: "FRP Profiles",
  "bent-elements": "GFRP Bent Elements",
  other: "Other / not sure",
};

function ContactContent() {
  const params = useSearchParams();
  const requestedProduct = params.get("product") ?? "";
  const requestedAction = params.get("request") ?? "";

  const initialProduct = products[requestedProduct] ? requestedProduct : "";
  const initialMessage =
    requestedAction === "sample" && initialProduct
      ? `I would like to request a free sample of ${products[initialProduct]}. Please share the details and availability.`
      : "";

  return (
    <main className="contact-page">
      <section className="contact-page-layout container">
        <div className="contact-page-intro">
          <p className="eyebrow eyebrow--blue">
            <span className="eyebrow-line" /> CONTACT US
          </p>
          <h1>
            Get in <span>touch.</span>
          </h1>
          <p>
            Tell us a little about your project and the product you are exploring.
            The information helps us start a more useful conversation.
          </p>
          <div className="contact-detail-stack">
            <a className="contact-email-card" href={`mailto:${siteConfig.email}`}>
              <span>
                <Mail size={20} aria-hidden="true" />
              </span>
              <span>
                <strong>Email</strong>
                <small>{siteConfig.email}</small>
              </span>
            </a>

            <a className="contact-email-card" href={`tel:${siteConfig.phone}`}>
              <span>
                <Phone size={20} aria-hidden="true" />
              </span>
              <span>
                <strong>Phone</strong>
                <small>{siteConfig.phoneDisplay}</small>
              </span>
            </a>

            <div className="contact-email-card contact-email-card--address" aria-label="Address">
              <span>
                <MapPin size={20} aria-hidden="true" />
              </span>
              <span>
                <strong>Address</strong>
                <small>{siteConfig.address}</small>
              </span>
            </div>
          </div>
        </div>

        <ContactForm
          initialProduct={initialProduct}
          initialMessage={initialMessage}
          initialRequestType={requestedAction === "sample" ? "sample" : ""}
        />
      </section>
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<main className="contact-page" />}>
      <ContactContent />
    </Suspense>
  );
}
