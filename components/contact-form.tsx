"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight } from "lucide-react";

const productOptions = [
  { value: "rebar", label: "GFRP Rebar" },
  { value: "fiber", label: "Concrete Reinforcement Fibers" },
  { value: "admixture", label: "Nanocon Mix / Admixture" },
  { value: "profile", label: "GFRP Profile" },
  { value: "bent-elements", label: "GFRP Bent Elements" },
  { value: "other", label: "Other / not sure" },
];

type SubmissionStatus = {
  kind: "idle" | "loading" | "success" | "error";
  message: string;
};

type ContactFormProps = {
  initialProduct?: string;
  initialMessage?: string;
  initialRequestType?: string;
};

export function ContactForm({ initialProduct = "", initialMessage = "" }: ContactFormProps) {
  const [product, setProduct] = useState(initialProduct);
  const [message, setMessage] = useState(initialMessage);
  const [status, setStatus] = useState<SubmissionStatus>({ kind: "idle", message: "" });
  const isSubmitting = useRef(false);

  const submitRequest = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting.current) {
      return;
    }

    const formData = new FormData(event.currentTarget);
    const requestBody = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      city: String(formData.get("city") ?? ""),
      product: String(formData.get("product") ?? ""),
      message: String(formData.get("message") ?? ""),
    };
    const isLocalDevelopment = ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
    const endpoint = isLocalDevelopment
      ? `http://${window.location.hostname}:3001/api/contact`
      : "https://everspan.in/api/contact";

    isSubmitting.current = true;
    setStatus({ kind: "loading", message: "Sending your enquiry..." });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });
      const result: unknown = await response.json();
      const payload = result && typeof result === "object"
        ? result as { error?: unknown; message?: unknown; details?: unknown }
        : {};

      if (!response.ok) {
        const validationDetails = payload.details && typeof payload.details === "object"
          ? Object.values(payload.details).filter((detail): detail is string => typeof detail === "string")
          : [];
        const serverMessage = typeof payload.error === "string" ? payload.error : "";
        throw new Error(validationDetails.join(" ") || serverMessage || "Unable to send your enquiry. Please try again.");
      }

      setStatus({
        kind: "success",
        message: typeof payload.message === "string" ? payload.message : "Your enquiry was sent successfully.",
      });
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof SyntaxError
          ? "Unable to send your enquiry. Please try again."
          : error instanceof Error
          ? error.message
          : "Unable to send your enquiry. Please try again.",
      });
    } finally {
      isSubmitting.current = false;
    }
  };

  return (
    <form className="contact-form" onSubmit={submitRequest}>
      <h2>We&apos;d love to hear from you.</h2>
      <div className="contact-form-fields">
        <label className="contact-form-field">
          <span>Name <b aria-hidden="true">*</b></span>
          <input name="name" type="text" autoComplete="name" placeholder="Your name" maxLength={120} required />
        </label>
        <label className="contact-form-field">
          <span>Email address <b aria-hidden="true">*</b></span>
          <input name="email" type="email" autoComplete="email" placeholder="Your email address" maxLength={254} required />
        </label>
        <label className="contact-form-field">
          <span>Phone number <b aria-hidden="true">*</b></span>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Your phone number" maxLength={40} required />
        </label>
        <label className="contact-form-field">
          <span>City <b aria-hidden="true">*</b></span>
          <input name="city" type="text" autoComplete="address-level2" placeholder="Your city" maxLength={100} required />
        </label>
        <label className="contact-form-field">
          <span>Product <small>(optional)</small></span>
          <select name="product" value={product} onChange={(event) => setProduct(event.target.value)}>
            <option value="">Select a product</option>
            {productOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <label className="contact-form-field contact-form-field--wide">
          <span>Tell us about your project <small>(optional)</small></span>
          <textarea name="message" value={message} onChange={(event) => setMessage(event.target.value)} rows={5} maxLength={5000} placeholder="Share your project requirements..." />
        </label>
      </div>
      <p
        className="contact-form-delivery"
        role={status.kind === "error" ? "alert" : "status"}
        aria-live={status.kind === "error" ? "assertive" : "polite"}
        aria-atomic="true"
      >
        {status.kind === "idle" ? "Your enquiry will be sent directly to the Everspan team." : status.message}
      </p>
      <button type="submit" className="button button--primary contact-form-submit" disabled={status.kind === "loading"}>
        {status.kind === "loading" ? "Sending..." : "Send request"} <ArrowRight size={17} />
      </button>
    </form>
  );
}
