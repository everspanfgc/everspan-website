export type ProductId = "rebar" | "fiber";

export type CalculatorProduct = {
  id: ProductId;
  name: string;
  description: string;
};

export type CalculatorInput =
  | { productId: "rebar"; plotArea: number; plotAreaUnit: "sqft" | "sqm"; gridSpacingMm: number; diameterMm: 6 | 8 }
  | { productId: "fiber"; fiberType: "glass" | "pp"; dosage: number; volume: number };

export type RebarCostEstimate = {
  weightPerMetreGrams: number;
  totalWeightKg: number;
  ratePerKg: number;
  materialCost: number;
  gstAmount: number;
  totalIncludingGst: number;
};

export type RebarComparisonDelta = {
  amount: number;
  percentage: number;
};

export type RebarComparison = {
  diameterMm: 6 | 8;
  gfrp: RebarCostEstimate;
  steel: RebarCostEstimate;
  costSavings: RebarComparisonDelta;
  weightReduction: RebarComparisonDelta;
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

const gfrpReferenceRates = {
  6: { weightPerMetreGrams: 65, ratesPerKg: [200, 170] },
  8: { weightPerMetreGrams: 114, ratesPerKg: [195, 170] },
} as const;
const steelReferenceRatesPerKg = [73, 55.5];
const steelReferenceWeightAt8MmGrams = 395;
const gstRate = 0.18;
const fiberDemoRates = {
  glass: { everspan: 235, reference: 285, label: "AR glass fibre" },
  pp: { everspan: 110, reference: 140, label: "polypropylene fibre" },
};

const isPositiveFinite = (value: number) => Number.isFinite(value) && value > 0;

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

function average(values: readonly number[]) {
  return values.reduce((total, value) => total + value, 0) / values.length;
}

function calculateRebarEstimate(
  runningMetres: number,
  weightPerMetreGrams: number,
  ratePerKg: number,
): RebarCostEstimate {
  const totalWeightKg = runningMetres * weightPerMetreGrams / 1000;
  const materialCost = Math.round(totalWeightKg * ratePerKg);
  const gstAmount = Math.round(materialCost * gstRate);
  return {
    weightPerMetreGrams,
    totalWeightKg,
    ratePerKg,
    materialCost,
    gstAmount,
    totalIncludingGst: materialCost + gstAmount,
  };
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

export function calculateProductQuantity(input: CalculatorInput): CalculationOutcome {
  switch (input.productId) {
    case "rebar": {
      if (input.diameterMm !== 6 && input.diameterMm !== 8) {
        return { success: false, error: "Select a supported reference diameter of 6 or 8 mm." };
      }
      if (!isPositiveFinite(input.plotArea) || input.plotArea < 1 || input.plotArea > 100_000_000) {
        return { success: false, error: "Enter a plot area from 1 to 100,000,000 in the selected area unit." };
      }
      if (!isPositiveFinite(input.gridSpacingMm) || input.gridSpacingMm < 25 || input.gridSpacingMm > 2000) {
        return { success: false, error: "Enter a grid spacing from 25 to 2,000 mm." };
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

      const gfrpReference = gfrpReferenceRates[input.diameterMm];
      const gfrp = calculateRebarEstimate(
        runningMetres,
        gfrpReference.weightPerMetreGrams,
        average(gfrpReference.ratesPerKg),
      );
      const steelWeightPerMetreGrams = steelReferenceWeightAt8MmGrams * (input.diameterMm / 8) ** 2;
      const steel = calculateRebarEstimate(
        runningMetres,
        steelWeightPerMetreGrams,
        average(steelReferenceRatesPerKg),
      );
      const rebarComparison: RebarComparison = {
        diameterMm: input.diameterMm,
        gfrp,
        steel,
        costSavings: comparisonDelta(steel.totalIncludingGst, gfrp.totalIncludingGst),
        weightReduction: comparisonDelta(steel.totalWeightKg, gfrp.totalWeightKg),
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
  description: "Enter a plot area, grid spacing and diameter to compare estimated GFRP rebar with conventional steel using averaged reference rates and weights. This planning aid is not a quotation or engineering recommendation.",
};

export const CALCULATOR_PRODUCTS: CalculatorProduct[] = [
  REBAR_CALCULATOR,
  {
    id: "fiber",
    name: "Concrete Fiber",
    description: "Enter the project dosage and concrete volume to estimate the required concrete fiber quantity. Confirm the fiber type and dosage with the mix design and supplier before use.",
  },
];
