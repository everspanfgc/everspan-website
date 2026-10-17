export type ProductId = "rebar" | "profiles" | "fiber" | "bent";
export type CalculatorProduct = {
  id: ProductId;
  name: string;
  description: string;
  referenceName: string;
};

export const REBAR_CALCULATOR: CalculatorProduct = {
  id: "rebar",
  name: "GFRP Rebar",
  description: "Diameter, length and quantity",
  referenceName: "standard steel reinforcement bars",
};

export const CALCULATOR_PRODUCTS: CalculatorProduct[] = [
  REBAR_CALCULATOR,
  { id: "profiles", name: "GFRP Profiles", description: "Section, length and quantity", referenceName: "conventional steel structural profiles" },
  { id: "fiber", name: "Concrete Reinforcement Fiber", description: "Fibre type, dosage and volume", referenceName: "conventional concrete reinforcement fibre" },
  { id: "bent", name: "GFRP Bent Elements", description: "Diameter, length and quantity", referenceName: "standard steel bent reinforcement bars" },
];
