import { defineArrayMember, defineField, defineType } from "sanity";

const diameterOptions = [6, 8, 10, 12, 14, 16, 20];
const tmtWeights = new Map([
  [6, 0.222],
  [8, 0.395],
  [10, 0.617],
  [12, 0.889],
  [14, 14 ** 2 / 162],
  [16, 1.58],
  [20, 2.469],
]);
const gfrpValues = new Map([
  [6, { weightKgPerMetre: 0.065, pricePerMetre: 15.34 }],
  [8, { weightKgPerMetre: 0.114, pricePerMetre: 26.23 }],
  [10, { weightKgPerMetre: 0.175, pricePerMetre: 39.24 }],
  [12, { weightKgPerMetre: 0.24, pricePerMetre: 50.98 }],
  [14, { weightKgPerMetre: 0.3, pricePerMetre: 63.72 }],
  [16, { weightKgPerMetre: 0.4, pricePerMetre: 84.96 }],
  [20, { weightKgPerMetre: 0.675, pricePerMetre: 143.37 }],
]);
const gridSpacingOptions = [
  { label: '6" × 6" / 150 × 150 mm', spacingMm: 152.4 },
  { label: '8" × 8" / 200 × 200 mm', spacingMm: 203.2 },
  { label: '9" × 9" / 225 × 225 mm', spacingMm: 228.6 },
  { label: '12" × 12" / 300 × 300 mm', spacingMm: 304.8 },
];

export const rebarCalculatorSettings = defineType({
  name: "rebarCalculatorSettings",
  title: "Rebar Calculator Settings",
  type: "document",
  groups: [
    { name: "rates", title: "Rates and tax", default: true },
    { name: "diameters", title: "Weights and tensile capacity" },
    { name: "grid", title: "Grid spacing options" },
    { name: "co2", title: "Verified CO₂ factors" },
  ],
  initialValue: {
    tmtRatePerKg: 73,
    tmtPriceIncludesGst: false,
    gfrpPriceIncludesGst: true,
    gstPercentage: 18,
    diameters: diameterOptions.map((diameterMm) => {
      const gfrp = gfrpValues.get(diameterMm);
      return {
        diameterMm,
        tmtWeightKgPerMetre: tmtWeights.get(diameterMm),
        gfrpWeightKgPerMetre: gfrp?.weightKgPerMetre,
        gfrpPricePerMetre: gfrp?.pricePerMetre,
      };
    }),
    gridSpacingOptions,
    co2: { verified: false, unit: "kgCO2ePerKg" },
  },
  fields: [
    defineField({
      name: "tmtRatePerKg",
      title: "TMT rate per kg (INR)",
      type: "number",
      group: "rates",
      description: "Provisional starting value. Confirm the current rate before publishing comparisons.",
      validation: (Rule) => Rule.required().min(0.01),
    }),
    defineField({
      name: "tmtPriceIncludesGst",
      title: "TMT rate includes GST",
      type: "boolean",
      group: "rates",
      description: "Enable if the entered TMT rate per kg already includes GST.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "gfrpPriceIncludesGst",
      title: "GFRP prices include GST",
      type: "boolean",
      group: "rates",
      description: "Enable if the GFRP price per metre already includes GST.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "gstPercentage",
      title: "GST percentage",
      type: "number",
      group: "rates",
      validation: (Rule) => Rule.required().min(0).max(100),
    }),
    defineField({
      name: "diameters",
      title: "Diameter settings",
      type: "array",
      group: "diameters",
      description: "Provisional starting values. Verify weights, prices and tensile-load data before publishing.",
      validation: (Rule) => Rule.required().min(1),
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "diameterMm",
              title: "Diameter (mm)",
              type: "number",
              options: { list: diameterOptions },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "tmtWeightKgPerMetre",
              title: "TMT weight per metre (kg)",
              type: "number",
              validation: (Rule) => Rule.required().min(0.0001),
            }),
            defineField({
              name: "gfrpWeightKgPerMetre",
              title: "GFRP weight per metre (kg)",
              type: "number",
              validation: (Rule) => Rule.required().min(0.0001),
            }),
            defineField({
              name: "gfrpPricePerMetre",
              title: "GFRP price per metre (INR)",
              type: "number",
              validation: (Rule) => Rule.required().min(0),
            }),
            defineField({
              name: "tmtTensileLoadKN",
              title: "TMT tensile load capacity per bar (kN)",
              type: "number",
              description: "Client-approved values take precedence. If blank, the website uses an illustrative placeholder based on 500 MPa. Replace it with approved data; this is not engineering advice.",
              validation: (Rule) => Rule.min(0.0001),
            }),
            defineField({
              name: "tensileLoadKN",
              title: "GFRP tensile load capacity per bar (kN)",
              type: "number",
              description: "Client-approved values take precedence. If blank, the website uses an illustrative placeholder based on 500 MPa. Replace it with approved data; this is not engineering advice.",
              validation: (Rule) => Rule.min(0.0001),
            }),
          ],
          preview: {
            select: { title: "diameterMm", subtitle: "gfrpPricePerMetre" },
            prepare: ({ title, subtitle }) => ({
              title: `${title ?? "Diameter"} mm`,
              subtitle: subtitle == null ? "GFRP price not configured" : `INR ${subtitle} per metre`,
            }),
          },
        }),
      ],
    }),
    defineField({
      name: "gridSpacingOptions",
      title: "Grid spacing options",
      type: "array",
      group: "grid",
      description: "The calculator lists these options in millimetres.",
      validation: (Rule) => Rule.required().min(1),
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Display label",
              type: "string",
              validation: (Rule) => Rule.required().max(80),
            }),
            defineField({
              name: "spacingMm",
              title: "Spacing (mm)",
              type: "number",
              validation: (Rule) => Rule.required().min(25).max(2000),
            }),
          ],
          preview: { select: { title: "label", subtitle: "spacingMm" } },
        }),
      ],
    }),
    defineField({
      name: "co2",
      title: "Verified CO₂ factors",
      type: "object",
      group: "co2",
      fields: [
        defineField({
          name: "verified",
          title: "Factors verified and approved",
          type: "boolean",
          description: "CO₂ estimates stay hidden unless this is enabled and both factors are entered.",
          initialValue: false,
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "tmtEmissionFactor",
          title: "TMT emission factor",
          type: "number",
          description: "Enter an approved factor only.",
          validation: (Rule) => Rule.min(0.0001),
        }),
        defineField({
          name: "gfrpEmissionFactor",
          title: "GFRP emission factor",
          type: "number",
          description: "Enter an approved factor only.",
          validation: (Rule) => Rule.min(0.0001),
        }),
        defineField({
          name: "unit",
          title: "Emission factor unit",
          type: "string",
          options: {
            list: [
              { title: "kg CO₂e per kg material", value: "kgCO2ePerKg" },
              { title: "kg CO₂e per tonne material", value: "kgCO2ePerTonne" },
            ],
          },
          initialValue: "kgCO2ePerKg",
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Rebar Calculator Settings" }),
  },
});
