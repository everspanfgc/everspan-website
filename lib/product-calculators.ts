export type ProductId = "rebar" | "fiber" | "admixture" | "profile" | "bent-elements";

export type CalculatorProduct = {
  id: ProductId;
  name: string;
  description: string;
};

export type CalculatorInput =
  | { productId: "rebar"; diameter: number; length: number; quantity: number }
  | { productId: "fiber"; fiberType: "glass" | "pp"; dosage: number; volume: number }
  | { productId: "admixture"; dosage: number; unit: string; volume: number }
  | { productId: "profile"; length: number; pieces: number }
  | { productId: "bent-elements"; assemblies: number; elementsPerAssembly: number };

export type CalculatorResult = {
  amount: number;
  unit: string;
  inputSummary: string;
  cost?: number;
  referenceCost?: number;
  savings?: number;
  savingsAmount?: number;
  referenceName?: string;
};

export type CalculationOutcome =
  | { success: true; result: CalculatorResult }
  | { success: false; error: string };

const rebarDiameters = [8, 10, 12, 16, 20];
const rebarDemoRates: Record<number, { everspan: number; reference: number }> = {
  8: { everspan: 12, reference: 16 },
  10: { everspan: 17, reference: 22 },
  12: { everspan: 23, reference: 30 },
  16: { everspan: 34, reference: 44 },
  20: { everspan: 45, reference: 58 },
};
const fiberDemoRates = {
  glass: { everspan: 235, reference: 285, label: "AR glass fibre" },
  pp: { everspan: 110, reference: 140, label: "polypropylene fibre" },
};

const isPositiveFinite = (value: number) => Number.isFinite(value) && value > 0;
const isPositiveWhole = (value: number) => Number.isSafeInteger(value) && value > 0;

function quantityResult(amount: number, unit: string, inputSummary: string): CalculationOutcome {
  if (!isPositiveFinite(amount)) {
    return { success: false, error: "The entered values produce an invalid or out-of-range quantity." };
  }
  return { success: true, result: { amount, unit, inputSummary } };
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
      if (!rebarDiameters.includes(input.diameter)) {
        return { success: false, error: "Select a listed bar diameter." };
      }
      if (!isPositiveFinite(input.length) || input.length < 0.5 || input.length > 100) {
        return { success: false, error: "Enter a bar length from 0.5 to 100 metres." };
      }
      if (!isPositiveWhole(input.quantity) || input.quantity > 100000) {
        return { success: false, error: "Enter a whole number of bars from 1 to 100,000." };
      }

      const outcome = quantityResult(
        input.length * input.quantity,
        "m total length",
        `${input.diameter} mm diameter, ${input.length} m per bar, ${input.quantity} bars`,
      );
      if (!outcome.success) return outcome;

      const rates = rebarDemoRates[input.diameter];
      return {
        success: true,
        result: addDemoComparison(outcome.result, rates.everspan, rates.reference, "standard steel reinforcement bars"),
      };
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

    case "admixture": {
      const unit = input.unit.trim();
      if (!isPositiveFinite(input.dosage) || input.dosage < 0.01 || input.dosage > 100000) {
        return { success: false, error: "Enter a dosage from 0.01 to 100,000 per m³." };
      }
      if (!unit || unit.length > 12) {
        return { success: false, error: "Enter the dosage unit specified by product guidance." };
      }
      if (!isPositiveFinite(input.volume) || input.volume < 0.01 || input.volume > 100000) {
        return { success: false, error: "Enter a concrete volume from 0.01 to 100,000 m³." };
      }

      return quantityResult(
        input.dosage * input.volume,
        unit,
        `${input.dosage} ${unit}/m³ dosage, ${input.volume} m³ concrete`,
      );
    }

    case "profile": {
      if (!isPositiveFinite(input.length) || input.length < 0.01) {
        return { success: false, error: "Enter a positive profile length of at least 0.01 metres." };
      }
      if (!isPositiveWhole(input.pieces)) {
        return { success: false, error: "Enter a whole number of profiles." };
      }

      return quantityResult(
        input.length * input.pieces,
        "m total linear length",
        `${input.length} m per profile, ${input.pieces} profiles`,
      );
    }

    case "bent-elements": {
      if (!isPositiveWhole(input.assemblies)) {
        return { success: false, error: "Enter a whole number of assemblies." };
      }
      if (!isPositiveWhole(input.elementsPerAssembly)) {
        return { success: false, error: "Enter a whole number of bent elements per assembly." };
      }

      const totalElements = input.assemblies * input.elementsPerAssembly;
      if (!Number.isSafeInteger(totalElements)) {
        return { success: false, error: "The entered counts produce an out-of-range element total." };
      }

      return quantityResult(
        totalElements,
        "bent elements",
        `${input.assemblies} assemblies, ${input.elementsPerAssembly} bent elements per assembly`,
      );
    }
  }
}

export const REBAR_CALCULATOR: CalculatorProduct = {
  id: "rebar",
  name: "GFRP Rebar",
  description: "GFRP rebar is a composite reinforcement option for concrete work. Enter a bar diameter, length per bar, and total bar count to preview the project's combined linear requirement. This is a planning aid only; it does not assess design loads, confirm structural suitability, or replace the approved project drawings and product guidance.",
};

export const CALCULATOR_PRODUCTS: CalculatorProduct[] = [
  REBAR_CALCULATOR,
  {
    id: "fiber",
    name: "Concrete Reinforcement Fibers",
    description: "Concrete reinforcement fibers are dosed according to project and product guidance. Enter the approved dosage and concrete volume to preview the total fiber quantity. This result is a quantity calculation only; confirm the fiber type and dosage with the mix design and supplier before use.",
  },
  {
    id: "admixture",
    name: "Nanocon Mix / Admixture",
    description: "Enter the product-specific dosage and unit from approved guidance, together with the concrete volume, to preview the total amount required. This calculator does not recommend dosage or calculate cost; confirm compatibility and the final mix design with the supplier and project team.",
  },
  {
    id: "profile",
    name: "GFRP Profile",
    description: "Enter the profile length per piece and number of pieces to estimate total linear metres. This quantity estimator does not calculate structural sizing, load capacity, material strength, pricing or engineering suitability.",
  },
  {
    id: "bent-elements",
    name: "GFRP Bent Elements",
    description: "Enter assemblies and the required bent elements per assembly to estimate a total element count. This quantity estimator does not calculate bend allowance, structural sizing, load capacity, material strength, pricing or engineering suitability.",
  },
];
