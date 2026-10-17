import type { ProductId } from "@/lib/product-calculators";

export type CatalogueTable = {
  title: string;
  columns: string[];
  rows: string[][];
};

export type CatalogueProduct = {
  slug: string;
  name: string;
  eyebrow: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  benefits: { title: string; description: string }[];
  applications: string[];
  tables?: CatalogueTable[];
  notes?: string[];
  calculatorId?: ProductId;
};

export const catalogueProducts: CatalogueProduct[] = [
  {
    slug: "gfrp-bent-element",
    name: "GFRP Bent Elements",
    eyebrow: "CUSTOM CONCRETE REINFORCEMENT",
    subtitle: "Custom shapes for stronger structures.",
    description: "GFRP Bent Elements are precision-bent from high-strength GFRP rebar, providing the same corrosion resistance and durability in customized shapes for your construction needs.",
    image: "/images/products/gfrp-bent-element/hero.jpg",
    imageAlt: "Catalogue image of shaped GFRP reinforcement bars",
    highlights: ["Rust free", "Precise shapes", "Lightweight"],
    benefits: [
      { title: "Rust free", description: "GFRP reinforcement for concrete applications." },
      { title: "Precise shapes", description: "Custom shapes made as per project drawings." },
      { title: "Saves time on site", description: "Pre-shaped elements help avoid on-site bending." },
      { title: "Lightweight", description: "Lightweight and easy to handle." },
      { title: "Long service life", description: "Durability listed in the supplied catalogue." },
      { title: "Consistent quality", description: "Repeatable shapes for suitable project requirements." },
    ],
    applications: ["Crash barriers", "Precast elements", "Retaining walls", "Drains and channels", "Custom applications"],
    tables: [{
      title: "Available shapes",
      columns: ["Shape", "Catalogue detail"],
      rows: [
        ["Stirrups", "Square or rectangular"],
        ["U-bends", "Available"],
        ["L-bends", "Available"],
        ["Closed links", "Available"],
        ["Hooks", "Available"],
        ["Custom shapes", "As per drawing"],
      ],
    }],
    notes: ["Catalogue lists available shapes starting from 6 mm."],
    calculatorId: "bent",
  },
  {
    slug: "gfrp-profile",
    name: "GFRP Profiles",
    eyebrow: "COMPOSITE STRUCTURAL PROFILES",
    subtitle: "Rust-free profiles for frames and outdoor fabrication.",
    description: "Lightweight composite profiles for durable frames, structures and outdoor fabrication. The catalogue describes a premium surface finish that needs no routine painting, and lists resistance to corrosion, pests and many chemicals.",
    image: "/images/products/gfrp-profile/hero.jpg",
    imageAlt: "Catalogue image showing a range of GFRP composite profile sections",
    highlights: ["Rust free", "No routine painting", "Lightweight"],
    benefits: [
      { title: "Rust free", description: "Non-corrosive profile material, as described in the catalogue." },
      { title: "No routine painting", description: "The catalogue notes the premium surface finish needs no routine painting." },
      { title: "Lightweight", description: "Composite profile options for structures and fabrication." },
      { title: "Low maintenance", description: "A listed profile benefit in the supplied catalogue." },
      { title: "Weather resistant", description: "Weather resistance is listed in the supplied catalogue." },
      { title: "Electrical insulator", description: "Electrical insulation is listed as a profile property." },
    ],
    applications: ["Poultry sheds", "Solar panel frames", "Parking structures and canopies", "Overhead tank structures", "Roofing and outdoor sheds", "Staircases and railings"],
    tables: [{
      title: "Profile shapes shown in the catalogue",
      columns: ["Profile options"],
      rows: [
        ["Solid round bar"],
        ["Square tube"],
        ["Rectangular tube"],
        ["Round tube"],
        ["L-angle and L-bend"],
        ["I-beam"],
        ["Flat"],
        ["C-channel"],
      ],
    }],
    calculatorId: "profiles",
  },
  {
    slug: "concrete-fibers",
    name: "Concrete Reinforcement Fiber",
    eyebrow: "DISPERSED CONCRETE REINFORCEMENT",
    subtitle: "Fibre options for concrete crack-control requirements.",
    description: "The catalogue lists AR glass fibre and polypropylene (PP) fibre options for dispersed reinforcement, with supplied dosage examples for selected applications.",
    image: "/images/products/concrete-fibers/hero.jpg",
    imageAlt: "Everspan concrete reinforcement fibre packaging shown in the supplied catalogue",
    highlights: ["AR glass fibre", "PP fibre", "Dosage examples supplied"],
    benefits: [
      { title: "Crack control", description: "The catalogue presents fibres for crack-control applications." },
      { title: "Reduced shrinkage cracking", description: "A listed benefit in the supplied catalogue." },
      { title: "Improved toughness", description: "The catalogue lists improved toughness and ductility." },
      { title: "Reduced water permeability", description: "Listed in the supplied catalogue." },
      { title: "Material options", description: "Available in AR glass fibre and PP (polypropylene) fibre." },
    ],
    applications: ["Paint and waterproofing", "Plaster", "Concrete, RMC, RCC and slabs", "Industrial flooring", "PQC and PCC"],
    tables: [
      {
        title: "Fibre length and typical application",
        columns: ["Fibre length", "Typical application"],
        rows: [
          ["1 mm", "Glass powder for paint and waterproofing"],
          ["3 mm", "Also suitable for paint"],
          ["6 mm", "Plaster"],
          ["12 mm", "Concrete, RMC, RCC and slabs"],
          ["24 mm", "Industrial flooring, PQC and PCC"],
        ],
      },
      {
        title: "Supplied dosage examples",
        columns: ["Fibre length", "Dosage example"],
        rows: [
          ["6 mm", "100 g per 50 kg cement bag"],
          ["12 mm", "100 g per 50 kg cement bag"],
          ["12 mm", "900–1000 g per 1 m³ concrete"],
        ],
      },
      {
        title: "Catalogue-reported M40 test results",
        columns: ["Test result shown", "Reported change"],
        rows: [
          ["28-day compressive strength", "+9%"],
          ["Drying shrinkage", "−47%"],
          ["Split tensile strength", "+23%"],
          ["Flexural strength (28 days)", "+10%"],
        ],
      },
    ],
    notes: [
      "Dosage figures are supplied examples, not a universal specification. Actual dosage may vary based on mix design and application.",
      "Test results are from the supplied test material; performance depends on mix design, dosage and test conditions.",
    ],
    calculatorId: "fiber",
  },
  {
    slug: "gfrp-mesh",
    name: "GFRP Mesh",
    eyebrow: "CONCRETE REINFORCEMENT",
    subtitle: "Lightweight, non-corrosive mesh for concrete and civil applications.",
    description: "GFRP Mesh is a high-strength, non-corrosive reinforcement solution for concrete, precast and other civil applications. The supplied catalogue describes durability in harsh environments and ease of handling and installation.",
    image: "/images/products/gfrp-mesh/hero.jpg",
    imageAlt: "Rolled GFRP reinforcement mesh shown in the supplied product catalogue",
    highlights: ["Non-corrosive", "Lightweight", "Long service life"],
    benefits: [
      { title: "Rust free", description: "Non-corrosive reinforcement, as described in the catalogue." },
      { title: "Lightweight", description: "Lightweight and easy to install." },
      { title: "Chemical resistant", description: "Chemical resistance is listed in the catalogue." },
      { title: "Non-conductive", description: "Non-conductive is listed as a product property." },
      { title: "Low maintenance", description: "Low maintenance is listed in the supplied catalogue." },
      { title: "Durability", description: "Catalogue lists long service life and improved durability." },
    ],
    applications: ["Slabs and flooring", "Precast elements", "Retaining walls", "Roads and infrastructure projects"],
    tables: [{
      title: "Available sizes",
      columns: ["Mesh size", "Bar diameter", "Roll dimensions (length × width)"],
      rows: [
        ["100 × 100 mm", "4 mm", "100 m × 2 m / 50 m × 2 m"],
        ["150 × 150 mm", "4 mm", "100 m × 2 m / 50 m × 2 m"],
        ["200 × 200 mm", "4 mm", "100 m × 2 m / 50 m × 2 m"],
        ["100 × 100 mm", "6 mm", "100 m × 2 m / 50 m × 2 m"],
        ["150 × 150 mm", "6 mm", "100 m × 2 m / 50 m × 2 m"],
        ["200 × 200 mm", "6 mm", "100 m × 2 m / 50 m × 2 m"],
      ],
    }],
  },
  {
    slug: "frp-manhole-covers",
    name: "FRP Manhole Covers",
    eyebrow: "INFRASTRUCTURE",
    subtitle: "FRP cover options for municipal, industrial and commercial applications.",
    description: "The supplied catalogue describes FRP Manhole Covers as a durable solution for modern infrastructure, designed for high strength and weather resistance, with square and round size options.",
    image: "/images/products/frp-manhole-covers/hero.jpg",
    imageAlt: "Square and round FRP manhole covers shown in the Everspan catalogue",
    highlights: ["Non-corrosive", "Lightweight", "Square and round options"],
    benefits: [
      { title: "Non-corrosive", description: "Non-corrosive is listed as a cover property." },
      { title: "High strength", description: "High strength is listed in the supplied catalogue." },
      { title: "Lightweight", description: "Lightweight construction is a listed benefit." },
      { title: "Weather resistant", description: "Weather resistance is listed in the catalogue." },
      { title: "Multiple sizes", description: "Square and round cover sizes are shown." },
      { title: "Available colours", description: "The catalogue shows white and grey colour options." },
    ],
    applications: ["Roads and footpaths", "Drainage", "Industrial areas", "Landscaping"],
    tables: [
      {
        title: "Square cover sizes",
        columns: ["Catalogue size", "Dimensions"],
        rows: [
          ["12 × 12 in", "310 × 310 mm"],
          ["15 × 15 in", "380 × 380 mm"],
          ["18 × 18 in", "460 × 460 mm"],
          ["18 × 24 in", "460 × 610 mm"],
          ["21 × 21 in", "535 × 535 mm"],
          ["24 × 24 in", "610 × 610 mm"],
        ],
      },
      {
        title: "Round cover sizes",
        columns: ["Catalogue size", "Diameter"],
        rows: [
          ["16R", "400 mm"],
          ["18R", "450 mm"],
          ["24R", "600 mm"],
        ],
      },
    ],
    notes: ["The catalogue lists waterproof, chemical-resistant and slip-resistant features. Confirm project-specific suitability and load requirements with Everspan."],
  },
  {
    slug: "frp-mesh-for-plastering",
    name: "Fiberglass Mesh for Plastering",
    eyebrow: "WALL AND PLASTER REINFORCEMENT",
    subtitle: "Fiberglass mesh options for plaster reinforcement and repair work.",
    description: "The supplied product poster presents fiberglass mesh for plaster reinforcement, masonry joints, corners, openings, waterproofing and renovation work.",
    image: "/images/products/frp-mesh-for-plastering/hero.jpg",
    imageAlt: "Fiberglass mesh roll shown in the supplied Everspan product poster",
    highlights: ["Durable", "Flexible", "Easy to use"],
    benefits: [
      { title: "Crack resistant", description: "Crack resistance is listed in the supplied poster." },
      { title: "High strength", description: "High strength is listed in the supplied poster." },
      { title: "Alkali resistant", description: "Alkali resistance is listed in the supplied poster." },
      { title: "Easy to use", description: "Easy to use is listed in the supplied poster." },
      { title: "Flexible", description: "Flexibility is listed in the supplied poster." },
      { title: "Long durability", description: "Long durability is listed in the supplied poster." },
    ],
    applications: ["Wall plaster reinforcement", "Brick and block masonry joints", "Wall-to-column and wall-to-beam joints", "Corners and openings", "Waterproofing systems", "Renovation and repair work"],
    tables: [{
      title: "Standard roll information",
      columns: ["Supply detail"],
      rows: [
        ["Different GSM options"],
        ["Various widths"],
        ["Custom sizes available"],
      ],
    }],
  },
  {
    slug: "frp-jali-bathroom",
    name: "FRP Jali for Bathroom",
    eyebrow: "BATHROOM AND WET-AREA DRAINAGE",
    subtitle: "FRP drainage jali options for modern wet areas.",
    description: "The supplied product poster presents FRP jali for bathrooms, shower areas and wet zones, with a smooth finish and rounded corners.",
    image: "/images/products/frp-jali-bathroom/hero.jpg",
    imageAlt: "FRP bathroom floor drainage jali shown in the supplied Everspan product poster",
    highlights: ["Water resistant", "Lightweight", "Easy to clean"],
    benefits: [
      { title: "Water resistant", description: "The supplied poster lists water resistance." },
      { title: "Corrosion resistant", description: "Corrosion resistance is listed in the supplied poster." },
      { title: "Lightweight", description: "Lightweight and easy to handle and install." },
      { title: "Easy to clean", description: "Easy cleaning is listed in the supplied poster." },
      { title: "Smooth finish", description: "The poster shows a smooth finish with rounded corners." },
      { title: "Long service life", description: "Long service life is listed in the supplied poster." },
    ],
    applications: ["Bathroom floors", "Shower areas", "Wash areas", "Utility areas", "Balcony and outdoor drains"],
    tables: [{
      title: "Available sizes",
      columns: ["Catalogue size", "Availability"],
      rows: [
        ["6 × 6 in", "Shown in supplied poster"],
        ["8 × 8 in", "Shown in supplied poster"],
        ["10 × 10 in", "Shown in supplied poster"],
      ],
    }],
    notes: ["The supplied poster states that custom sizes are available as per requirement."],
  },
];

export const getCatalogueProduct = (slug: string) => catalogueProducts.find((product) => product.slug === slug);
