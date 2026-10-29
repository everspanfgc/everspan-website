
"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Mail } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { siteConfig } from "@/lib/site-data";

const products: Record<string, string> = {
  rebar: "GFRP Rebar",
  fiber: "Concrete Reinforcement Fibers",
  admixture: "Nanocon Mix / Admixture",
  profile: "GFRP Profile",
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
          <a className="contact-email-card" href={`mailto:${siteConfig.email}`}>
            <span>
              <Mail size={20} aria-hidden="true" />
            </span>
            <span>
              <strong>Email</strong>
              <small>{siteConfig.email}</small>
            </span>
          </a>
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
