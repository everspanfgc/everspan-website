import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-data";

const message = "Hi Everspan, I found your website and would like to know more about your GFRP/FRP products. Please share details.";
const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;

export function FloatingWhatsApp() {
  return (
    <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with Everspan on WhatsApp">
      <MessageCircle size={21} strokeWidth={2.2} />
      <span>Chat on WhatsApp</span>
    </a>
  );
}
