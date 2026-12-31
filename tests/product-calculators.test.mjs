import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const sourcePath = fileURLToPath(new URL("../lib/product-calculators.ts", import.meta.url));
const source = await readFile(sourcePath, "utf8");
const output = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const calculatorModule = { exports: {} };
new Function("exports", "require", "module", output)(
  calculatorModule.exports,
  require,
  calculatorModule,
);
const { calculateProductQuantity, calculateRebarFlooringEstimate } = calculatorModule.exports;

const settings = {
  tmtRatePerKg: 100,
  tmtPriceIncludesGst: false,
  gfrpPriceIncludesGst: true,
  gstPercentage: 18,
  diameters: [
    { diameterMm: 6, tmtWeightKgPerMetre: 0.222, gfrpWeightKgPerMetre: 0.065, gfrpPricePerMetre: 15.34, tensileLoadKN: 28 },
    { diameterMm: 8, tmtWeightKgPerMetre: 0.395, gfrpWeightKgPerMetre: 0.114, gfrpPricePerMetre: 26.23, tensileLoadKN: 45, tmtTensileLoadKN: 50 },
    { diameterMm: 10, tmtWeightKgPerMetre: 0.617, gfrpWeightKgPerMetre: 0.18, gfrpPricePerMetre: 45 },
  ],
  gridSpacingOptions: [
    { label: "6 inches", spacingMm: 152.4 },
    { label: "12 inches", spacingMm: 304.8 },
  ],
  co2: { verified: false, unit: "kgCO2ePerKg" },
};

const areaInput = {
  calculationMethod: "areaOnly",
  areaUnit: "sqft",
  floorArea: 10000,
  gridSpacingMm: 152.4,
  diameterMm: 8,
  tmtRatePerKg: 73,
  tmtRateIncludesGst: false,
};

test("flooring estimator requires published settings", () => {
  const outcome = calculateRebarFlooringEstimate(areaInput);
  assert.equal(outcome.success, false);
  assert.match(outcome.error, /not been published in Sanity/);
});

test("area-only estimate matches the 10,000 sq.ft and 6-inch grid example", () => {
  const outcome = calculateRebarFlooringEstimate(areaInput, settings);
  assert.equal(outcome.success, true);
  assert.equal(outcome.result.runningMetres, 12192);
  assert.equal(outcome.result.selectedDiameterMm, 8);
  assert.equal(outcome.result.tmt.costPerMetre, 0.395 * 73 * 1.18);
  assert.equal(outcome.result.gfrp.costPerMetre, 26.23);
  assert.equal(outcome.result.gfrpLowerDiameter.diameterMm, 6);
  assert.equal(outcome.result.gfrp.tensileLoadKN, 45);
  assert.equal(outcome.result.tmt.tensileLoadKN, 50);
  assert.equal(outcome.result.gfrp.co2SavingsKg, undefined);
  assert.equal(outcome.result.gfrp.savingsPerSquareFoot, outcome.result.gfrp.savingsAmount / 10000);
});

test("missing TMT and GFRP tensile loads use illustrative placeholders that Sanity values override", () => {
  const illustrativeOutcome = calculateRebarFlooringEstimate({ ...areaInput, diameterMm: 10 }, settings);
  assert.equal(illustrativeOutcome.success, true);
  assert.ok(Math.abs(illustrativeOutcome.result.gfrp.tensileLoadKN - (Math.PI * 10 ** 2 / 4 * 500 / 1000)) < 1e-9);
  assert.equal(illustrativeOutcome.result.gfrp.tensileLoadIsIllustrative, true);
  assert.ok(Math.abs(illustrativeOutcome.result.tmt.tensileLoadKN - (Math.PI * 10 ** 2 / 4 * 500 / 1000)) < 1e-9);
  assert.equal(illustrativeOutcome.result.tmt.tensileLoadIsIllustrative, true);
  assert.equal(illustrativeOutcome.result.gfrpLowerDiameter.tensileLoadKN, 45);
  assert.equal(illustrativeOutcome.result.gfrpLowerDiameter.tensileLoadIsIllustrative, undefined);
  assert.equal(illustrativeOutcome.result.tmt.tensileLoadKN, illustrativeOutcome.result.gfrp.tensileLoadKN);

  const configuredOutcome = calculateRebarFlooringEstimate({ ...areaInput, diameterMm: 10 }, {
    ...settings,
    diameters: settings.diameters.map((diameter) => diameter.diameterMm === 10
      ? { ...diameter, tensileLoadKN: 123, tmtTensileLoadKN: 234 }
      : diameter),
  });
  assert.equal(configuredOutcome.success, true);
  assert.equal(configuredOutcome.result.gfrp.tensileLoadKN, 123);
  assert.equal(configuredOutcome.result.gfrp.tensileLoadIsIllustrative, undefined);
  assert.equal(configuredOutcome.result.tmt.tensileLoadKN, 234);
  assert.equal(configuredOutcome.result.tmt.tensileLoadIsIllustrative, undefined);
});

test("length × breadth includes boundary rods and converts the dimensions consistently", () => {
  const outcome = calculateRebarFlooringEstimate({
    ...areaInput,
    calculationMethod: "lengthBreadth",
    length: 10,
    breadth: 8,
  }, settings);
  assert.equal(outcome.success, true);
  assert.equal(outcome.result.runningMetres, 103.0224);
  assert.equal(outcome.result.floorAreaSqFt, 80);
});

test("TMT GST settings add the configured percentage only when excluded", () => {
  const included = calculateRebarFlooringEstimate({ ...areaInput, tmtRateIncludesGst: true }, settings);
  const excluded = calculateRebarFlooringEstimate(areaInput, settings);
  assert.equal(included.success, true);
  assert.equal(excluded.success, true);
  assert.equal(included.result.tmt.costPerMetre, 0.395 * 73);
  assert.equal(excluded.result.tmt.costPerMetre, 0.395 * 73 * 1.18);
});

test("lower-diameter comparison is unavailable when the smallest size is selected", () => {
  const outcome = calculateRebarFlooringEstimate({ ...areaInput, diameterMm: 6 }, settings);
  assert.equal(outcome.success, true);
  assert.equal(outcome.result.gfrp.diameterMm, 6);
  assert.equal(outcome.result.gfrpLowerDiameter, undefined);
});

test("rebar calculations reject a grid spacing or diameter absent from settings", () => {
  const invalidSpacing = calculateRebarFlooringEstimate({ ...areaInput, gridSpacingMm: 250 }, settings);
  const invalidDiameter = calculateRebarFlooringEstimate({ ...areaInput, diameterMm: 12 }, settings);
  const invalidRate = calculateRebarFlooringEstimate({ ...areaInput, tmtRatePerKg: 0 }, settings);
  assert.equal(invalidSpacing.success, false);
  assert.match(invalidSpacing.error, /grid spacing from the published calculator settings/);
  assert.equal(invalidDiameter.success, false);
  assert.match(invalidDiameter.error, /diameter from the published calculator settings/);
  assert.equal(invalidRate.success, false);
  assert.match(invalidRate.error, /TMT rate per kg greater than zero/);
});

test("rebar calculations reject rates that overflow the estimated totals", () => {
  const outcome = calculateRebarFlooringEstimate({
    ...areaInput,
    tmtRatePerKg: Number.MAX_VALUE,
  }, settings);
  assert.equal(outcome.success, false);
  assert.match(outcome.error, /out-of-range estimate/);
});

test("CO2 savings are included only after factors are verified", () => {
  const verifiedSettings = {
    ...settings,
    co2: {
      verified: true,
      tmtEmissionFactor: 2,
      gfrpEmissionFactor: 1,
      unit: "kgCO2ePerKg",
    },
  };
  const outcome = calculateRebarFlooringEstimate(areaInput, verifiedSettings);
  assert.equal(outcome.success, true);
  assert.ok(Math.abs(outcome.result.gfrp.co2SavingsKg - (0.395 * 2 - 0.114) * 12192) < 1e-9);
  assert.equal(outcome.result.gfrp.co2EmissionsKg, 0.114 * 12192);

  const tonneOutcome = calculateRebarFlooringEstimate(areaInput, {
    ...verifiedSettings,
    co2: { ...verifiedSettings.co2, unit: "kgCO2ePerTonne" },
  });
  assert.equal(tonneOutcome.success, true);
  assert.equal(tonneOutcome.result.gfrp.co2EmissionsKg, 0.114 * 12192 / 1000);

  const incompleteOutcome = calculateRebarFlooringEstimate(areaInput, {
    ...verifiedSettings,
    co2: { ...verifiedSettings.co2, gfrpEmissionFactor: null },
  });
  assert.equal(incompleteOutcome.success, false);
  assert.match(incompleteOutcome.error, /Verified CO₂ factors are incomplete/);
});

test("plastering fibre preview applies 100 g per cement bag and shows suitable 6 mm length", () => {
  const outcome = calculateProductQuantity({ application: "plastering", cementBags: 200 });
  assert.equal(outcome.success, true);
  assert.equal(outcome.result.amount, 20);
  assert.equal(outcome.result.unit, "kg");
  assert.equal("productName" in outcome.result, false);
  assert.equal(outcome.result.fiberLengthMm, 6);
});

test("concrete fibre preview supports cement bags and cubic metres with 12 mm fibre", () => {
  const bagsOutcome = calculateProductQuantity({
    application: "concrete",
    basis: "cementBags",
    cementBags: 200,
  });
  const volumeOutcome = calculateProductQuantity({
    application: "concrete",
    basis: "concreteVolume",
    concreteVolume: 20,
  });
  assert.equal(bagsOutcome.success, true);
  assert.equal(bagsOutcome.result.amount, 20);
  assert.equal(volumeOutcome.success, true);
  assert.equal(volumeOutcome.result.amount, 20);
  assert.equal(volumeOutcome.result.unit, "kg");
  assert.equal("productName" in volumeOutcome.result, false);
  assert.equal(volumeOutcome.result.fiberLengthMm, 12);
});

test("concrete fibre preview rejects zero, non-finite, and out-of-range quantities", () => {
  for (const cementBags of [0, Number.NaN, 100001]) {
    const outcome = calculateProductQuantity({ application: "plastering", cementBags });
    assert.equal(outcome.success, false);
    assert.match(outcome.error, /quantity greater than 0/);
  }
});
