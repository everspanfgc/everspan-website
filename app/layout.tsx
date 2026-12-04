import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { siteUrl } from "@/lib/sanity/config";
import { socialProfiles } from "@/lib/site-data";

const businessStructuredData = {
  "@context": "https://schema.org",
  "@type": "HardwareStore",
  name: "Everspan",
  sameAs: [socialProfiles.instagram],
  url: siteUrl,
  logo: `${siteUrl}/images/everspan-logo.png`,
  telephone: "+91-96066-06259",
  email: "everspan.fgc@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2nd Cross Road, Deshpande Nagar, Opp. Gurudwara",
    addressLocality: "Hubballi",
    addressRegion: "Karnataka",
    postalCode: "580029",
    addressCountry: "IN",
  },
  areaServed: { "@type": "Country", name: "India" },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "GFRP & FRP Products in Hubballi (Hubli) | Everspan",
    template: "%s | Everspan",
  },
  description: "Explore Everspan GFRP, FRP and construction products from Hubballi (Hubli), Karnataka, India. Product enquiries welcome from across India.",
  applicationName: "Everspan",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Everspan",
    title: "GFRP & FRP Products in Hubballi (Hubli) | Everspan",
    description: "Explore Everspan GFRP, FRP and construction products from Hubballi (Hubli), Karnataka, India. Product enquiries welcome from across India.",
    url: "/",
    images: [{ url: `${siteUrl}/images/everspan-logo.png`, alt: "Everspan logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GFRP & FRP Products in Hubballi (Hubli) | Everspan",
    description: "Explore Everspan GFRP, FRP and construction products from Hubballi (Hubli), Karnataka, India. Product enquiries welcome from across India.",
    images: [`${siteUrl}/images/everspan-logo.png`],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessStructuredData).replace(/</g, "\\u003c") }}
        />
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
