import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { siteUrl } from "@/lib/sanity/config";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Everspan | GFRP & FRP Construction Products in Hubballi",
    template: "%s | Everspan",
  },
  description: "Explore GFRP rebar, GFRP mesh, FRP manhole covers, composite profiles and reinforcement solutions from Everspan in Hubballi, Karnataka.",
  applicationName: "Everspan",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Everspan",
    title: "Everspan | GFRP & FRP Construction Products",
    description: "Composite construction products for infrastructure, civil and industrial applications.",
    url: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09265D",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
