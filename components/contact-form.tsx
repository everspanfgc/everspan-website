"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";

const productOptions = [
  { value: "rebar", label: "GFRP Rebar" },
  { value: "fiber", label: "Concrete Fiber" },
  { value: "ready-plaster", label: "Ready Plaster" },
  { value: "block-joint", label: "Block Joint" },
  { value: "crack-control-fibres", label: "Crack Control Fibres" },
  { value: "profile", label: "FRP Profiles" },
  { value: "bent-elements", label: "GFRP Bent Elements" },
  { value: "cable-tray", label: "FRP Cable Tray" },
  { value: "moulded-grating", label: "FRP Moulded Grating" },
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
      phone: String(formData.get("phone") ?? ""),
      city: String(formData.get("city") ?? ""),
      product: String(formData.get("product") ?? ""),
      message: String(formData.get("message") ?? ""),
      website: String(formData.get("website") ?? ""),
    };
    const isLocalDevelopment = ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
    const localEndpoint = new URL("/api/contact", window.location.origin);
    localEndpoint.port = "3001";
    const endpoint = isLocalDevelopment ? localEndpoint.toString() : "https://everspan.in/api/contact";

    isSubmitting.current = true;
    setStatus({ kind: "loading", message: "Sending your enquiry..." });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });
      const result: unknown = await response.json();
      const payload = result && typeof result === "object" && !Array.isArray(result)
        ? result as Record<string, unknown>
        : {};

      if (!response.ok) {
        const validationDetails = payload.details && typeof payload.details === "object"
          ? Object.values(payload.details).filter((detail): detail is string => typeof detail === "string")
          : [];
        const serverMessage = typeof payload.error === "string" ? payload.error : "";
        throw new Error(validationDetails.join(" ") || serverMessage || "Unable to send your enquiry. Please try again.");
      }

      setStatus({ kind: "success", message: "" });
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof SyntaxError
          ? "Unable to send your enquiry. Please try again."
          : error instanceof TypeError
          ? "We couldn't connect to send your enquiry. Please check your connection and try again."
          : error instanceof Error
          ? error.message
          : "Unable to send your enquiry. Please try again.",
      });
    } finally {
      isSubmitting.current = false;
    }
  };

  if (status.kind === "success") {
    return (
      <section className="contact-form contact-form-success" role="status" aria-labelledby="contact-form-success-title">
        <CircleCheck className="contact-form-success-icon" size={58} strokeWidth={1.7} aria-hidden="true" />
        <h2 id="contact-form-success-title">Enquiry Submitted!</h2>
        <p>Thank you for reaching out to Everspan. We&apos;ve received your enquiry and our team will get back to you shortly.</p>
      </section>
    );
  }

  return (
    <form className="contact-form" onSubmit={submitRequest} aria-busy={status.kind === "loading"}>
      <h2>We&apos;d love to hear from you.</h2>
      <div className="contact-form-honeypot" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="contact-form-fields">
        <label className="contact-form-field">
          <span>Name <b aria-hidden="true">*</b></span>
          <input name="name" type="text" autoComplete="name" placeholder="Your name" maxLength={120} required />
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
