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
  productSheet?: { image: string; alt: string; width: number; height: number };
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
    name: "FRP Profiles",
    eyebrow: "COMPOSITE STRUCTURAL PROFILES",
    subtitle: "Rust-free profiles for frames and outdoor fabrication.",
    description: "Lightweight composite profiles for frames, structures and outdoor fabrication, with a surface finish that needs no routine painting and resistance to corrosion, pests and many chemicals.",
    image: "/images/products/gfrp-profile/hero.jpg",
    imageAlt: "FRP Profiles",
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
    name: "Concrete Fiber",
    eyebrow: "DISPERSED CONCRETE REINFORCEMENT",
    subtitle: "Fibre options for concrete crack-control requirements.",
    description: "AR glass fibre and polypropylene (PP) fibre options for dispersed reinforcement, with dosage examples for selected applications.",
    image: "/images/products/concrete-fibers/hero.jpg",
    imageAlt: "Concrete Fiber",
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
    productSheet: {
      image: "/images/products/product-sheets/concrete-reinforcement-fibre.jpg",
      alt: "Everspan concrete reinforcement fibre product information and dosage examples",
      width: 1024,
      height: 1536,
    },
  },
  {
    slug: "crack-control-fibres",
    name: "Crack Control Fibres",
    eyebrow: "PAINTS, COATINGS & PLASTER",
    subtitle: "Fibre options for crack control in paints, coatings and plaster.",
    description: "Everspan's supplied product information describes fibres for paints, coatings and plaster, with stated aims of reducing micro-cracking in paint films, improving coating durability, and helping surfaces absorb impact while remaining intact.",
    image: "/images/products/product-sheets/crack-control-fibres.jpg",
    imageAlt: "Everspan crack control fibres information for paints, coatings and plaster",
    highlights: ["Crack control", "Better durability", "Stronger surfaces"],
    benefits: [
      { title: "Paint and coating support", description: "The supplied product sheet presents the fibres for paints, coatings and plaster." },
      { title: "Micro-crack reduction", description: "The sheet describes reducing micro-cracking in the paint film." },
      { title: "Surface durability", description: "The sheet describes reinforcement to help make coatings more durable." },
      { title: "Impact absorption", description: "The sheet describes helping a coating absorb impact and remain intact." },
    ],
    applications: ["Paints", "Coatings", "Plaster"],
    tables: [{
      title: "Available fibre lengths",
      columns: ["Fibre length"],
      rows: [["1 mm"], ["3 mm"]],
    }],
    notes: ["Confirm product selection, inclusion rate, handling and application suitability with Everspan before use."],
  },
  {
    slug: "ready-plaster",
    name: "Ready Plaster",
    eyebrow: "CEMENT-BASED WALL PLASTER",
    subtitle: "Polymer-modified ready-mix plaster for efficient wall finishing.",
    description: "The supplied product sheet describes KI's Ready Plaster as a polymer-modified, ready-mix cement-based wall plaster for efficient and consistent plastering. It lists high bond strength, crack resistance and easy application.",
    image: "/images/products/ready-plaster/ready_plaster.PNG",
    imageAlt: "KI's Ready Plaster product sheet with product bag and plastering applications",
    highlights: ["High bond strength", "Crack resistant", "Water resistant", "Easy application", "2 days curing"],
    benefits: [
      { title: "Ready-mix plaster", description: "The supplied sheet describes a polymer-modified, ready-mix cement-based wall plaster." },
      { title: "Bond and crack resistance", description: "High bond strength and crack resistance are listed product attributes." },
      { title: "Water resistant", description: "The supplied sheet lists water resistance as a product attribute." },
      { title: "Easy application", description: "The sheet describes the product as easy to apply and consistent to use." },
      { title: "Two-day curing", description: "The sheet states that further finishing is possible in two days; confirm site conditions and instructions with Everspan." },
    ],
    applications: ["Interior wall plastering", "Exterior wall plastering", "Residential buildings", "Commercial buildings", "Masonry and concrete walls"],
    tables: [
      {
        title: "Technical information from the supplied sheet",
        columns: ["Property", "Result"],
        rows: [
          ["Appearance", "Ready-mix powder"],
          ["Colour", "Grey"],
          ["Pot life at 27°C", "Approximately 1 hour"],
          ["Compressive strength (28 days)", "≥ 5.5 N/mm²"],
          ["Tensile adhesion strength", "≥ 0.5 N/mm²"],
          ["Bulk density", "1.4–1.6 g/cc"],
          ["Recommended application thickness", "10–12 mm"],
          ["Water demand", "Approximately 16–18%"],
        ],
      },
      {
        title: "Coverage listed in the supplied sheet",
        columns: ["Pack and thickness", "Coverage"],
        rows: [["40 kg bag at 10–12 mm", "15–20 sq. ft."]],
      },
    ],
    notes: [
      "Coverage may vary with surface condition. Shelf life is listed as 12 months from manufacture for unopened product; store cool and dry, away from moisture.",
      "Technical figures are transcribed from the supplied product sheet. Confirm current specifications, preparation and application guidance with Everspan before use.",
    ],
  },
  {
    slug: "block-joint",
    name: "Block Joint",
    eyebrow: "THIN-BED BLOCK JOINTING MORTAR",
    subtitle: "KI's Continental thin-bed mortar for block masonry.",
    description: "The supplied product sheet describes KI's Continental Block Joint Mortar as a factory-formulated thin-bed mortar for AAC, CLC, concrete blocks and fly-ash bricks, providing strong bonding for block masonry.",
    image: "/images/products/block-joint/block_joint.PNG",
    imageAlt: "KI's Continental Block Joint Mortar product sheet with block masonry applications",
    highlights: ["High bond strength", "Thin-bed application", "Crack resistant", "Saves time and labour"],
    benefits: [
      { title: "Thin-bed mortar", description: "The supplied sheet describes 3–5 mm thin joints for block masonry." },
      { title: "Strong bonding", description: "High bond strength is listed as a product attribute." },
      { title: "Workability", description: "Excellent workability and time and labour savings are listed in the supplied sheet." },
      { title: "Crack resistance", description: "Crack resistance is listed as a product attribute." },
    ],
    applications: ["AAC block masonry", "CLC block construction", "Fly-ash block masonry", "Concrete block construction", "Interior and exterior block walls"],
    tables: [{
      title: "Technical information from the supplied sheet",
      columns: ["Property", "Result"],
      rows: [
        ["Appearance", "Thin-bed jointing mortar"],
        ["Colour", "Grey"],
        ["Pot life", "1.5–2 hours"],
        ["Compressive strength (28 days)", "≥ 6.0 N/mm²"],
        ["Tensile splitting strength (28 days)", "≥ 0.35 N/mm²"],
        ["Thin-joint thickness described", "3–5 mm"],
      ],
    }],
    notes: [
      "The supplied sheet also lists 10–12 mm as a recommended application thickness, which differs from its 3–5 mm thin-joint description. Confirm the application thickness with Everspan before use.",
      "Shelf life is listed as 24 months. Store in a cool, dry place, protected from moisture, and keep sealed until use. Confirm current specifications and application guidance with Everspan.",
    ],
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
    name: "Fibre Glass Mesh",
    eyebrow: "WALL AND PLASTER REINFORCEMENT",
    subtitle: "Fiberglass mesh options for plaster reinforcement and repair work.",
    description: "Fiberglass mesh for plaster reinforcement, masonry joints, corners, openings, waterproofing and renovation work.",
    image: "/images/products/frp-mesh-for-plastering/hero.jpg",
    imageAlt: "Fibre Glass Mesh",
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
    subtitle: "Lightweight, durable cable trays for cable-routing projects.",
    description: "The supplied Everspan product sheet shows perforated and ladder FRP/GRP cable trays, with accessory options for common routing layouts.",
    image: "/images/products/frp-cable-tray/hero.jpg",
    imageAlt: "FRP cable tray routed through an industrial facility",
    highlights: ["Corrosion resistant", "Lightweight", "Non-conductive", "Low maintenance"],
    benefits: [
      { title: "Perforated trays", description: "The product sheet describes ventilation and cable support for general industrial and commercial use." },
      { title: "Ladder trays", description: "The product sheet describes high strength and load-bearing capacity for heavy-duty applications." },
      { title: "FRP/GRP construction", description: "Listed product attributes include corrosion resistance, light weight and non-conductivity." },
      { title: "Tray accessories", description: "The sheet shows bends, tees, crosses, coupler plates and reducers for routing layouts." },
    ],
    applications: ["Industrial platforms", "Process plants", "Marine and offshore", "Water treatment plants", "Commercial buildings", "Cable routing and utility areas"],
    tables: [{
      title: "Tray styles and accessories",
      columns: ["Configuration", "Product-sheet details"],
      rows: [
        ["Perforated tray", "Ventilation and cable support; shown for general industrial and commercial use."],
        ["Ladder tray", "Shown for heavy-duty applications; the sheet notes high strength and load-bearing capacity."],
        ["Perforated tray accessories", "90° and 45° horizontal bends; inside and outside vertical bends; coupler plates; tee and cross bends."],
        ["Ladder tray accessories", "Straight sections; inside and outside vertical radius bends; horizontal tees, bends and radius crosses; straight and left/right reducers."],
      ],
    }],
    notes: ["Confirm dimensions, load ratings, supports, fixings and installation requirements with Everspan for the intended project."],
    productSheet: {
      image: "/images/products/product-sheets/frp-cable-trays.jpg",
      alt: "Everspan FRP and GRP cable tray information with accessory configurations and applications",
      width: 1254,
      height: 1254,
    },
  },
  {
    slug: "frp-moulded-grating",
    name: "FRP Moulded Grating",
    eyebrow: "GRATING AND ACCESS SYSTEMS",
    subtitle: "Moulded and pultruded grating options for access and utility projects.",
    description: "The supplied Everspan product sheet presents FRP/GRP moulded and pultruded grating, with panel-size and colour options for project enquiries.",
    image: "/images/products/frp-moulded-grating/hero.jpg",
    imageAlt: "Colourful FRP moulded grating panels shown in the supplied Everspan product sheet",
    highlights: ["Moulded and pultruded options", "Two standard panel sizes", "Multiple colour options", "Project loads to confirm"],
    benefits: [
      { title: "Moulded grating", description: "The sheet describes fibreglass-and-resin grating as lightweight, durable and corrosion resistant, with a non-slip surface." },
      { title: "Pultruded grating", description: "The sheet describes high-strength, durable grating with load-bearing capacity for heavy-duty access uses." },
      { title: "Non-conductive", description: "Listed as an attribute of the moulded grating." },
      { title: "Fire retardant", description: "Listed as an attribute of the pultruded grating." },
      { title: "Low maintenance", description: "Listed as an attribute of the pultruded grating." },
      { title: "Colour options", description: "Grey, yellow, green, red, blue and custom colours are shown." },
    ],
    applications: ["Industrial platforms", "Marine", "Water treatment plants", "Solar rooftop walkways", "Civil infrastructure", "Gutter covers and drainage channels", "Industrial staircases"],
    tables: [
      {
        title: "Standard panel sizes",
        columns: ["Panel size"],
        rows: [
          ["1220 × 3660 × 25 mm"],
          ["1340 × 4040 × 25 mm"],
        ],
      },
      {
        title: "Grating types",
        columns: ["Type", "Product-sheet details"],
        rows: [
          ["Moulded", "Fibreglass-and-resin grating; lightweight, corrosion resistant and shown with a non-slip surface."],
          ["Pultruded", "High-strength and durable grating shown for heavy-duty platforms, walkways and stair treads."],
        ],
      },
    ],
    notes: ["Confirm the panel type, load data, support spacing, fire documentation, fixing details and project suitability with Everspan."],
    productSheet: {
      image: "/images/products/product-sheets/frp-moulded-grating.jpg",
      alt: "Everspan FRP and GRP moulded and pultruded grating product information",
      width: 1733,
      height: 2600,
    },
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
];

export const productDirectoryItems = [
  { slug: "gfrp-rebar", name: "GFRP Rebar", category: "CONCRETE REINFORCEMENT", image: undefined, imageAlt: undefined, variant: "rebar" },
  ...catalogueProducts.map((product) => ({
    slug: product.slug,
    name: product.name,
    category: product.eyebrow,
    image: product.slug === "crack-control-fibres" || product.slug === "ready-plaster" || product.slug === "block-joint" ? product.image : undefined,
    imageAlt: product.slug === "crack-control-fibres" || product.slug === "ready-plaster" || product.slug === "block-joint" ? product.imageAlt : undefined,
    variant: product.slug.includes("mesh")
      ? "mesh"
      : product.slug.includes("fiber")
        ? "fibres"
        : product.slug.includes("profile") || product.slug.includes("cable") || product.slug.includes("grating") || product.slug.includes("handrail")
          ? "profiles"
          : product.slug.includes("bent")
            ? "bent"
            : product.slug.includes("manhole") || product.slug.includes("jali") || product.slug.includes("bench")
              ? "cover"
              : "structures",
  })),
];

export const getCatalogueProduct = (slug: string) => catalogueProducts.find((product) => product.slug === slug);
