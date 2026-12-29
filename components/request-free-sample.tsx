"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { CircleCheck, X } from "lucide-react";

import { submitWebsiteRequest } from "@/lib/request-submission";

type RequestFreeSampleProps = { productName?: string };

export function RequestFreeSample({ productName }: RequestFreeSampleProps) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
      if (event.key === "Tab") {
        const focusable = document.querySelectorAll<HTMLElement>(
          ".sample-modal button:not([disabled]), .sample-modal input:not([disabled]):not([tabindex='-1']), .sample-modal select:not([disabled]), .sample-modal textarea:not([disabled])",
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    formRef.current?.querySelector<HTMLElement>("input")?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const closeModal = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const submitRequest = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("loading");
    setErrorMessage("");
    try {
      await submitWebsiteRequest({
        requestType: "sample",
        name: String(formData.get("name") ?? ""),
        company: String(formData.get("company") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        email: String(formData.get("email") ?? ""),
        profession: String(formData.get("profession") ?? ""),
        address: String(formData.get("address") ?? ""),
        city: String(formData.get("city") ?? ""),
        productName: productName ?? "",
        website: String(formData.get("website") ?? ""),
      });
      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Unable to send your request. Please try again.");
    }
  };

  return (
    <>
      <button ref={triggerRef} type="button" className="button button--primary" onClick={() => { setOpen(true); setStatus("idle"); }}>
        Request free sample
      </button>
      {open ? (
        <div className="sample-modal-backdrop" onClick={(event) => { if (event.target === event.currentTarget) closeModal(); }}>
          <section className="sample-modal" role="dialog" aria-modal="true" aria-labelledby="sample-modal-title">
            <button type="button" className="sample-modal-close" onClick={closeModal} aria-label="Close sample request form"><X size={20} /></button>
            {status === "success" ? (
              <div className="sample-modal-success" role="status">
                <CircleCheck size={48} aria-hidden="true" />
                <h2 id="sample-modal-title">Sample request submitted</h2>
                <p>Thank you. The Everspan team has received your request.</p>
                <button type="button" className="button button--primary" onClick={closeModal}>Close</button>
              </div>
            ) : (
              <>
                <h2 id="sample-modal-title">Request a free sample</h2>
                <p className="sample-modal-intro">Share where the sample should be sent and the team will follow up.</p>
                <form ref={formRef} className="contact-form-fields sample-form-fields" onSubmit={submitRequest} aria-busy={status === "loading"}>
                  <label className="contact-form-field"><span>Name <b aria-hidden="true">*</b></span><input name="name" autoComplete="name" required maxLength={120} /></label>
                  <label className="contact-form-field"><span>Company name</span><input name="company" autoComplete="organization" maxLength={120} /></label>
                  <label className="contact-form-field"><span>Phone number <b aria-hidden="true">*</b></span><input name="phone" type="tel" autoComplete="tel" required maxLength={40} /></label>
                  <label className="contact-form-field"><span>Email</span><input name="email" type="email" autoComplete="email" maxLength={254} /></label>
                  <label className="contact-form-field">
                    <span>Profession</span>
                    <select name="profession" defaultValue="">
                      <option value="">Select profession</option>
                      <option value="engineer">Engineer</option>
                      <option value="builder">Builder</option>
                      <option value="other">Others (for personal project)</option>
                    </select>
                  </label>
                  <label className="contact-form-field"><span>Address (where to receive sample) <b aria-hidden="true">*</b></span><input name="address" autoComplete="street-address" required maxLength={300} /></label>
                  <label className="contact-form-field"><span>City</span><input name="city" autoComplete="address-level2" maxLength={100} /></label>
                  <div className="contact-form-honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
                  {status === "error" ? <p className="sample-modal-error" role="alert">{errorMessage}</p> : null}
                  <button type="submit" className="button button--primary sample-modal-submit" disabled={status === "loading"}>
                    {status === "loading" ? "Sending..." : "Submit sample request"}
                  </button>
                </form>
              </>
            )}
          </section>
        </div>
      ) : null}
    </>
  );
}
