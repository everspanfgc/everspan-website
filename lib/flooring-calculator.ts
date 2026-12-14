import type { FlooringCalculatorSettingsDocument } from "@/lib/sanity/types";

export const FLOORING_DIAMETERS = [6, 8, 10, 12, 14, 16, 20] as const;
export type FlooringDiameter = (typeof FLOORING_DIAMETERS)[number];
export type FlooringAreaUnit = "sqft" | "sqm";
export type FlooringDimensionUnit = "ft" | "m";
export type FlooringCalculationMethod = "area" | "dimensions";
export type EmissionFactorUnit = "kgCO2ePerKg" | "kgCO2ePerTonne";

export type FlooringCalculatorSettings = {
  tmt: {
    pricePerKg: number;
    gstPercentage: number;
    priceIncludesGst: boolean;
    weightOverridesKgPerMetre: Record<FlooringDiameter, number | null>;
  };
  gfrp: {
    priceIncludesGst: boolean;
    byDiameter: Record<FlooringDiameter, {
      weightKgPerMetre: number | null;
      pricePerMetre: number | null;
      tensileLoadKN: number | null;
    }>;
  };
  lowerDiameterMapping: Record<FlooringDiameter, FlooringDiameter | null>;
  gridSpacingOptions: { label: string; spacingMm: number }[];
  co2: {
    enabled: boolean;
    tmtEmissionFactor: number | null;
    gfrpEmissionFactor: number | null;
    unit: EmissionFactorUnit;
  };
};

const createDefaultGfrpSettings = (): Record<FlooringDiameter, {
  weightKgPerMetre: number | null;
  pricePerMetre: number | null;
  tensileLoadKN: number | null;
}> => ({
  6: { weightKgPerMetre: 0.065, pricePerMetre: 15.34, tensileLoadKN: null },
  8: { weightKgPerMetre: 0.114, pricePerMetre: 26.23, tensileLoadKN: null },
  10: { weightKgPerMetre: 0.175, pricePerMetre: 39.24, tensileLoadKN: null },
  12: { weightKgPerMetre: 0.24, pricePerMetre: 50.98, tensileLoadKN: null },
  14: { weightKgPerMetre: 0.3, pricePerMetre: 63.72, tensileLoadKN: null },
  16: { weightKgPerMetre: 0.4, pricePerMetre: 84.96, tensileLoadKN: null },
  20: { weightKgPerMetre: 0.675, pricePerMetre: 143.37, tensileLoadKN: null },
});

const DEFAULT_GRID_SPACING_OPTIONS = [
  { label: '6" × 6" / 150 × 150 mm', spacingMm: 152.4 },
  { label: '8" × 8" / 200 × 200 mm', spacingMm: 203.2 },
  { label: '9" × 9" / 225 × 225 mm', spacingMm: 228.6 },
  { label: '12" × 12" / 300 × 300 mm', spacingMm: 304.8 },
];

export const DEFAULT_FLOORING_CALCULATOR_SETTINGS: FlooringCalculatorSettings = {
  tmt: {
    pricePerKg: 73,
    gstPercentage: 18,
    priceIncludesGst: false,
    weightOverridesKgPerMetre: {
      6: 0.222,
      8: 0.395,
      10: 0.617,
      12: 0.889,
      14: 14 ** 2 / 162,
      16: 1.58,
      20: 2.469,
    },
  },
  gfrp: {
    priceIncludesGst: true,
    byDiameter: createDefaultGfrpSettings(),
  },
  lowerDiameterMapping: {
    6: null,
    8: 6,
    10: 8,
    12: 10,
    14: 12,
    16: 14,
    20: 16,
  },
  gridSpacingOptions: DEFAULT_GRID_SPACING_OPTIONS,
  co2: {
    enabled: false,
    tmtEmissionFactor: null,
    gfrpEmissionFactor: null,
    unit: "kgCO2ePerKg",
  },
};

export type FlooringCalculatorInput = {
  method: FlooringCalculationMethod;
  area: number;
  areaUnit: FlooringAreaUnit;
  length: number;
  breadth: number;
  dimensionUnit: FlooringDimensionUnit;
  spacingMm: number;
  diameterMm: FlooringDiameter;
  tmtPricePerKg: number;
  tmtPriceIncludesGst: boolean;
};

export type FlooringMaterialResult = {
  material: "TMT" | "GFRP";
  diameterMm: FlooringDiameter;
  weightKgPerMetre: number | null;
  tensileLoadKN: number | null;
  lengthRequiredMetres: number;
  costPerMetre: number | null;
  totalMaterialCost: number | null;
  costPerSqFt: number | null;
  savings: number | null;
  savingsPercentage: number | null;
  savingsPerSqFt: number | null;
  co2SavingsKg: number | null;
};

export type FlooringCalculationResult = {
  method: FlooringCalculationMethod;
  areaSqFt: number;
  runningMetres: number;
  spacingMm: number;
  selectedDiameterMm: FlooringDiameter;
  lowerDiameterMm: FlooringDiameter | null;
  tmtPriceIncludesGst: boolean;
  gfrpPriceIncludesGst: boolean;
  gstPercentage: number;
  tmt: FlooringMaterialResult;
  sameDiameterGfrp: FlooringMaterialResult;
  lowerDiameterGfrp: FlooringMaterialResult | null;
  co2Available: boolean;
  inputSummary: string;
};

export type FlooringCalculationOutcome =
  | { success: true; result: FlooringCalculationResult }
  | { success: false; error: string };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const isFiniteNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

const positiveOrNull = (value: unknown) =>
  isFiniteNumber(value) && value > 0 ? value : null;

const nonNegativeOrNull = (value: unknown) =>
  isFiniteNumber(value) && value >= 0 ? value : null;

const isFlooringDiameter = (value: unknown): value is FlooringDiameter =>
  FLOORING_DIAMETERS.some((diameter) => diameter === value);

function getNestedRecord(record: Record<string, unknown>, key: string) {
  const value = record[key];
  return isRecord(value) ? value : {};
}

function isEmissionFactorUnit(value: unknown): value is EmissionFactorUnit {
  return value === "kgCO2ePerKg" || value === "kgCO2ePerTonne";
}

export function normalizeFlooringCalculatorSettings(
  input: FlooringCalculatorSettingsDocument | null | undefined,
): FlooringCalculatorSettings {
  const document = isRecord(input) ? input : {};
  const tmtDocument = getNestedRecord(document, "tmt");
  const gfrpDocument = getNestedRecord(document, "gfrp");
  const co2Document = getNestedRecord(document, "co2");

  const overrides: Record<FlooringDiameter, number | null> = {
    ...DEFAULT_FLOORING_CALCULATOR_SETTINGS.tmt.weightOverridesKgPerMetre,
  };
  const overrideRows = Array.isArray(tmtDocument.weightOverrides)
    ? tmtDocument.weightOverrides
    : [];
  for (const item of overrideRows) {
    if (!isRecord(item) || !isFlooringDiameter(item.diameterMm)) continue;
    overrides[item.diameterMm] = positiveOrNull(item.weightKgPerMetre);
  }

  const gfrpByDiameter = createDefaultGfrpSettings();
  const gfrpRows = Array.isArray(gfrpDocument.byDiameter)
    ? gfrpDocument.byDiameter
    : [];
  for (const item of gfrpRows) {
    if (!isRecord(item) || !isFlooringDiameter(item.diameterMm)) continue;
    gfrpByDiameter[item.diameterMm] = {
      weightKgPerMetre: positiveOrNull(item.weightKgPerMetre),
      pricePerMetre: positiveOrNull(item.pricePerMetre),
      tensileLoadKN: positiveOrNull(item.tensileLoadKN),
    };
  }

  const mapping: Record<FlooringDiameter, FlooringDiameter | null> = {
    ...DEFAULT_FLOORING_CALCULATOR_SETTINGS.lowerDiameterMapping,
  };
  const mappingRows = Array.isArray(gfrpDocument.lowerDiameterMapping)
    ? gfrpDocument.lowerDiameterMapping
    : [];
  for (const item of mappingRows) {
    if (!isRecord(item) || !isFlooringDiameter(item.selectedDiameterMm)) continue;
    const lowerDiameter = item.lowerDiameterMm;
    mapping[item.selectedDiameterMm] = lowerDiameter == null
      ? null
      : isFlooringDiameter(lowerDiameter) && lowerDiameter < item.selectedDiameterMm
      ? lowerDiameter
      : DEFAULT_FLOORING_CALCULATOR_SETTINGS.lowerDiameterMapping[item.selectedDiameterMm];
  }

  const gridRows = Array.isArray(document.gridSpacingOptions)
    ? document.gridSpacingOptions
    : [];
  const gridSpacingOptions = gridRows.flatMap((item) => {
    if (!isRecord(item) || typeof item.label !== "string" || !item.label.trim()) return [];
    if (!isFiniteNumber(item.spacingMm) || item.spacingMm < 25 || item.spacingMm > 2000) return [];
    return [{ label: item.label.trim().slice(0, 80), spacingMm: item.spacingMm }];
  });

  const gstPercentage = tmtDocument.gstPercentage;
  const tmtPricePerKg = nonNegativeOrNull(tmtDocument.pricePerKg);

  return {
    tmt: {
      pricePerKg: tmtPricePerKg ?? DEFAULT_FLOORING_CALCULATOR_SETTINGS.tmt.pricePerKg,
      gstPercentage: isFiniteNumber(gstPercentage) && gstPercentage >= 0 && gstPercentage <= 100
        ? gstPercentage
        : DEFAULT_FLOORING_CALCULATOR_SETTINGS.tmt.gstPercentage,
      priceIncludesGst: typeof tmtDocument.priceIncludesGst === "boolean"
        ? tmtDocument.priceIncludesGst
        : DEFAULT_FLOORING_CALCULATOR_SETTINGS.tmt.priceIncludesGst,
      weightOverridesKgPerMetre: overrides,
    },
    gfrp: {
      priceIncludesGst: typeof gfrpDocument.priceIncludesGst === "boolean"
        ? gfrpDocument.priceIncludesGst
        : DEFAULT_FLOORING_CALCULATOR_SETTINGS.gfrp.priceIncludesGst,
      byDiameter: gfrpByDiameter,
    },
    lowerDiameterMapping: mapping,
    gridSpacingOptions: gridSpacingOptions.length
      ? gridSpacingOptions
      : DEFAULT_FLOORING_CALCULATOR_SETTINGS.gridSpacingOptions,
    co2: {
      enabled: co2Document.enabled === true,
      tmtEmissionFactor: nonNegativeOrNull(co2Document.tmtEmissionFactor),
      gfrpEmissionFactor: nonNegativeOrNull(co2Document.gfrpEmissionFactor),
      unit: isEmissionFactorUnit(co2Document.unit)
        ? co2Document.unit
        : DEFAULT_FLOORING_CALCULATOR_SETTINGS.co2.unit,
    },
  };
}

function getTmtWeightPerMetre(
  diameterMm: FlooringDiameter,
  settings: FlooringCalculatorSettings,
) {
  return settings.tmt.weightOverridesKgPerMetre[diameterMm] ?? diameterMm ** 2 / 162;
}

function applyGst(price: number, includesGst: boolean, gstPercentage: number) {
  return includesGst ? price : price * (1 + gstPercentage / 100);
}

function roundCurrency(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function createMaterialResult(
  material: "TMT" | "GFRP",
  diameterMm: FlooringDiameter,
  weightKgPerMetre: number | null,
  tensileLoadKN: number | null,
  costPerMetre: number | null,
  runningMetres: number,
  areaSqFt: number,
  tmtTotalCost: number,
  tmtEmissionsKg: number | null,
  emissionFactor: number | null,
): FlooringMaterialResult {
  const totalMaterialCost = costPerMetre === null
    ? null
    : roundCurrency(costPerMetre * runningMetres);
  const savings = totalMaterialCost === null ? null : roundCurrency(tmtTotalCost - totalMaterialCost);
  const savingsPercentage = savings === null || tmtTotalCost <= 0
    ? null
    : roundCurrency(savings / tmtTotalCost * 100);
  const costPerSqFt = totalMaterialCost === null
    ? null
    : roundCurrency(totalMaterialCost / areaSqFt);
  const savingsPerSqFt = savings === null ? null : roundCurrency(savings / areaSqFt);
  const materialEmissionsKg = weightKgPerMetre !== null && emissionFactor !== null
    ? weightKgPerMetre * runningMetres * emissionFactor
    : null;

  return {
    material,
    diameterMm,
    weightKgPerMetre,
    tensileLoadKN,
    lengthRequiredMetres: runningMetres,
    costPerMetre,
    totalMaterialCost,
    costPerSqFt,
    savings,
    savingsPercentage,
    savingsPerSqFt,
    co2SavingsKg: tmtEmissionsKg === null || materialEmissionsKg === null
      ? null
      : roundCurrency(tmtEmissionsKg - materialEmissionsKg),
  };
}

export function calculateFlooringCosts(
  input: FlooringCalculatorInput,
  settings: FlooringCalculatorSettings,
): FlooringCalculationOutcome {
  if (!FLOORING_DIAMETERS.includes(input.diameterMm)) {
    return { success: false, error: "Select one of the supported rebar diameters." };
  }
  if (!Number.isFinite(input.spacingMm) || input.spacingMm < 25 || input.spacingMm > 2000) {
    return { success: false, error: "Enter a grid spacing from 25 to 2,000 mm." };
  }
  if (!Number.isFinite(input.tmtPricePerKg) || input.tmtPricePerKg < 0) {
    return { success: false, error: "Enter a valid non-negative TMT price per kg." };
  }

  let areaSqFt: number;
  let runningMetres: number;
  if (input.method === "area") {
    if (!Number.isFinite(input.area) || input.area <= 0) {
      return { success: false, error: "Enter a floor area greater than zero." };
    }
    areaSqFt = input.areaUnit === "sqft" ? input.area : input.area / 0.09290304;
    const spacingFeet = input.spacingMm / 304.8;
    runningMetres = (2 * areaSqFt / spacingFeet) * 0.3048;
  } else {
    if (!Number.isFinite(input.length) || input.length <= 0
      || !Number.isFinite(input.breadth) || input.breadth <= 0) {
      return { success: false, error: "Enter floor length and breadth greater than zero." };
    }
    const lengthMetres = input.dimensionUnit === "ft" ? input.length * 0.3048 : input.length;
    const breadthMetres = input.dimensionUnit === "ft" ? input.breadth * 0.3048 : input.breadth;
    const spacingMetres = input.spacingMm / 1000;
    const rodsAlongLength = Math.ceil(breadthMetres / spacingMetres) + 1;
    const rodsAlongBreadth = Math.ceil(lengthMetres / spacingMetres) + 1;
    runningMetres = rodsAlongLength * lengthMetres + rodsAlongBreadth * breadthMetres;
    areaSqFt = lengthMetres * breadthMetres / 0.09290304;
  }

  if (!Number.isFinite(areaSqFt) || areaSqFt <= 0
    || !Number.isFinite(runningMetres) || runningMetres <= 0) {
    return { success: false, error: "The entered values produce an invalid or out-of-range estimate." };
  }

  const { gstPercentage } = settings.tmt;
  const tmtWeightKgPerMetre = getTmtWeightPerMetre(input.diameterMm, settings);
  const tmtCostPerMetre = applyGst(
    tmtWeightKgPerMetre * input.tmtPricePerKg,
    input.tmtPriceIncludesGst,
    gstPercentage,
  );
  const tmtTotalCost = roundCurrency(tmtCostPerMetre * runningMetres);
  const configuredTmtEmissionFactor = settings.co2.tmtEmissionFactor;
  const configuredGfrpEmissionFactor = settings.co2.gfrpEmissionFactor;
  const co2Available = settings.co2.enabled
    && configuredTmtEmissionFactor !== null
    && configuredGfrpEmissionFactor !== null;
  const emissionFactorMultiplier = settings.co2.unit === "kgCO2ePerTonne" ? 0.001 : 1;
  const tmtEmissionFactor = co2Available && configuredTmtEmissionFactor !== null
    ? configuredTmtEmissionFactor * emissionFactorMultiplier
    : null;
  const gfrpEmissionFactor = co2Available && configuredGfrpEmissionFactor !== null
    ? configuredGfrpEmissionFactor * emissionFactorMultiplier
    : null;
  const tmtEmissionsKg = tmtEmissionFactor === null
    ? null
    : tmtWeightKgPerMetre * runningMetres * tmtEmissionFactor;
  const tmt = createMaterialResult(
    "TMT",
    input.diameterMm,
    tmtWeightKgPerMetre,
    null,
    tmtCostPerMetre,
    runningMetres,
    areaSqFt,
    tmtTotalCost,
    tmtEmissionsKg,
    tmtEmissionFactor,
  );

  const createGfrpResult = (diameterMm: FlooringDiameter): FlooringMaterialResult => {
    const settingsForDiameter = settings.gfrp.byDiameter[diameterMm];
    const costPerMetre = settingsForDiameter.pricePerMetre === null
      ? null
      : applyGst(settingsForDiameter.pricePerMetre, settings.gfrp.priceIncludesGst, gstPercentage);
    return createMaterialResult(
      "GFRP",
      diameterMm,
      settingsForDiameter.weightKgPerMetre,
      settingsForDiameter.tensileLoadKN,
      costPerMetre,
      runningMetres,
      areaSqFt,
      tmtTotalCost,
      tmtEmissionsKg,
      gfrpEmissionFactor,
    );
  };

  const sameDiameterGfrp = createGfrpResult(input.diameterMm);
  const lowerDiameterMm = settings.lowerDiameterMapping[input.diameterMm];
  const lowerDiameterGfrp = lowerDiameterMm === null ? null : createGfrpResult(lowerDiameterMm);
  const areaDisplay = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(areaSqFt);
  const inputSummary = input.method === "area"
    ? `${areaDisplay} sq.ft, ${input.spacingMm} mm spacing, ${input.diameterMm} mm selected rebar diameter`
    : `${input.length} × ${input.breadth} ${input.dimensionUnit}, ${areaDisplay} sq.ft, ${input.spacingMm} mm spacing, ${input.diameterMm} mm selected rebar diameter, boundary rods included`;

  return {
    success: true,
    result: {
      method: input.method,
      areaSqFt,
      runningMetres,
      spacingMm: input.spacingMm,
      selectedDiameterMm: input.diameterMm,
      lowerDiameterMm,
      tmtPriceIncludesGst: input.tmtPriceIncludesGst,
      gfrpPriceIncludesGst: settings.gfrp.priceIncludesGst,
      gstPercentage,
      tmt,
      sameDiameterGfrp,
      lowerDiameterGfrp,
      co2Available,
      inputSummary,
    },
  };
}
