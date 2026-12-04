export const siteConfig = {
  name: "Everspan",
  tagline: "Modern building needs modern construction",
  website: "https://everspan.in",
  phoneDisplay: "+91 96066 06259",
  phone: "+919606606259",
  email: "everspan.fgc@gmail.com",
  address: "2nd Cross Road, Deshpande Nagar, Opp. Gurudwara, Hubballi (Hubli), Karnataka, 580029, India",
  // Confirm that this number is WhatsApp-enabled before launch.
  whatsappNumber: "919606606259",
};

export const socialProfiles = {
  instagram: "https://www.instagram.com/everspan_fgc/",
} as const;

// These are provisional featured families based on the supplied catalogue.
// Confirm the final product names and prioritisation with the client before launch.
export const products = [
  {
    name: "GFRP Rebar",
    short: "Non-corrosive reinforcement for demanding concrete applications.",
    tag: "REINFORCEMENT",
    href: "/products/gfrp-rebar/",
    variant: "rebar",
  },
  {
    name: "GFRP Mesh",
    short: "Lightweight reinforcement for slabs, flooring and precast work.",
    tag: "REINFORCEMENT",
    href: "/products/gfrp-mesh/",
    variant: "mesh",
  },
  {
    name: "FRP Manhole Covers",
    short: "Durable cover solutions for roads, drainage and utility areas.",
    tag: "INFRASTRUCTURE",
    href: "/products/frp-manhole-covers/",
    variant: "cover",
  },
  {
    name: "FRP Profiles",
    short: "Composite profile options for structures and outdoor fabrication.",
    tag: "STRUCTURAL",
    href: "/products/gfrp-profile/",
    variant: "profiles",
  },
  {
    name: "GFRP Bent Elements",
    short: "Custom reinforcement shapes made to suit project drawings.",
    tag: "CUSTOM FORMS",
    href: "/products/gfrp-bent-element/",
    variant: "bent",
  },
  {
    name: "Concrete Fiber",
    short: "Dispersed fibres for crack-control and concrete performance needs.",
    tag: "CONCRETE TECHNOLOGY",
    href: "/products/concrete-fibers/",
    variant: "fibres",
  },
];
