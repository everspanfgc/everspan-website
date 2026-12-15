"use client";

import { useSearchParams } from "next/navigation";

import { ContactForm } from "@/components/contact-form";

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

export function ContactFormWithQuery() {
  const params = useSearchParams();
  const requestedProduct = params.get("product") ?? "";

  const initialProduct = products[requestedProduct] ? requestedProduct : "";

  return (
    <ContactForm initialProduct={initialProduct} />
  );
}
