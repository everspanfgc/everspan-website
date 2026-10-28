export type ProductId = "rebar" | "fiber" | "admixture";

export type CalculatorProduct = {
  id: ProductId;
  name: string;
  description: string;
};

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
    name: "Cement Admixture",
    description: "Cement admixtures use product-specific dosage rates. Enter the dosage and unit from product guidance, together with the concrete volume, to preview the total amount required. This calculator does not recommend dosage or calculate cost; confirm compatibility and the final mix design with the supplier and project team.",
  },
];
