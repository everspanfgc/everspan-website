import { defineArrayMember, defineField, defineType } from "sanity";

const diameters = [6, 8, 10, 12, 14, 16, 20];
const initialLowerDiameterMappings = [
  { selectedDiameterMm: 6 },
  { selectedDiameterMm: 8, lowerDiameterMm: 6 },
  { selectedDiameterMm: 10, lowerDiameterMm: 8 },
  { selectedDiameterMm: 12, lowerDiameterMm: 10 },
  { selectedDiameterMm: 14, lowerDiameterMm: 12 },
  { selectedDiameterMm: 16, lowerDiameterMm: 14 },
  { selectedDiameterMm: 20, lowerDiameterMm: 16 },
];
const initialTmtWeights = new Map([
  [6, 0.222],
  [8, 0.395],
  [10, 0.617],
  [12, 0.889],
  [14, 14 ** 2 / 162],
  [16, 1.58],
  [20, 2.469],
]);
const initialGfrpValues = new Map([
  [6, { weightKgPerMetre: 0.065, pricePerMetre: 15.34 }],
  [8, { weightKgPerMetre: 0.114, pricePerMetre: 26.23 }],
  [10, { weightKgPerMetre: 0.175, pricePerMetre: 39.24 }],
  [12, { weightKgPerMetre: 0.24, pricePerMetre: 50.98 }],
  [14, { weightKgPerMetre: 0.3, pricePerMetre: 63.72 }],
  [16, { weightKgPerMetre: 0.4, pricePerMetre: 84.96 }],
  [20, { weightKgPerMetre: 0.675, pricePerMetre: 143.37 }],
]);
const initialGridSpacingOptions = [
  { label: '6" × 6" / 150 × 150 mm', spacingMm: 152.4 },
  { label: '8" × 8" / 200 × 200 mm', spacingMm: 203.2 },
  { label: '9" × 9" / 225 × 225 mm', spacingMm: 228.6 },
  { label: '12" × 12" / 300 × 300 mm', spacingMm: 304.8 },
];

export const flooringCalculatorSettings = defineType({
  name: "flooringCalculatorSettings",
  title: "Flooring Calculator Settings",
  type: "document",
  groups: [
    { name: "tmt", title: "TMT settings", default: true },
    { name: "gfrp", title: "GFRP settings" },
    { name: "grid", title: "Grid spacing" },
    { name: "co2", title: "CO₂ estimates" },
  ],
  initialValue: {
    tmt: {
      pricePerKg: 73,
      gstPercentage: 18,
      priceIncludesGst: false,
      weightOverrides: diameters.map((diameterMm) => ({
        diameterMm,
        weightKgPerMetre: initialTmtWeights.get(diameterMm),
      })),
    },
    gfrp: {
      priceIncludesGst: true,
      byDiameter: diameters.map((diameterMm) => ({
        diameterMm,
        ...initialGfrpValues.get(diameterMm),
      })),
    },
    lowerDiameterMapping: initialLowerDiameterMappings,
    gridSpacingOptions: initialGridSpacingOptions,
    co2: {
      enabled: false,
      unit: "kgCO2ePerKg",
    },
  },
  fields: [
    defineField({
      name: "tmt",
      title: "TMT settings",
      type: "object",
      group: "tmt",
      fields: [
        defineField({
          name: "pricePerKg",
          title: "TMT price per kg (INR)",
          type: "number",
          description: "Default rate specified in the supplied calculator brief. Confirm the current rate before publishing comparisons.",
          validation: (Rule) => Rule.required().min(0),
        }),
        defineField({
          name: "gstPercentage",
          title: "GST percentage",
          type: "number",
          description: "Applied only to rates configured as GST-exclusive.",
          validation: (Rule) => Rule.required().min(0).max(100),
        }),
        defineField({
          name: "priceIncludesGst",
          title: "TMT price includes GST",
          type: "boolean",
          description: "Enable when the entered TMT price per kg already includes GST.",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "weightOverrides",
          title: "TMT weight per metre",
          type: "array",
          description: "Editable starting weights from the supplied reference image. The 14 mm value is derived using diameter² ÷ 162 because it is not listed in the reference table. Blank values use that formula.",
          of: [
            defineArrayMember({
              type: "object",
              fields: [
                defineField({
                  name: "diameterMm",
                  title: "Diameter (mm)",
                  type: "number",
                  options: { list: diameters },
                  validation: (Rule) => Rule.required(),
                }),
                defineField({
                  name: "weightKgPerMetre",
                  title: "Weight (kg/m)",
                  type: "number",
                  validation: (Rule) => Rule.min(0.0001),
                }),
              ],
              preview: {
                select: { title: "diameterMm", subtitle: "weightKgPerMetre" },
                prepare: ({ title, subtitle }) => ({
                  title: `${title ?? "Diameter"} mm`,
                  subtitle: subtitle == null ? "Derived using D² / 162" : `${subtitle} kg/m`,
                }),
              },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "gfrp",
      title: "GFRP settings",
      type: "object",
      group: "gfrp",
      fields: [
        defineField({
          name: "priceIncludesGst",
          title: "GFRP prices include GST",
          type: "boolean",
          description: "The supplied Shinestar price list dated 1 April 2026 gives GST-inclusive prices. Verify current prices before publishing; change this only when configured prices exclude GST.",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "byDiameter",
          title: "GFRP values by diameter",
          type: "array",
          description: "Starting weights and GST-inclusive prices come from the supplied Shinestar price list dated 1 April 2026; verify current prices before publishing. Update these values as needed. Tensile load capacity is not included in that list and remains blank until approved data is supplied.",
          of: [
            defineArrayMember({
              type: "object",
              fields: [
                defineField({
                  name: "diameterMm",
                  title: "Diameter (mm)",
                  type: "number",
                  options: { list: diameters },
                  validation: (Rule) => Rule.required(),
                }),
                defineField({
                  name: "weightKgPerMetre",
                  title: "Weight (kg/m)",
                  type: "number",
                  validation: (Rule) => Rule.min(0.0001),
                }),
                defineField({
                  name: "pricePerMetre",
                  title: "Price per metre (INR)",
                  type: "number",
                  validation: (Rule) => Rule.min(0.0001),
                }),
                defineField({
                  name: "tensileLoadKN",
                  title: "Tensile load capacity (kN)",
                  type: "number",
                  description: "Enter a project-approved technical value. Do not treat provisional data as verified engineering advice.",
                  validation: (Rule) => Rule.min(0.0001),
                }),
              ],
              preview: {
                select: { title: "diameterMm", subtitle: "pricePerMetre" },
                prepare: ({ title, subtitle }) => ({
                  title: `${title ?? "Diameter"} mm`,
                  subtitle: subtitle == null ? "GFRP values not configured" : `INR ${subtitle} per metre`,
                }),
              },
            }),
          ],
        }),
        defineField({
          name: "lowerDiameterMapping",
          title: "Lower-diameter comparison mapping",
          type: "array",
          description: "Choose the comparison diameter for each selected TMT diameter. Use no lower diameter for 6 mm.",
          of: [
            defineArrayMember({
              type: "object",
              fields: [
                defineField({
                  name: "selectedDiameterMm",
                  title: "Selected diameter (mm)",
                  type: "number",
                  options: { list: diameters },
                  validation: (Rule) => Rule.required(),
                }),
                defineField({
                  name: "lowerDiameterMm",
                  title: "Lower comparison diameter (mm)",
                  type: "number",
                  options: { list: diameters },
                  description: "Leave blank when no lower-diameter comparison is available.",
                  validation: (Rule) => Rule.custom((value, context) => {
                    if (value == null) return true;
                    const selected = (context.parent as { selectedDiameterMm?: number } | undefined)?.selectedDiameterMm;
                    return typeof selected === "number" && value < selected
                      ? true
                      : "The comparison diameter must be lower than the selected diameter.";
                  }),
                }),
              ],
              preview: {
                select: { title: "selectedDiameterMm", subtitle: "lowerDiameterMm" },
                prepare: ({ title, subtitle }) => ({
                  title: `${title ?? "Selected"} mm`,
                  subtitle: subtitle == null ? "No lower comparison" : `Compare with ${subtitle} mm`,
                }),
              },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "gridSpacingOptions",
      title: "Predefined grid spacing options",
      type: "array",
      group: "grid",
      description: "Spacing is stored in millimetres. The supplied inch presets use exact inch-to-mm conversions (for example, 6 inches = 152.4 mm) while the metric label is approximate.",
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
      title: "CO₂ estimate settings",
      type: "object",
      group: "co2",
      fields: [
        defineField({
          name: "enabled",
          title: "Show CO₂ estimates",
          type: "boolean",
          description: "Disabled by default. Enable only after approved emission factors are entered.",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "tmtEmissionFactor",
          title: "TMT emission factor",
          type: "number",
          description: "Enter an approved factor in the selected unit. No factor is pre-populated.",
          validation: (Rule) => Rule.min(0),
        }),
        defineField({
          name: "gfrpEmissionFactor",
          title: "GFRP emission factor",
          type: "number",
          description: "Enter an approved factor in the selected unit. No factor is pre-populated.",
          validation: (Rule) => Rule.min(0),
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
    prepare: () => ({ title: "Flooring Calculator Settings" }),
  },
});
