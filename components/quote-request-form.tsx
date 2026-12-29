"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";

import { submitWebsiteRequest } from "@/lib/request-submission";

export function QuoteRequestForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const submitting = useRef(false);

  const submitRequest = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current) return;
    const formData = new FormData(event.currentTarget);
    submitting.current = true;
    setStatus("loading");
    setErrorMessage("");
    try {
      await submitWebsiteRequest({
        requestType: "quote",
        name: String(formData.get("name") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        city: String(formData.get("city") ?? ""),
        message: String(formData.get("message") ?? ""),
        website: String(formData.get("website") ?? ""),
      });
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Unable to send your quote request. Please try again.");
    } finally {
      submitting.current = false;
    }
  };

  if (status === "success") {
    return (
      <section className="contact-form contact-form-success" role="status" aria-labelledby="quote-success-title">
        <CircleCheck className="contact-form-success-icon" size={58} strokeWidth={1.7} aria-hidden="true" />
        <h2 id="quote-success-title">Quote request submitted</h2>
        <p>Thank you for reaching out. The Everspan team has received your request.</p>
      </section>
    );
  }

  return (
    <form className="contact-form" onSubmit={submitRequest} aria-busy={status === "loading"}>
      <h2>Tell us what you need quoted.</h2>
      <div className="contact-form-honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="contact-form-fields">
        <label className="contact-form-field"><span>Name <b aria-hidden="true">*</b></span><input name="name" autoComplete="name" required maxLength={120} /></label>
        <label className="contact-form-field"><span>Phone number <b aria-hidden="true">*</b></span><input name="phone" type="tel" autoComplete="tel" required maxLength={40} /></label>
        <label className="contact-form-field"><span>City</span><input name="city" autoComplete="address-level2" maxLength={100} /></label>
        <label className="contact-form-field contact-form-field--wide">
          <span>Comment</span>
          <textarea name="message" maxLength={5000} placeholder="Share quantity, product-related questions, or other project requirements." />
        </label>
      </div>
      <p className={`contact-form-delivery${status === "error" ? " is-error" : ""}`} role={status === "error" ? "alert" : "status"} aria-live="polite">
        {status === "error" ? errorMessage : "Your request will be sent directly to the Everspan team."}
      </p>
      <button type="submit" className="button button--primary contact-form-submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Get a quote"} <ArrowRight size={17} />
      </button>
    </form>
  );
}
