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
    imageAlt: "GFRP Bent Elements",
    highlights: ["Rust free", "Precise shapes", "Lightweight"],
    benefits: [
      { title: "Rust free", description: "GFRP reinforcement for concrete applications." },
      { title: "Precise shapes", description: "Custom shapes made as per project drawings." },
      { title: "Saves time on site", description: "Pre-shaped elements help avoid on-site bending." },
      { title: "Lightweight", description: "Lightweight and easy to handle." },
      { title: "Long service life", description: "Durable reinforcement for suitable concrete applications." },
      { title: "Consistent quality", description: "Repeatable shapes for suitable project requirements." },
    ],
    applications: ["Crash barriers", "Precast elements", "Retaining walls", "Drains and channels", "Custom applications"],
    tables: [{
      title: "Available shapes",
      columns: ["Shape", "Availability"],
      rows: [
        ["Stirrups", "Square or rectangular"],
        ["U-bends", "Available"],
        ["L-bends", "Available"],
        ["Closed links", "Available"],
        ["Hooks", "Available"],
        ["Custom shapes", "As per drawing"],
      ],
    }],
    notes: ["Available shapes start from 6 mm."],
  },
  {
    slug: "gfrp-profile",
    name: "GFRP Profiles",
    eyebrow: "COMPOSITE STRUCTURAL PROFILES",
    subtitle: "Rust-free profiles for frames and outdoor fabrication.",
    description: "Lightweight composite profiles for frames, structures and outdoor fabrication, with a surface finish that needs no routine painting and resistance to corrosion, pests and many chemicals.",
    image: "/images/products/gfrp-profile/hero.jpg",
    imageAlt: "GFRP Profiles",
    highlights: ["Rust free", "No routine painting", "Lightweight"],
    benefits: [
      { title: "Rust free", description: "Non-corrosive profile material." },
      { title: "No routine painting", description: "Surface finish that needs no routine painting." },
      { title: "Lightweight", description: "Composite profile options for structures and fabrication." },
      { title: "Low maintenance", description: "Low-maintenance profile option." },
      { title: "Weather resistant", description: "Weather-resistant profile material." },
      { title: "Electrical insulator", description: "Electrical insulation properties." },
    ],
    applications: ["Poultry sheds", "Solar panel frames", "Parking structures and canopies", "Overhead tank structures", "Roofing and outdoor sheds", "Staircases and railings"],
    tables: [{
      title: "Available profile shapes",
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
  },
  {
    slug: "concrete-fibers",
    name: "Concrete Reinforcement Fiber",
    eyebrow: "DISPERSED CONCRETE REINFORCEMENT",
    subtitle: "Fibre options for concrete crack-control requirements.",
    description: "AR glass fibre and polypropylene (PP) fibre options for dispersed reinforcement, with dosage examples for selected applications.",
    image: "/images/products/concrete-fibers/hero.jpg",
    imageAlt: "Concrete Reinforcement Fiber",
    highlights: ["AR glass fibre", "PP fibre", "Dosage examples"],
    benefits: [
      { title: "Crack control", description: "Fibres for crack-control applications." },
      { title: "Reduced shrinkage cracking", description: "Helps reduce shrinkage cracking." },
      { title: "Improved toughness", description: "Improves toughness and ductility." },
      { title: "Reduced water permeability", description: "Helps reduce water permeability." },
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
        title: "M40 test results",
        columns: ["Test metric", "Change"],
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
    description: "GFRP Mesh is a high-strength, non-corrosive reinforcement solution for concrete, precast and other civil applications, with durability in harsh environments and ease of handling and installation.",
    image: "/images/products/gfrp-mesh/hero.jpg",
    imageAlt: "GFRP Mesh",
    highlights: ["Non-corrosive", "Lightweight", "Long service life"],
    benefits: [
      { title: "Rust free", description: "Non-corrosive reinforcement." },
      { title: "Lightweight", description: "Lightweight and easy to install." },
      { title: "Chemical resistant", description: "Resists chemicals." },
      { title: "Non-conductive", description: "Non-conductive reinforcement." },
      { title: "Low maintenance", description: "Low-maintenance reinforcement." },
      { title: "Durability", description: "Long service life and improved durability." },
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
    description: "FRP Manhole Covers offer a durable solution for modern infrastructure, with square and round size options.",
    image: "/images/products/frp-manhole-covers/hero.jpg",
    imageAlt: "FRP Manhole Covers",
    highlights: ["Non-corrosive", "Lightweight", "Square and round options"],
    benefits: [
      { title: "Non-corrosive", description: "Non-corrosive cover material." },
      { title: "High strength", description: "High-strength cover construction." },
      { title: "Lightweight", description: "Lightweight construction." },
      { title: "Weather resistant", description: "Weather-resistant cover material." },
      { title: "Multiple sizes", description: "Square and round cover sizes." },
      { title: "Available colours", description: "White and grey colour options." },
    ],
    applications: ["Roads and footpaths", "Drainage", "Industrial areas", "Landscaping"],
    tables: [
      {
        title: "Square cover sizes",
        columns: ["Size", "Dimensions"],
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
        columns: ["Size", "Diameter"],
        rows: [
          ["16R", "400 mm"],
          ["18R", "450 mm"],
          ["24R", "600 mm"],
        ],
      },
    ],
    notes: ["Waterproof, chemical-resistant and slip-resistant options. Confirm project-specific suitability and load requirements with Everspan."],
  },
  {
    slug: "frp-mesh-for-plastering",
    name: "Fiberglass Mesh for Plastering",
    eyebrow: "WALL AND PLASTER REINFORCEMENT",
    subtitle: "Fiberglass mesh options for plaster reinforcement and repair work.",
    description: "Fiberglass mesh for plaster reinforcement, masonry joints, corners, openings, waterproofing and renovation work.",
    image: "/images/products/frp-mesh-for-plastering/hero.jpg",
    imageAlt: "Fiberglass Mesh for Plastering",
    highlights: ["Durable", "Flexible", "Easy to use"],
    benefits: [
      { title: "Crack resistant", description: "Helps resist cracking." },
      { title: "High strength", description: "High-strength mesh." },
      { title: "Alkali resistant", description: "Resists alkali exposure." },
      { title: "Easy to use", description: "Easy to use." },
      { title: "Flexible", description: "Flexible mesh." },
      { title: "Long durability", description: "Built for long-term durability." },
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
    description: "FRP jali for bathrooms, shower areas and wet zones, with a smooth finish and rounded corners.",
    image: "/images/products/frp-jali-bathroom/hero.jpg",
    imageAlt: "FRP Jali for Bathroom",
    highlights: ["Water resistant", "Lightweight", "Easy to clean"],
    benefits: [
      { title: "Water resistant", description: "Resists water exposure." },
      { title: "Corrosion resistant", description: "Resists corrosion." },
      { title: "Lightweight", description: "Lightweight and easy to handle and install." },
      { title: "Easy to clean", description: "Easy to clean." },
      { title: "Smooth finish", description: "Smooth finish with rounded corners." },
      { title: "Long service life", description: "Designed for a long service life." },
    ],
    applications: ["Bathroom floors", "Shower areas", "Wash areas", "Utility areas", "Balcony and outdoor drains"],
    tables: [{
      title: "Available sizes",
      columns: ["Size", "Availability"],
      rows: [
        ["6 × 6 in", "Available"],
        ["8 × 8 in", "Available"],
        ["10 × 10 in", "Available"],
      ],
    }],
    notes: ["Custom sizes are available as required."],
  },
  {
    slug: "frp-benches",
    name: "FRP Benches",
    eyebrow: "FRP SEATING SOLUTIONS",
    subtitle: "Bench options for public, commercial and project spaces.",
    description: "Everspan lists FRP benches in its product range. Contact the team for current designs, dimensions, finishes, fixing arrangements and suitability for your site.",
    image: "/images/products/product-placeholder.svg",
    imageAlt: "Placeholder visual; contact Everspan for FRP benches product images.",
    highlights: ["Designs to confirm", "Dimensions on request", "Project suitability to confirm"],
    benefits: [
      { title: "Design options", description: "Ask Everspan about available bench designs and configurations." },
      { title: "Dimensions and finish", description: "Request approved dimensions, finishes and fixing details before specification." },
      { title: "Site suitability", description: "Confirm whether the intended environment and installation are supported." },
      { title: "Availability", description: "Confirm current availability and supply options with Everspan." },
    ],
    applications: ["Public and commercial spaces", "Indoor or outdoor seating areas, subject to suitability", "Project-specific installations"],
  },
  {
    slug: "frp-cable-tray",
    name: "FRP Cable Tray",
    eyebrow: "CABLE MANAGEMENT",
    subtitle: "Cable tray options for electrical and service-routing projects.",
    description: "Everspan lists FRP cable tray in its product range. Request the applicable product data, dimensions, load ratings, fittings and fixing requirements before selecting a configuration.",
    image: "/images/products/product-placeholder.svg",
    imageAlt: "Placeholder visual; contact Everspan for FRP cable tray product images.",
    highlights: ["Configurations to confirm", "Load ratings on request", "Installation details to confirm"],
    benefits: [
      { title: "Routing requirements", description: "Discuss cable-routing needs and the intended installation environment." },
      { title: "Available configurations", description: "Ask which tray sections, fittings and accessories are available." },
      { title: "Load information", description: "Obtain the applicable load data and span requirements before specification." },
      { title: "Installation details", description: "Confirm supports, fixings and installation instructions with Everspan." },
    ],
    applications: ["Electrical cable-routing projects", "Building services and utility installations", "Industrial and infrastructure projects, subject to specification"],
  },
  {
    slug: "frp-moulded-grating",
    name: "FRP Moulded Grating",
    eyebrow: "GRATING AND ACCESS SYSTEMS",
    subtitle: "Grating options for access, platform and utility projects.",
    description: "Everspan lists FRP moulded grating in its product range. Request panel dimensions, load ratings, surface details, supports and fixing information to determine suitability for the intended application.",
    image: "/images/products/product-placeholder.svg",
    imageAlt: "Placeholder visual; contact Everspan for FRP moulded grating product images.",
    highlights: ["Panel details on request", "Load ratings to confirm", "Project suitability to confirm"],
    benefits: [
      { title: "Panel information", description: "Request available panel sizes, thicknesses and configuration details." },
      { title: "Load requirements", description: "Confirm the approved loading data and support spacing before use." },
      { title: "Surface and fixing", description: "Ask about available surface finishes, clips and fixing arrangements." },
      { title: "Application review", description: "Confirm suitability with Everspan for the intended site conditions." },
    ],
    applications: ["Walkways and platforms, subject to load suitability", "Utility and drainage areas", "Industrial access projects, subject to specification"],
  },
  {
    slug: "frp-handrails",
    name: "FRP Handrails",
    eyebrow: "HANDRAIL AND ACCESS SYSTEMS",
    subtitle: "Handrail options for access and perimeter applications.",
    description: "Everspan lists FRP handrails in its product range. Contact the team for available configurations, dimensions, connection details, fixing requirements and project-specific suitability.",
    image: "/images/products/product-placeholder.svg",
    imageAlt: "Placeholder visual; contact Everspan for FRP handrail product images.",
    highlights: ["Configurations to confirm", "Fixing details on request", "Site suitability to confirm"],
    benefits: [
      { title: "Configuration", description: "Discuss the required handrail layout and available components." },
      { title: "Dimensions and connections", description: "Request the applicable dimensions, connections and fixing details." },
      { title: "Project suitability", description: "Confirm design requirements and site conditions before selection." },
      { title: "Product documentation", description: "Ask for current product information and installation guidance." },
    ],
    applications: ["Stairs and walkways", "Platforms and access areas", "Industrial and commercial projects, subject to suitability"],
  },
  {
    slug: "nanocon-mix",
    name: "Nanocon Mix",
    eyebrow: "CONCRETE ADMIXTURE",
    subtitle: "A concrete admixture product for project-specific mix requirements.",
    description: "Everspan lists Nanocon Mix as a concrete admixture. Request the current technical data sheet, composition, compatibility guidance, dosage instructions and supported applications before use.",
    image: "/images/products/product-placeholder.svg",
    imageAlt: "Placeholder visual; contact Everspan for Nanocon Mix product images.",
    calculatorId: "admixture",
    highlights: ["Technical data on request", "Compatibility to confirm", "Dosage guidance required"],
    benefits: [
      { title: "Technical documentation", description: "Obtain the current product data sheet and handling instructions from Everspan." },
      { title: "Mix compatibility", description: "Confirm compatibility with the proposed cement, aggregates and other admixtures." },
      { title: "Dosage guidance", description: "Follow approved product-specific dosing instructions for the intended mix." },
      { title: "Application review", description: "Discuss mix requirements and confirm the supported use before a project trial." },
    ],
    applications: ["Concrete mix-design enquiries", "Construction projects evaluating admixture options", "Project trials after product compatibility is confirmed"],
  },
  {
    slug: "cement",
    name: "Cement",
    eyebrow: "CONSTRUCTION MATERIALS",
    subtitle: "Cement supply information for construction requirements.",
    description: "Contact Everspan to confirm the available cement type and grade, manufacturer, packaging, supply quantity and current technical documentation. This page does not specify a cement grade or performance value.",
    image: "/images/products/product-placeholder.svg",
    imageAlt: "Placeholder visual; contact Everspan for cement product images.",
    highlights: ["Grade to confirm", "Packaging on request", "Availability to confirm"],
    benefits: [
      { title: "Product grade", description: "Confirm the exact cement type and grade before ordering." },
      { title: "Supply details", description: "Ask about manufacturer, packaging, order quantity and availability." },
      { title: "Technical documents", description: "Request the applicable product documentation and compliance information." },
      { title: "Application suitability", description: "Select cement according to project specifications and professional guidance." },
    ],
    applications: ["Concrete and mortar preparation, subject to product grade", "Masonry and general construction, subject to suitability", "Construction projects with confirmed material specifications"],
  },
  {
    slug: "gypsum-plaster",
    name: "Gypsum Plaster",
    eyebrow: "INTERIOR FINISHING",
    subtitle: "Gypsum plaster options for wall and ceiling finishing.",
    description: "Everspan lists gypsum plaster in its product range. Request the product specification, substrate suitability, application instructions, coverage information and handling guidance before use.",
    image: "/images/products/product-placeholder.svg",
    imageAlt: "Placeholder visual; contact Everspan for gypsum plaster product images.",
    highlights: ["Specifications on request", "Substrate suitability to confirm", "Coverage details on request"],
    benefits: [
      { title: "Product specification", description: "Obtain the current product data and recommended application conditions." },
      { title: "Substrate preparation", description: "Confirm suitable substrates and preparation requirements before application." },
      { title: "Coverage and application", description: "Request product-specific coverage, thickness and application guidance." },
      { title: "Handling guidance", description: "Follow the supplied product instructions for storage, preparation and use." },
    ],
    applications: ["Interior wall finishing, subject to product suitability", "Ceiling and interior surface finishing, subject to specification", "Repair and renovation finishing work, subject to substrate suitability"],
  },
];

export const getCatalogueProduct = (slug: string) => catalogueProducts.find((product) => product.slug === slug);
