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
const { calculateProductQuantity } = calculatorModule.exports;

const settings = {
  tmtRatePerKg: 100,
  tmtPriceIncludesGst: false,
  gfrpPriceIncludesGst: true,
  gstPercentage: 10,
  diameters: [
    { diameterMm: 8, tmtWeightKgPerMetre: 0.4, gfrpWeightKgPerMetre: 0.11, gfrpPricePerMetre: 30, tensileLoadKN: 55 },
    { diameterMm: 10, tmtWeightKgPerMetre: 0.62, gfrpWeightKgPerMetre: 0.18, gfrpPricePerMetre: 45 },
  ],
  gridSpacingOptions: [
    { label: "200 mm", spacingMm: 200 },
    { label: "300 mm", spacingMm: 300 },
  ],
  co2: { verified: false, unit: "kgCO2ePerKg" },
};

const input = {
  productId: "rebar",
  plotArea: 100,
  plotAreaUnit: "sqm",
  gridSpacingMm: 200,
  diameterMm: 8,
};

test("rebar calculation requires a published settings document", () => {
  const outcome = calculateProductQuantity(input);
  assert.equal(outcome.success, false);
  assert.match(outcome.error, /not been published in Sanity/);
});

test("rebar estimates use administrator rates, tax treatment, weights and diameter options", () => {
  const outcome = calculateProductQuantity({ ...input, diameterMm: 10, gridSpacingMm: 300 }, settings);
  assert.equal(outcome.success, true);
  assert.equal(outcome.result.amount, 667);
  assert.equal(outcome.result.rebarComparison.gfrp.materialCost, 30015);
  assert.equal(outcome.result.rebarComparison.gfrp.gstAmount, 0);
  assert.equal(outcome.result.rebarComparison.steel.materialCost, 41354);
  assert.equal(outcome.result.rebarComparison.steel.gstAmount, 4135);
  assert.equal(outcome.result.rebarComparison.tensileLoadKN, undefined);
  assert.equal(outcome.result.rebarComparison.co2, undefined);
});

test("rebar calculations reject a grid spacing or diameter absent from settings", () => {
  const invalidSpacing = calculateProductQuantity({ ...input, gridSpacingMm: 250 }, settings);
  const invalidDiameter = calculateProductQuantity({ ...input, diameterMm: 12 }, settings);
  assert.equal(invalidSpacing.success, false);
  assert.match(invalidSpacing.error, /grid spacing from the published calculator settings/);
  assert.equal(invalidDiameter.success, false);
  assert.match(invalidDiameter.error, /diameter from the published calculator settings/);
});

test("CO2 estimates are included only after factors are verified", () => {
  const verifiedSettings = {
    ...settings,
    co2: {
      verified: true,
      tmtEmissionFactor: 2,
      gfrpEmissionFactor: 1,
      unit: "kgCO2ePerKg",
    },
  };
  const outcome = calculateProductQuantity(input, verifiedSettings);
  assert.equal(outcome.success, true);
  assert.equal(outcome.result.rebarComparison.co2.gfrpKg, 110);
  assert.equal(outcome.result.rebarComparison.co2.steelKg, 800);
  assert.equal(outcome.result.rebarComparison.co2.differenceKg, 690);

  const tonneOutcome = calculateProductQuantity(input, {
    ...verifiedSettings,
    co2: { ...verifiedSettings.co2, unit: "kgCO2ePerTonne" },
  });
  assert.equal(tonneOutcome.success, true);
  assert.equal(tonneOutcome.result.rebarComparison.co2.gfrpKg, 0.11);
  assert.equal(tonneOutcome.result.rebarComparison.co2.steelKg, 0.8);

  const incompleteOutcome = calculateProductQuantity(input, {
    ...verifiedSettings,
    co2: { ...verifiedSettings.co2, gfrpEmissionFactor: null },
  });
  assert.equal(incompleteOutcome.success, false);
  assert.match(incompleteOutcome.error, /Verified CO₂ factors are incomplete/);
});
