"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { getCatalogueProduct } from "@/lib/product-catalogue";
import { siteConfig } from "@/lib/site-data";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const productSlug = pathname.startsWith("/products/") ? pathname.slice("/products/".length) : "";
  const productName = pathname === "/products/gfrp-rebar"
    ? "GFRP Rebar"
    : getCatalogueProduct(productSlug)?.name;
  const message = productName
    ? `Hi Everspan, I am interested in ${productName}. Please share product and project details.`
    : "Hi Everspan, I found your website and would like to know more about your GFRP/FRP products. Please share details.";
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      className="floating-whatsapp"
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={productName ? `Ask Everspan about ${productName} on WhatsApp` : "Chat with Everspan on WhatsApp"}
      title={productName ? `Ask about ${productName}` : "Chat on WhatsApp"}
    >
      <WhatsAppIcon size={34} />
    </a>
  );
}
