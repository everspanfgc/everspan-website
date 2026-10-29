"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight } from "lucide-react";

import { siteConfig } from "@/lib/site-data";

const productOptions = [
  { value: "rebar", label: "GFRP Rebar" },
  { value: "fiber", label: "Concrete Reinforcement Fibers" },
  { value: "admixture", label: "Nanocon Mix / Admixture" },
  { value: "profile", label: "GFRP Profile" },
  { value: "bent-elements", label: "GFRP Bent Elements" },
  { value: "other", label: "Other / not sure" },
];

type ContactFormProps = {
  initialProduct?: string;
  initialMessage?: string;
  initialRequestType?: string;
};

export function ContactForm({ initialProduct = "", initialMessage = "", initialRequestType = "" }: ContactFormProps) {
  const [product, setProduct] = useState(initialProduct);
  const [message, setMessage] = useState(initialMessage);

  const submitRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const subject = productOptions.find((option) => option.value === product)?.label;
    const requestLabel = initialRequestType === "sample" ? "Free sample request" : "Project enquiry";
    const body = [
      `Request type: ${requestLabel}`,
      `Name: ${formData.get("name")}`,
      `Phone: ${formData.get("phone")}`,
      `City: ${formData.get("city")}`,
      `Product: ${subject || "Not selected"}`,
      "",
      "Project details:",
      message || "Not provided",
    ].join("\n");
    const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject ? `${requestLabel}: ${subject}` : `Everspan ${requestLabel.toLowerCase()}`)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  };

  return (
    <form className="contact-form" onSubmit={submitRequest}>
      <h2>We&apos;d love to hear from you.</h2>
      <div className="contact-form-fields">
        <label className="contact-form-field">
          <span>Name <b aria-hidden="true">*</b></span>
          <input name="name" type="text" autoComplete="name" placeholder="Your name" required />
        </label>
        <label className="contact-form-field">
          <span>Phone number <b aria-hidden="true">*</b></span>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Your phone number" required />
        </label>
        <label className="contact-form-field">
          <span>City <b aria-hidden="true">*</b></span>
          <input name="city" type="text" autoComplete="address-level2" placeholder="Your city" required />
        </label>
        <label className="contact-form-field">
          <span>Product <small>(optional)</small></span>
          <select value={product} onChange={(event) => setProduct(event.target.value)}>
            <option value="">Select a product</option>
            {productOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <label className="contact-form-field contact-form-field--wide">
          <span>Tell us about your project <small>(optional)</small></span>
          <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={5} placeholder="Share your project requirements..." />
        </label>
      </div>
      <p className="contact-form-delivery">
        Submitting opens a prefilled email to {siteConfig.email} in your email app. Please review it and press Send to submit your request.
      </p>
      <button type="submit" className="button button--primary contact-form-submit">
        Send request <ArrowRight size={17} />
      </button>
    </form>
  );
}
