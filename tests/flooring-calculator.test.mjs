import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const calculatorSource = await readFile(new URL("../lib/flooring-calculator.ts", import.meta.url), "utf8");
const compiledCalculator = ts.transpileModule(calculatorSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const calculatorModule = await import(`data:text/javascript;base64,${Buffer.from(compiledCalculator).toString("base64")}`);
const {
  calculateFlooringCosts,
  DEFAULT_FLOORING_CALCULATOR_SETTINGS,
  FLOORING_DIAMETERS,
  normalizeFlooringCalculatorSettings,
} = calculatorModule;

function createSettings(overrides = {}) {
  return normalizeFlooringCalculatorSettings({
    tmt: {
      pricePerKg: 73,
      gstPercentage: 18,
      priceIncludesGst: false,
    },
    gfrp: {
      priceIncludesGst: overrides.gfrpPriceIncludesGst ?? true,
      byDiameter: overrides.gfrpByDiameter ?? [
        { diameterMm: 8, weightKgPerMetre: 0.5, pricePerMetre: 10, tensileLoadKN: 55 },
        { diameterMm: 6, weightKgPerMetre: 0.4, pricePerMetre: 8, tensileLoadKN: 31 },
      ],
    },
    co2: {
      enabled: overrides.co2Enabled ?? false,
      tmtEmissionFactor: 200,
      gfrpEmissionFactor: 100,
      unit: "kgCO2ePerTonne",
    },
  });
}

function createInput(overrides = {}) {
  return {
    method: "area",
    area: 10000,
    areaUnit: "sqft",
    length: 0,
    breadth: 0,
    dimensionUnit: "ft",
    spacingMm: 152.4,
    diameterMm: 8,
    tmtPricePerKg: 73,
    tmtPriceIncludesGst: false,
    ...overrides,
  };
}

function getResult(input, settings = createSettings()) {
  const outcome = calculateFlooringCosts(input, settings);
  if (!outcome.success) throw new Error(outcome.error);
  return outcome.result;
}

test("area-only estimate matches the 10,000 sq.ft at six-inch spacing reference", () => {
  const result = getResult(createInput());
  assert.equal(result.runningMetres, 12192);
});

test("length × breadth includes boundary rods in both directions", () => {
  const result = getResult(createInput({
    method: "dimensions",
    length: 100,
    breadth: 50,
    dimensionUnit: "ft",
  }));
  assert.equal(result.runningMetres, 6141.72);
  assert.equal(result.inputSummary.includes("boundary rods included"), true);
});

test("area and dimension unit conversions produce equivalent estimates", () => {
  const squareFeet = getResult(createInput());
  const squareMetres = getResult(createInput({ area: 929.0304, areaUnit: "sqm" }));
  assert.ok(Math.abs(squareMetres.runningMetres - squareFeet.runningMetres) < 0.001);

  const feet = getResult(createInput({ method: "dimensions", length: 100, breadth: 50 }));
  const metres = getResult(createInput({
    method: "dimensions",
    length: 30.48,
    breadth: 15.24,
    dimensionUnit: "m",
  }));
  assert.ok(Math.abs(metres.runningMetres - feet.runningMetres) < 0.001);
});

test("TMT weights use the supplied standard values and derive the unlisted 14 mm size", () => {
  const expectedWeights = {
    6: 0.222,
    8: 0.395,
    10: 0.617,
    12: 0.889,
    14: 14 ** 2 / 162,
    16: 1.58,
    20: 2.469,
  };
  for (const diameterMm of FLOORING_DIAMETERS) {
    const result = getResult(createInput({ diameterMm }));
    assert.equal(result.tmt.weightKgPerMetre, expectedWeights[diameterMm]);
  }
});

test("Shinestar defaults match the supplied GST-inclusive price list", () => {
  const expectedGfrp = {
    6: { weightKgPerMetre: 0.065, pricePerMetre: 15.34 },
    8: { weightKgPerMetre: 0.114, pricePerMetre: 26.23 },
    10: { weightKgPerMetre: 0.175, pricePerMetre: 39.24 },
    12: { weightKgPerMetre: 0.24, pricePerMetre: 50.98 },
    14: { weightKgPerMetre: 0.3, pricePerMetre: 63.72 },
    16: { weightKgPerMetre: 0.4, pricePerMetre: 84.96 },
    20: { weightKgPerMetre: 0.675, pricePerMetre: 143.37 },
  };
  const settings = normalizeFlooringCalculatorSettings(null);
  for (const diameterMm of FLOORING_DIAMETERS) {
    assert.equal(settings.gfrp.byDiameter[diameterMm].weightKgPerMetre, expectedGfrp[diameterMm].weightKgPerMetre);
    assert.equal(settings.gfrp.byDiameter[diameterMm].pricePerMetre, expectedGfrp[diameterMm].pricePerMetre);
    assert.equal(settings.gfrp.byDiameter[diameterMm].tensileLoadKN, null);
  }

  const result = getResult(createInput(), settings);
  assert.equal(result.sameDiameterGfrp.costPerMetre, 26.23);
  assert.equal(result.lowerDiameterGfrp.costPerMetre, 15.34);
});

test("TMT and GFRP GST settings do not double-charge inclusive rates", () => {
  const tmtInclusive = getResult(createInput({ tmtPriceIncludesGst: true }));
  const tmtExclusive = getResult(createInput({ tmtPriceIncludesGst: false }));
  assert.ok(Math.abs(tmtExclusive.tmt.costPerMetre - tmtInclusive.tmt.costPerMetre * 1.18) < 0.000001);

  const inclusiveGfrp = getResult(createInput(), createSettings({ gfrpPriceIncludesGst: true }));
  const exclusiveGfrp = getResult(createInput(), createSettings({ gfrpPriceIncludesGst: false }));
  assert.equal(inclusiveGfrp.sameDiameterGfrp.costPerMetre, 10);
  assert.ok(Math.abs(exclusiveGfrp.sameDiameterGfrp.costPerMetre - 11.8) < 0.000001);
});

test("lower-diameter mapping includes every supported diameter and no 6 mm comparison", () => {
  assert.deepEqual(DEFAULT_FLOORING_CALCULATOR_SETTINGS.lowerDiameterMapping, {
    6: null,
    8: 6,
    10: 8,
    12: 10,
    14: 12,
    16: 14,
    20: 16,
  });
  assert.equal(getResult(createInput({ diameterMm: 6 })).lowerDiameterGfrp, null);
});

test("Sanity applies nested diameter mappings and TMT weight overrides", () => {
  const settings = normalizeFlooringCalculatorSettings({
    tmt: {
      weightOverrides: [{ diameterMm: 8, weightKgPerMetre: 0.45 }],
    },
    gfrp: {
      priceIncludesGst: true,
      byDiameter: [{ diameterMm: 8, weightKgPerMetre: 0.5, pricePerMetre: 10 }],
      lowerDiameterMapping: [{ selectedDiameterMm: 8, lowerDiameterMm: null }],
    },
  });
  const result = getResult(createInput(), settings);

  assert.equal(result.tmt.weightKgPerMetre, 0.45);
  assert.equal(result.lowerDiameterMm, null);
  assert.equal(result.lowerDiameterGfrp, null);
});

test("missing and incomplete Sanity settings normalize to safe defaults", () => {
  const missing = normalizeFlooringCalculatorSettings(null);
  assert.equal(missing.tmt.pricePerKg, 73);
  assert.equal(missing.tmt.gstPercentage, 18);
  assert.equal(missing.gfrp.byDiameter[8].pricePerMetre, 26.23);
  assert.equal(missing.gfrp.byDiameter[8].weightKgPerMetre, 0.114);
  assert.equal(missing.co2.enabled, false);

  const incomplete = normalizeFlooringCalculatorSettings({
    tmt: { gstPercentage: 101 },
    gfrp: { byDiameter: [{ diameterMm: 8, pricePerMetre: -5 }] },
    gridSpacingOptions: [{ label: "Invalid", spacingMm: 0 }],
  });
  assert.equal(incomplete.tmt.gstPercentage, 18);
  assert.equal(incomplete.gfrp.byDiameter[8].pricePerMetre, null);
  assert.equal(incomplete.gridSpacingOptions[0].spacingMm, 152.4);
  assert.equal(normalizeFlooringCalculatorSettings({ tmt: { pricePerKg: 0 } }).tmt.pricePerKg, 0);
});

test("zero and invalid calculator inputs return safe outcomes", () => {
  const cases = [
    createInput({ area: 0 }),
    createInput({ area: -1 }),
    createInput({ spacingMm: 0 }),
    createInput({ spacingMm: 2001 }),
    createInput({ tmtPricePerKg: -1 }),
    createInput({ method: "dimensions", length: 0, breadth: 10 }),
    createInput({ method: "dimensions", length: Number.NaN, breadth: 10 }),
  ];
  for (const input of cases) {
    const outcome = calculateFlooringCosts(input, createSettings());
    assert.equal(outcome.success, false);
    if (!outcome.success) assert.ok(outcome.error.length > 0);
  }

  const zeroTmtRate = getResult(createInput({ tmtPricePerKg: 0 }));
  assert.equal(zeroTmtRate.tmt.totalMaterialCost, 0);
  assert.equal(zeroTmtRate.sameDiameterGfrp.savingsPercentage, null);
});

test("CO₂ savings remain hidden until enabled with valid factors", () => {
  const disabled = getResult(createInput(), createSettings({ co2Enabled: false }));
  assert.equal(disabled.co2Available, false);
  assert.equal(disabled.sameDiameterGfrp.co2SavingsKg, null);

  const enabled = getResult(createInput(), createSettings({ co2Enabled: true }));
  assert.equal(enabled.co2Available, true);
  assert.ok(typeof enabled.sameDiameterGfrp.co2SavingsKg === "number");
});

test("an invalid selected diameter is rejected at runtime", () => {
  const outcome = calculateFlooringCosts(createInput({ diameterMm: 7 }), createSettings());
  assert.equal(outcome.success, false);
});
