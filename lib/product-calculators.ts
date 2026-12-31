import type { RebarCalculatorSettings } from "@/lib/sanity/types";

export type ProductId = "rebar" | "fiber";

export type CalculatorProduct = {
  id: ProductId;
  name: string;
  description: string;
};

type AreaUnit = "sqft" | "sqm";

type RebarFlooringInputBase = {
  areaUnit: AreaUnit;
  gridSpacingMm: number;
  diameterMm: number;
  tmtRatePerKg: number;
  tmtRateIncludesGst: boolean;
};

export type RebarFlooringInput =
  | (RebarFlooringInputBase & {
    calculationMethod: "areaOnly";
    floorArea: number;
  })
  | (RebarFlooringInputBase & {
    calculationMethod: "lengthBreadth";
    length: number;
    breadth: number;
  });

export type FlooringMaterialEstimate = {
  diameterMm: number;
  weightPerMetreKg: number;
  tensileLoadKN?: number;
  tensileLoadIsIllustrative?: boolean;
  costPerMetre: number;
  totalCost: number;
  costPerSquareFoot: number;
  savingsAmount?: number;
  savingsPercentage?: number;
  savingsPerSquareFoot?: number;
  co2EmissionsKg?: number;
  co2SavingsKg?: number;
  co2SavingsPercentage?: number;
};

export type RebarFlooringResult = {
  calculationMethod: RebarFlooringInput["calculationMethod"];
  floorAreaSqFt: number;
  floorAreaSqM: number;
  runningMetres: number;
  gridSpacingMm: number;
  selectedDiameterMm: number;
  tmtRatePerKg: number;
  gstPercentage: number;
  tmtRateIncludesGst: boolean;
  gfrpPriceIncludesGst: boolean;
  tmt: FlooringMaterialEstimate;
  gfrp: FlooringMaterialEstimate;
  gfrpLowerDiameter?: FlooringMaterialEstimate;
};

export type RebarCalculationOutcome =
  | { success: true; result: RebarFlooringResult }
  | { success: false; error: string };

export type CalculatorResult = {
  amount: number;
  unit: string;
  inputSummary: string;
  fiberLengthMm: number;
};

export type CalculationOutcome =
  | { success: true; result: CalculatorResult }
  | { success: false; error: string };

export type FiberCalculatorInput =
  | { application: "plastering"; cementBags: number }
  | { application: "concrete"; basis: "cementBags"; cementBags: number }
  | { application: "concrete"; basis: "concreteVolume"; concreteVolume: number };

const isPositiveFinite = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value) && value > 0;

const ILLUSTRATIVE_TENSILE_STRESS_MPA = 500;

function getTensileLoad(diameterMm: number, configuredLoad?: number | null) {
  if (configuredLoad !== undefined && configuredLoad !== null) {
    return {
      tensileLoadKN: isPositiveFinite(configuredLoad) ? configuredLoad : undefined,
      isIllustrative: false,
    };
  }
  if (!isPositiveFinite(diameterMm)) {
    return { tensileLoadKN: undefined, isIllustrative: false };
  }
  const crossSectionAreaMm2 = Math.PI * diameterMm ** 2 / 4;
  return {
    tensileLoadKN: crossSectionAreaMm2 * ILLUSTRATIVE_TENSILE_STRESS_MPA / 1000,
    isIllustrative: true,
  };
}

function getCostIncludingGst(cost: number, includesGst: boolean, gstPercentage: number) {
  return includesGst ? cost : cost * (1 + gstPercentage / 100);
}

function calculateCo2(weightKg: number, factor: number, unit: RebarCalculatorSettings["co2"]["unit"]) {
  return weightKg * factor / (unit === "kgCO2ePerTonne" ? 1000 : 1);
}

function getFlooringAreaAndLength(input: RebarFlooringInput, gridSpacingMm: number) {
  if (input.calculationMethod === "areaOnly") {
    if (!isPositiveFinite(input.floorArea)) {
      return { success: false as const, error: "Enter a floor area greater than zero." };
    }

    const floorAreaSqM = input.areaUnit === "sqft"
      ? input.floorArea * 0.09290304
      : input.floorArea;
    const runningMetres = 2 * floorAreaSqM / (gridSpacingMm / 1000);
    return { success: true as const, floorAreaSqM, runningMetres };
  }

  if (
    !isPositiveFinite(input.length)
    || !isPositiveFinite(input.breadth)
    || input.length > 100_000
    || input.breadth > 100_000
  ) {
    return { success: false as const, error: "Enter positive length and breadth values up to 100,000 in the selected unit." };
  }

  const metresPerUnit = input.areaUnit === "sqft" ? 0.3048 : 1;
  const lengthMetres = input.length * metresPerUnit;
  const breadthMetres = input.breadth * metresPerUnit;
  const spacingMetres = gridSpacingMm / 1000;
  const rodsAlongLength = Math.ceil(breadthMetres / spacingMetres) + 1;
  const rodsAlongBreadth = Math.ceil(lengthMetres / spacingMetres) + 1;
  return {
    success: true as const,
    floorAreaSqM: lengthMetres * breadthMetres,
    runningMetres: rodsAlongLength * lengthMetres + rodsAlongBreadth * breadthMetres,
  };
}

function makeMaterialEstimate(
  runningMetres: number,
  floorAreaSqFt: number,
  diameterMm: number,
  weightPerMetreKg: number,
  costPerMetre: number,
  tensileLoadKN?: number | null,
  tensileLoadIsIllustrative = false,
): FlooringMaterialEstimate {
  return {
    diameterMm,
    weightPerMetreKg,
    tensileLoadKN: isPositiveFinite(tensileLoadKN) ? tensileLoadKN : undefined,
    ...(tensileLoadIsIllustrative ? { tensileLoadIsIllustrative: true } : {}),
    costPerMetre,
    totalCost: runningMetres * costPerMetre,
    costPerSquareFoot: runningMetres * costPerMetre / floorAreaSqFt,
  };
}

function addSavingsAndCo2(
  material: FlooringMaterialEstimate,
  tmt: FlooringMaterialEstimate,
  floorAreaSqFt: number,
  runningMetres: number,
  settings: RebarCalculatorSettings,
): FlooringMaterialEstimate {
  const savingsAmount = tmt.totalCost - material.totalCost;
  const estimate: FlooringMaterialEstimate = {
    ...material,
    savingsAmount,
    savingsPercentage: tmt.totalCost > 0 ? savingsAmount / tmt.totalCost * 100 : 0,
    savingsPerSquareFoot: savingsAmount / floorAreaSqFt,
  };

  if (!settings.co2.verified) return estimate;
  const tmtFactor = settings.co2.tmtEmissionFactor;
  const gfrpFactor = settings.co2.gfrpEmissionFactor;
  if (!isPositiveFinite(tmtFactor) || !isPositiveFinite(gfrpFactor)) return estimate;

  const tmtEmissions = calculateCo2(
    runningMetres * tmt.weightPerMetreKg,
    tmtFactor,
    settings.co2.unit,
  );
  const gfrpEmissions = calculateCo2(
    runningMetres * material.weightPerMetreKg,
    gfrpFactor,
    settings.co2.unit,
  );
  const co2SavingsKg = tmtEmissions - gfrpEmissions;
  return {
    ...estimate,
    co2EmissionsKg: gfrpEmissions,
    co2SavingsKg,
    co2SavingsPercentage: tmtEmissions > 0 ? co2SavingsKg / tmtEmissions * 100 : 0,
  };
}

export function calculateRebarFlooringEstimate(
  input: RebarFlooringInput,
  settings?: RebarCalculatorSettings | null,
): RebarCalculationOutcome {
  if (!settings) {
    return { success: false, error: "Rebar calculator settings have not been published in Sanity yet." };
  }
  if (!Array.isArray(settings.diameters) || settings.diameters.length === 0) {
    return { success: false, error: "Calculator settings need at least one configured diameter." };
  }
  if (!Array.isArray(settings.gridSpacingOptions) || settings.gridSpacingOptions.length === 0) {
    return { success: false, error: "Calculator settings need at least one configured grid spacing." };
  }
  if (!Number.isFinite(input.tmtRatePerKg) || input.tmtRatePerKg <= 0) {
    return { success: false, error: "Enter a TMT rate per kg greater than zero." };
  }
  if (!settings.gridSpacingOptions.some((option) => option.spacingMm === input.gridSpacingMm)) {
    return { success: false, error: "Select a grid spacing from the published calculator settings." };
  }
  if (!Number.isFinite(settings.gstPercentage) || settings.gstPercentage < 0 || settings.gstPercentage > 100) {
    return { success: false, error: "GST settings are incomplete. Update them in Sanity." };
  }

  const diameters = [...settings.diameters].sort((a, b) => a.diameterMm - b.diameterMm);
  const diameterIndex = diameters.findIndex((item) => item.diameterMm === input.diameterMm);
  if (diameterIndex < 0) {
    return { success: false, error: "Select a diameter from the published calculator settings." };
  }
  const selectedDiameter = diameters[diameterIndex];
  if (
    !isPositiveFinite(selectedDiameter.tmtWeightKgPerMetre)
    || !isPositiveFinite(selectedDiameter.gfrpWeightKgPerMetre)
    || !Number.isFinite(selectedDiameter.gfrpPricePerMetre)
    || selectedDiameter.gfrpPricePerMetre < 0
  ) {
    return { success: false, error: "Weights and prices are incomplete for the selected diameter. Update them in Sanity." };
  }

  if (
    settings.co2.verified
    && (!isPositiveFinite(settings.co2.tmtEmissionFactor)
      || !isPositiveFinite(settings.co2.gfrpEmissionFactor))
  ) {
    return { success: false, error: "Verified CO₂ factors are incomplete. Update them in Sanity." };
  }

  const quantity = getFlooringAreaAndLength(input, input.gridSpacingMm);
  if (!quantity.success) return quantity;
  const floorAreaSqFt = quantity.floorAreaSqM / 0.09290304;
  if (!isPositiveFinite(floorAreaSqFt) || floorAreaSqFt > 100_000_000) {
    return { success: false, error: "The floor area is outside the supported calculation range." };
  }
  if (!isPositiveFinite(quantity.runningMetres) || quantity.runningMetres > 100_000_000) {
    return { success: false, error: "The running length is outside the supported calculation range." };
  }

  const tmtCostPerMetre = getCostIncludingGst(
    selectedDiameter.tmtWeightKgPerMetre * input.tmtRatePerKg,
    input.tmtRateIncludesGst,
    settings.gstPercentage,
  );
  const gfrpCostPerMetre = getCostIncludingGst(
    selectedDiameter.gfrpPricePerMetre,
    settings.gfrpPriceIncludesGst,
    settings.gstPercentage,
  );
  const tmtTensileLoad = getTensileLoad(
    selectedDiameter.diameterMm,
    selectedDiameter.tmtTensileLoadKN,
  );
  const tmt = makeMaterialEstimate(
    quantity.runningMetres,
    floorAreaSqFt,
    selectedDiameter.diameterMm,
    selectedDiameter.tmtWeightKgPerMetre,
    tmtCostPerMetre,
    tmtTensileLoad.tensileLoadKN,
    tmtTensileLoad.isIllustrative,
  );
  const gfrpTensileLoad = getTensileLoad(
    selectedDiameter.diameterMm,
    selectedDiameter.tensileLoadKN,
  );
  const gfrp = makeMaterialEstimate(
    quantity.runningMetres,
    floorAreaSqFt,
    selectedDiameter.diameterMm,
    selectedDiameter.gfrpWeightKgPerMetre,
    gfrpCostPerMetre,
    gfrpTensileLoad.tensileLoadKN,
    gfrpTensileLoad.isIllustrative,
  );
  const lowerDiameter = diameterIndex > 0 ? diameters[diameterIndex - 1] : undefined;
  if (
    lowerDiameter
    && (!isPositiveFinite(lowerDiameter.gfrpWeightKgPerMetre)
      || !Number.isFinite(lowerDiameter.gfrpPricePerMetre)
      || lowerDiameter.gfrpPricePerMetre < 0)
  ) {
    return { success: false, error: "Weights and prices are incomplete for the lower-diameter GFRP option. Update them in Sanity." };
  }
  const lowerGfrpTensileLoad = lowerDiameter
    ? getTensileLoad(lowerDiameter.diameterMm, lowerDiameter.tensileLoadKN)
    : undefined;
  const gfrpLowerDiameter = lowerDiameter
    ? makeMaterialEstimate(
      quantity.runningMetres,
      floorAreaSqFt,
      lowerDiameter.diameterMm,
      lowerDiameter.gfrpWeightKgPerMetre,
      getCostIncludingGst(
        lowerDiameter.gfrpPricePerMetre,
        settings.gfrpPriceIncludesGst,
        settings.gstPercentage,
      ),
      lowerGfrpTensileLoad?.tensileLoadKN,
      lowerGfrpTensileLoad?.isIllustrative,
    )
    : undefined;
  const gfrpWithSavings = addSavingsAndCo2(gfrp, tmt, floorAreaSqFt, quantity.runningMetres, settings);
  const lowerDiameterWithSavings = gfrpLowerDiameter
    ? addSavingsAndCo2(gfrpLowerDiameter, tmt, floorAreaSqFt, quantity.runningMetres, settings)
    : undefined;
  const materialEstimates = [tmt, gfrpWithSavings, lowerDiameterWithSavings].filter(
    (material): material is FlooringMaterialEstimate => material !== undefined,
  );
  if (materialEstimates.some((material) =>
    Object.values(material).some((value) => typeof value === "number" && !Number.isFinite(value)))) {
    return { success: false, error: "The rates, quantities or configured factors produce an out-of-range estimate." };
  }

  return {
    success: true,
    result: {
      calculationMethod: input.calculationMethod,
      floorAreaSqFt,
      floorAreaSqM: quantity.floorAreaSqM,
      runningMetres: quantity.runningMetres,
      gridSpacingMm: input.gridSpacingMm,
      selectedDiameterMm: input.diameterMm,
      tmtRatePerKg: input.tmtRatePerKg,
      gstPercentage: settings.gstPercentage,
      tmtRateIncludesGst: input.tmtRateIncludesGst,
      gfrpPriceIncludesGst: settings.gfrpPriceIncludesGst,
      tmt,
      gfrp: gfrpWithSavings,
      gfrpLowerDiameter: lowerDiameterWithSavings,
    },
  };
}

export function calculateProductQuantity(input: FiberCalculatorInput): CalculationOutcome {
  const quantity = input.application === "concrete" && input.basis === "concreteVolume"
    ? input.concreteVolume
    : input.cementBags;
  if (!isPositiveFinite(quantity) || quantity > 100_000) {
    return { success: false, error: "Enter a quantity greater than 0 and no more than 100,000." };
  }

  const isConcreteVolume = input.application === "concrete" && input.basis === "concreteVolume";
  const fiberLengthMm = input.application === "plastering" ? 6 : 12;
  const amount = isConcreteVolume ? quantity : quantity * 100 / 1000;
  const inputSummary = isConcreteVolume
    ? `${quantity} m³ concrete`
    : `${quantity} cement bags`;
  if (!isPositiveFinite(amount)) {
    return { success: false, error: "The entered values produce an invalid or out-of-range quantity." };
  }

  return {
    success: true,
    result: {
      amount,
      unit: "kg",
      inputSummary,
      fiberLengthMm,
    },
  };
}

export const REBAR_CALCULATOR: CalculatorProduct = {
  id: "rebar",
  name: "GFRP Rebar",
  description: "Compare TMT steel, same-diameter GFRP and lower-diameter GFRP flooring reinforcement estimates using administrator-configured settings.",
};

export const CALCULATOR_PRODUCTS: CalculatorProduct[] = [
  REBAR_CALCULATOR,
  {
    id: "fiber",
    name: "Concrete Fiber",
    description: "Choose plastering or concrete application and enter cement bags or concrete volume to preview an illustrative fibre requirement.",
  },
];
