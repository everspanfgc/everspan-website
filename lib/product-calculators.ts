import type { RebarCalculatorSettings } from "@/lib/sanity/types";

export type ProductId = "rebar" | "fiber";

export type CalculatorProduct = {
  id: ProductId;
  name: string;
  description: string;
};

export type CalculatorInput =
  | { productId: "rebar"; plotArea: number; plotAreaUnit: "sqft" | "sqm"; gridSpacingMm: number; diameterMm: number }
  | { productId: "fiber"; fiberType: "glass" | "pp"; dosage: number; volume: number };

export type RebarCostEstimate = {
  weightPerMetreKg: number;
  totalWeightKg: number;
  materialCost: number;
  gstAmount: number;
  totalIncludingGst: number;
};

export type RebarComparisonDelta = {
  amount: number;
  percentage: number;
};

export type RebarComparison = {
  diameterMm: number;
  gfrp: RebarCostEstimate;
  steel: RebarCostEstimate;
  costSavings: RebarComparisonDelta;
  weightReduction: RebarComparisonDelta;
  tensileLoadKN?: number;
  co2?: {
    gfrpKg: number;
    steelKg: number;
    differenceKg: number;
  };
};

export type CalculatorResult = {
  amount: number;
  unit: string;
  inputSummary: string;
  rebarComparison?: RebarComparison;
  cost?: number;
  referenceCost?: number;
  savings?: number;
  savingsAmount?: number;
  referenceName?: string;
};

export type CalculationOutcome =
  | { success: true; result: CalculatorResult }
  | { success: false; error: string };

const fiberDemoRates = {
  glass: { everspan: 235, reference: 285, label: "AR glass fibre" },
  pp: { everspan: 110, reference: 140, label: "polypropylene fibre" },
};

const isPositiveFinite = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value) && value > 0;

function quantityResult(amount: number, unit: string, inputSummary: string): CalculationOutcome {
  if (!isPositiveFinite(amount)) {
    return { success: false, error: "The entered values produce an invalid or out-of-range quantity." };
  }
  return { success: true, result: { amount, unit, inputSummary } };
}

function comparisonDelta(reference: number, candidate: number): RebarComparisonDelta {
  const amount = reference - candidate;
  return { amount, percentage: reference > 0 ? amount / reference * 100 : 0 };
}

function calculateRebarEstimate(
  runningMetres: number,
  weightPerMetreKg: number,
  materialCostBeforeGst: number,
  priceIncludesGst: boolean,
  gstPercentage: number,
): RebarCostEstimate {
  const totalWeightKg = runningMetres * weightPerMetreKg;
  const materialCost = Math.round(materialCostBeforeGst);
  const gstAmount = priceIncludesGst ? 0 : Math.round(materialCost * gstPercentage / 100);
  return {
    weightPerMetreKg,
    totalWeightKg,
    materialCost,
    gstAmount,
    totalIncludingGst: materialCost + gstAmount,
  };
}

function getCo2Estimate(
  totalWeightKg: number,
  emissionFactor: number,
  unit: RebarCalculatorSettings["co2"]["unit"],
) {
  return totalWeightKg * emissionFactor / (unit === "kgCO2ePerTonne" ? 1000 : 1);
}

function addDemoComparison(
  result: CalculatorResult,
  everspanRate: number,
  referenceRate: number,
  referenceName: string,
): CalculatorResult {
  const cost = Math.round(everspanRate * result.amount);
  const referenceCost = Math.round(referenceRate * result.amount);
  if (!Number.isFinite(cost) || !Number.isFinite(referenceCost) || referenceCost <= 0) return result;

  const savingsAmount = referenceCost - cost;
  return {
    ...result,
    cost,
    referenceCost,
    savingsAmount,
    savings: Math.round((savingsAmount / referenceCost) * 100),
    referenceName,
  };
}

export function calculateProductQuantity(
  input: CalculatorInput,
  rebarSettings?: RebarCalculatorSettings | null,
): CalculationOutcome {
  switch (input.productId) {
    case "rebar": {
      if (!rebarSettings) {
        return { success: false, error: "Rebar calculator settings have not been published in Sanity yet." };
      }
      if (!isPositiveFinite(input.plotArea) || input.plotArea < 1 || input.plotArea > 100_000_000) {
        return { success: false, error: "Enter a plot area from 1 to 100,000,000 in the selected area unit." };
      }
      if (!Number.isInteger(input.diameterMm)) {
        return { success: false, error: "Select a diameter from the published calculator settings." };
      }
      if (!rebarSettings.gridSpacingOptions.some((option) => option.spacingMm === input.gridSpacingMm)) {
        return { success: false, error: "Select a grid spacing from the published calculator settings." };
      }
      const diameterSettings = rebarSettings.diameters.find((item) => item.diameterMm === input.diameterMm);
      if (!diameterSettings) {
        return { success: false, error: "Select a diameter from the published calculator settings." };
      }
      const co2Settings = rebarSettings.co2;
      if (
        !isPositiveFinite(diameterSettings.tmtWeightKgPerMetre)
        || !isPositiveFinite(diameterSettings.gfrpWeightKgPerMetre)
        || !Number.isFinite(diameterSettings.gfrpPricePerMetre)
        || diameterSettings.gfrpPricePerMetre < 0
        || !Number.isFinite(rebarSettings.tmtRatePerKg)
        || rebarSettings.tmtRatePerKg < 0
        || !Number.isFinite(rebarSettings.gstPercentage)
        || rebarSettings.gstPercentage < 0
        || rebarSettings.gstPercentage > 100
      ) {
        return { success: false, error: "Calculator rate and weight settings are incomplete. Update them in Sanity." };
      }
      if (
        co2Settings.verified
        && (!isPositiveFinite(co2Settings.tmtEmissionFactor)
          || !isPositiveFinite(co2Settings.gfrpEmissionFactor))
      ) {
        return { success: false, error: "Verified CO₂ factors are incomplete. Update them in Sanity." };
      }

      const plotAreaSquareMetres = input.plotAreaUnit === "sqft" ? input.plotArea * 0.09290304 : input.plotArea;
      const plotAreaSquareFeet = input.plotAreaUnit === "sqft" ? input.plotArea : input.plotArea / 0.09290304;
      const runningMetres = Math.round((plotAreaSquareMetres / (input.gridSpacingMm / 1000)) * 2);
      const outcome = quantityResult(
        runningMetres,
        "running metres",
        `${plotAreaSquareFeet.toLocaleString("en-IN", { maximumFractionDigits: 2 })} sq ft (${plotAreaSquareMetres.toLocaleString("en-IN", { maximumFractionDigits: 2 })} m²), ${input.gridSpacingMm} × ${input.gridSpacingMm} mm spacing, ${input.diameterMm} mm bars`,
      );
      if (!outcome.success) return outcome;

      const gfrp = calculateRebarEstimate(
        runningMetres,
        diameterSettings.gfrpWeightKgPerMetre,
        runningMetres * diameterSettings.gfrpPricePerMetre,
        rebarSettings.gfrpPriceIncludesGst,
        rebarSettings.gstPercentage,
      );
      const steel = calculateRebarEstimate(
        runningMetres,
        diameterSettings.tmtWeightKgPerMetre,
        runningMetres * diameterSettings.tmtWeightKgPerMetre * rebarSettings.tmtRatePerKg,
        rebarSettings.tmtPriceIncludesGst,
        rebarSettings.gstPercentage,
      );
      let co2: RebarComparison["co2"];
      if (co2Settings.verified) {
        const tmtFactor = co2Settings.tmtEmissionFactor;
        const gfrpFactor = co2Settings.gfrpEmissionFactor;
        if (!isPositiveFinite(tmtFactor) || !isPositiveFinite(gfrpFactor)) {
          return { success: false, error: "Verified CO₂ factors are incomplete. Update them in Sanity." };
        }
        const gfrpKg = getCo2Estimate(gfrp.totalWeightKg, gfrpFactor, co2Settings.unit);
        const steelKg = getCo2Estimate(steel.totalWeightKg, tmtFactor, co2Settings.unit);
        co2 = { gfrpKg, steelKg, differenceKg: steelKg - gfrpKg };
      }
      const rebarComparison: RebarComparison = {
        diameterMm: input.diameterMm,
        gfrp,
        steel,
        costSavings: comparisonDelta(steel.totalIncludingGst, gfrp.totalIncludingGst),
        weightReduction: comparisonDelta(steel.totalWeightKg, gfrp.totalWeightKg),
        tensileLoadKN: isPositiveFinite(diameterSettings.tensileLoadKN) ? diameterSettings.tensileLoadKN : undefined,
        co2,
      };

      return { success: true, result: { ...outcome.result, rebarComparison } };
    }

    case "fiber": {
      if (!isPositiveFinite(input.dosage) || input.dosage < 0.01 || input.dosage > 100) {
        return { success: false, error: "Enter a dosage from 0.01 to 100 kg/m³." };
      }
      if (!isPositiveFinite(input.volume) || input.volume < 0.01 || input.volume > 100000) {
        return { success: false, error: "Enter a concrete volume from 0.01 to 100,000 m³." };
      }

      const fiberRates = fiberDemoRates[input.fiberType];
      const outcome = quantityResult(
        input.dosage * input.volume,
        "kg",
        `${fiberRates.label}, ${input.dosage} kg/m³ dosage, ${input.volume} m³ concrete`,
      );
      if (!outcome.success) return outcome;

      const referenceName = input.fiberType === "pp"
        ? "conventional polypropylene concrete fibre benchmark"
        : "conventional concrete reinforcement fibre";
      return {
        success: true,
        result: addDemoComparison(outcome.result, fiberRates.everspan, fiberRates.reference, referenceName),
      };
    }

  }
}

export const REBAR_CALCULATOR: CalculatorProduct = {
  id: "rebar",
  name: "GFRP Rebar",
  description: "Enter a plot area, grid spacing and diameter to compare estimated GFRP rebar with conventional steel using administrator-configured rates and weights. This planning aid is not a quotation or engineering recommendation.",
};

export const CALCULATOR_PRODUCTS: CalculatorProduct[] = [
  REBAR_CALCULATOR,
  {
    id: "fiber",
    name: "Concrete Fiber",
    description: "Enter the project dosage and concrete volume to estimate the required concrete fiber quantity. Confirm the fiber type and dosage with the mix design and supplier before use.",
  },
];
