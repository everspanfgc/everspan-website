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
  const requestedAction = params.get("request") ?? "";

  const initialProduct = products[requestedProduct] ? requestedProduct : "";
  const initialMessage =
    requestedAction === "sample" && initialProduct
      ? `I would like to request a free sample of ${products[initialProduct]}. Please share the details and availability.`
      : requestedAction === "quote" && initialProduct
      ? `I would like to request a quotation for ${products[initialProduct]}. Please confirm current pricing and project requirements.`
      : "";

  return (
    <ContactForm
      initialProduct={initialProduct}
      initialMessage={initialMessage}
      initialRequestType={requestedAction === "sample" ? "sample" : ""}
    />
  );
}
