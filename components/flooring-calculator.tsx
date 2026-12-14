"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Download,
  MessageCircle,
} from "lucide-react";

import {
  calculateFlooringCosts,
  FLOORING_DIAMETERS,
  type FlooringCalculationResult,
  type FlooringCalculatorSettings,
  type FlooringDiameter,
} from "@/lib/flooring-calculator";
import { siteConfig } from "@/lib/site-data";

const DISCLAIMER = "Calculations are indicative estimates based on the selected grid spacing and material specifications. Actual quantities may vary depending on structural design, site conditions, laps, wastage and cover requirements. Final reinforcement selection must be approved by a qualified structural engineer.";

const formatQuantity = (value: number) => new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 2,
}).format(value);

const formatWeight = (value: number) => new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 3,
  maximumFractionDigits: 3,
}).format(value);

const formatCurrency = (value: number | null) => value === null
  ? "Not configured"
  : new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);

const formatPercentage = (value: number | null) => value === null
  ? "—"
  : `${Math.abs(value).toFixed(1)}%${value < 0 ? " higher" : ""}`;

const formatSavings = (value: number | null) => {
  if (value === null) return "Settings needed";
  return `${value >= 0 ? "Savings" : "Extra cost"}: ${formatCurrency(Math.abs(value))}`;
};

const formatCo2Savings = (value: number | null) => value === null
  ? "Not configured"
  : `${formatQuantity(value)} kg CO₂e${value < 0 ? " (higher emissions)" : ""}`;

function getPricingBasis(priceIncludesGst: boolean, gstPercentage: number) {
  return priceIncludesGst
    ? "Prices include GST."
    : `GST of ${formatQuantity(gstPercentage)}% is added to the entered rate.`;
}

function getMaterialRows(result: FlooringCalculationResult) {
  return [
    { label: "TMT Steel", result: result.tmt, isBaseline: true },
    { label: "Shinestar GFRP", result: result.sameDiameterGfrp, isBaseline: false },
    ...(result.lowerDiameterGfrp
      ? [{ label: "Shinestar GFRP (Lower Dia Substitution)", result: result.lowerDiameterGfrp, isBaseline: false }]
      : []),
  ];
}

function createWhatsAppHref(result: FlooringCalculationResult) {
  const sameDiameterSavings = formatSavings(result.sameDiameterGfrp.savings);
  const message = [
    "Hi Everspan, I used the Flooring Cost & Savings Calculator.",
    `Inputs: ${result.inputSummary}.`,
    `Estimated running metres: ${formatQuantity(result.runningMetres)} m.`,
    `TMT total: ${formatCurrency(result.tmt.totalMaterialCost)}.`,
    `Same-diameter Shinestar GFRP comparison: ${sameDiameterSavings}.`,
    "Please confirm current pricing, specifications, project quantities and structural suitability.",
  ].join(" ");

  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function addPdfText(
  document: import("jspdf").jsPDF,
  text: string,
  y: number,
  options?: { bold?: boolean; color?: [number, number, number] },
) {
  const pageWidth = document.internal.pageSize.getWidth();
  const lineHeight = 5.5;
  document.setFont("helvetica", options?.bold ? "bold" : "normal");
  document.setFontSize(9);
  document.setTextColor(...(options?.color ?? [65, 65, 65]));
  const lines = document.splitTextToSize(text, pageWidth - 28) as string[];
  document.text(lines, 14, y);
  return y + lines.length * lineHeight;
}

export function FlooringCalculator({
  settings,
  layout = "stacked",
}: {
  settings: FlooringCalculatorSettings;
  layout?: "stacked" | "split";
}) {
  const [method, setMethod] = useState<"area" | "dimensions">("area");
  const [area, setArea] = useState("10000");
  const [areaUnit, setAreaUnit] = useState<"sqft" | "sqm">("sqft");
  const [length, setLength] = useState("");
  const [breadth, setBreadth] = useState("");
  const [dimensionUnit, setDimensionUnit] = useState<"ft" | "m">("ft");
  const [gridSelection, setGridSelection] = useState("preset-0");
  const [customSpacing, setCustomSpacing] = useState("");
  const [diameterMm, setDiameterMm] = useState<FlooringDiameter>(8);
  const [tmtPricePerKg, setTmtPricePerKg] = useState(String(settings.tmt.pricePerKg));
  const [tmtPriceIncludesGst, setTmtPriceIncludesGst] = useState(settings.tmt.priceIncludesGst);
  const [result, setResult] = useState<FlooringCalculationResult | null>(null);
  const [calculationError, setCalculationError] = useState<string | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [mobileNumber, setMobileNumber] = useState("");
  const [mobileError, setMobileError] = useState<string | null>(null);

  const clearCalculation = () => {
    setResult(null);
    setCalculationError(null);
    setPdfError(null);
    setMobileError(null);
  };

  const calculate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const spacingMm = gridSelection === "custom"
      ? Number(customSpacing)
      : settings.gridSpacingOptions[Number(gridSelection.slice("preset-".length))]?.spacingMm ?? Number.NaN;
    const outcome = calculateFlooringCosts({
      method,
      area: Number(area),
      areaUnit,
      length: Number(length),
      breadth: Number(breadth),
      dimensionUnit,
      spacingMm,
      diameterMm,
      tmtPricePerKg: Number(tmtPricePerKg),
      tmtPriceIncludesGst,
    }, settings);

    if (!outcome.success) {
      setResult(null);
      setCalculationError(outcome.error);
      return;
    }

    setCalculationError(null);
    setPdfError(null);
    setResult(outcome.result);
  };

  const downloadPdf = async () => {
    if (!result) return;
    setPdfError(null);
    const normalizedMobile = mobileNumber.replace(/[\s()-]/g, "");
    if (!/^\+?[1-9]\d{6,14}$/.test(normalizedMobile)) {
      setMobileError("Enter a valid mobile number to download the PDF.");
      return;
    }
    setMobileError(null);

    try {
      const { jsPDF } = await import("jspdf");
      const document = new jsPDF();
      const pageWidth = document.internal.pageSize.getWidth();
      document.setFillColor(9, 38, 93);
      document.rect(0, 0, pageWidth, 31, "F");
      document.setFont("helvetica", "bold");
      document.setFontSize(15);
      document.setTextColor(255, 255, 255);
      document.text("EVERSPAN", 14, 13);
      document.setFontSize(10);
      document.text("Flooring Cost & Savings Calculator", 14, 23);

      let y = 41;
      y = addPdfText(document, `Calculation date: ${new Date().toLocaleDateString("en-IN")}`, y);
      y = addPdfText(document, `Selected inputs: ${result.inputSummary}`, y + 2);
      y = addPdfText(
        document,
        `TMT input price: INR ${formatQuantity(Number(tmtPricePerKg))}/kg (${result.tmtPriceIncludesGst ? "GST included" : "GST excluded"}). GFRP prices ${result.gfrpPriceIncludesGst ? "include" : "exclude"} GST.`,
        y + 2,
      );
      y = addPdfText(document, `Estimated running metres: ${formatQuantity(result.runningMetres)} m`, y + 2, { bold: true });

      for (const row of getMaterialRows(result)) {
        const cost = row.result.totalMaterialCost === null
          ? "Not configured"
          : `INR ${formatQuantity(row.result.totalMaterialCost)}`;
        const rate = row.result.costPerMetre === null
          ? "Not configured"
          : `INR ${formatQuantity(row.result.costPerMetre)}/m`;
        y = addPdfText(
          document,
          `${row.label} ${row.result.diameterMm} mm: weight ${row.result.weightKgPerMetre === null ? "not configured" : `${formatWeight(row.result.weightKgPerMetre)} kg/m`}; tensile load ${row.result.tensileLoadKN === null ? "not configured" : `${formatQuantity(row.result.tensileLoadKN)} kN`}; ${rate}; total ${cost}; cost/sq.ft ${formatCurrency(row.result.costPerSqFt)}; ${row.isBaseline ? "baseline" : formatSavings(row.result.savings)}.`,
          y + 2,
        );
        if (y > 255) {
          document.addPage();
          y = 20;
        }
      }

      y = addPdfText(
        document,
        `Same-diameter Shinestar GFRP savings percentage: ${formatPercentage(result.sameDiameterGfrp.savingsPercentage)}. Savings per sq.ft: ${formatCurrency(result.sameDiameterGfrp.savingsPerSqFt)}. Lower-diameter Shinestar GFRP savings: ${result.lowerDiameterMm === null ? "not available for 6 mm" : formatSavings(result.lowerDiameterGfrp?.savings ?? null)}.`,
        y + 3,
      );
      y = addPdfText(document, DISCLAIMER, y + 5);
      addPdfText(
        document,
        "A lower-diameter comparison is an indicative cost comparison only, not structural equivalence or engineering approval.",
        y + 3,
      );
      document.save("everspan-flooring-cost-savings.pdf");
    } catch (error) {
      setPdfError(error instanceof Error
        ? `PDF download failed: ${error.message}`
        : "PDF download failed. Please try again.");
    }
  };

  const areaForResult = result?.areaSqFt ?? 0;
  const materialRows = result ? getMaterialRows(result) : [];
  const lowerComparisonAvailable = result?.lowerDiameterMm !== null && result?.lowerDiameterMm !== undefined;
  const percentage = result?.sameDiameterGfrp.savingsPercentage ?? null;
  const comparisonColumns = result ? [
    { label: "TMT Steel", result: result.tmt, isBaseline: true },
    { label: "Shinestar GFRP", result: result.sameDiameterGfrp, isBaseline: false },
    { label: "Shinestar GFRP (Lower Dia Substitution)", result: result.lowerDiameterGfrp, isBaseline: false },
  ] : [];
  const comparisonRows: { label: string; values: string[] }[] = result ? [
    { label: "Rebar diameter", values: comparisonColumns.map(({ result: material }) => material ? `${material.diameterMm} mm` : "Not available") },
    { label: "Weight per metre", values: comparisonColumns.map(({ result: material }) => material?.weightKgPerMetre == null ? "Not configured" : `${formatWeight(material.weightKgPerMetre)} kg/m`) },
    { label: "Tensile load capacity", values: comparisonColumns.map(({ result: material }) => material?.tensileLoadKN == null ? "Not configured" : `${formatQuantity(material.tensileLoadKN)} kN`) },
    { label: "Length required", values: comparisonColumns.map(({ result: material }) => material ? `${formatQuantity(material.lengthRequiredMetres)} m` : "Not available") },
    { label: "Cost per metre", values: comparisonColumns.map(({ result: material }) => material ? formatCurrency(material.costPerMetre) : "Not available") },
    { label: "Total material cost", values: comparisonColumns.map(({ result: material }) => material ? formatCurrency(material.totalMaterialCost) : "Not available") },
    { label: "Cost savings", values: comparisonColumns.map(({ result: material, isBaseline }) => isBaseline ? "—" : material ? formatSavings(material.savings) : "Not available") },
    ...(result.co2Available ? [{
      label: "CO₂ savings",
      values: comparisonColumns.map(({ result: material, isBaseline }) => isBaseline ? "—" : material ? formatCo2Savings(material.co2SavingsKg) : "Not available"),
    }] : []),
  ] : [];

  return (
    <div
      className={`calculator-preview flooring-calculator${layout === "split" ? " flooring-calculator--split" : ""}`}
    >
      <div className="calculator-preview-head">
        <div className="calculator-icon">
          <Calculator size={20} />
        </div>
        <div>
          <span>PROJECT INPUTS</span>
          <strong>Flooring Cost &amp; Savings Calculator</strong>
        </div>
        <span className="preview-status">ESTIMATE</span>
      </div>

      <div className="flooring-calculator-columns">
        <div className="flooring-calculator-inputs">
          <form className="flooring-calculator-form" onSubmit={calculate}>
            <fieldset className="flooring-method-picker">
              <legend>Calculation method</legend>
              <label>
                <input
                  type="radio"
                  name="flooring-method"
                  value="area"
                  checked={method === "area"}
                  onChange={() => {
                    setMethod("area");
                    clearCalculation();
                  }}
                />
                <span>Area-only estimate</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="flooring-method"
                  value="dimensions"
                  checked={method === "dimensions"}
                  onChange={() => {
                    setMethod("dimensions");
                    clearCalculation();
                  }}
                />
                <span>Length × breadth (includes boundary rods)</span>
              </label>
            </fieldset>

            {method === "area" ? (
              <div className="calculator-input-group">
                <label htmlFor="flooring-area">Floor area</label>
                <div className="flooring-unit-input">
                  <input
                    id="flooring-area"
                    type="number"
                    min="0.01"
                    max="100000000"
                    step="any"
                    required
                    value={area}
                    onChange={(event) => {
                      setArea(event.target.value);
                      clearCalculation();
                    }}
                  />
                  <select
                    aria-label="Floor area unit"
                    value={areaUnit}
                    onChange={(event) => {
                      setAreaUnit(event.target.value as "sqft" | "sqm");
                      clearCalculation();
                    }}
                  >
                    <option value="sqft">sq.ft</option>
                    <option value="sqm">sq.m</option>
                  </select>
                </div>
              </div>
            ) : (
              <>
                <div className="flooring-dimension-row">
                  <div className="calculator-input-group">
                    <label htmlFor="flooring-length">Floor length</label>
                    <input
                      id="flooring-length"
                      type="number"
                      min="0.01"
                      max="100000"
                      step="any"
                      required
                      value={length}
                      onChange={(event) => {
                        setLength(event.target.value);
                        clearCalculation();
                      }}
                    />
                  </div>
                  <div className="calculator-input-group">
                    <label htmlFor="flooring-breadth">Floor breadth</label>
                    <input
                      id="flooring-breadth"
                      type="number"
                      min="0.01"
                      max="100000"
                      step="any"
                      required
                      value={breadth}
                      onChange={(event) => {
                        setBreadth(event.target.value);
                        clearCalculation();
                      }}
                    />
                  </div>
                  <div className="calculator-input-group">
                    <label htmlFor="flooring-dimension-unit">
                      Dimension unit
                    </label>
                    <select
                      id="flooring-dimension-unit"
                      value={dimensionUnit}
                      onChange={(event) => {
                        setDimensionUnit(event.target.value as "ft" | "m");
                        clearCalculation();
                      }}
                    >
                      <option value="ft">Feet</option>
                      <option value="m">Metres</option>
                    </select>
                  </div>
                </div>
                <p className="flooring-field-note">
                  Boundary rods are included in this estimate.
                </p>
              </>
            )}

            <div className="flooring-dimension-row">
              <div className="calculator-input-group">
                <label htmlFor="flooring-grid-spacing">Grid spacing</label>
                <select
                  id="flooring-grid-spacing"
                  value={gridSelection}
                  onChange={(event) => {
                    setGridSelection(event.target.value);
                    clearCalculation();
                  }}
                >
                  {settings.gridSpacingOptions.map((option, index) => (
                    <option
                      key={`${option.spacingMm}-${index}`}
                      value={`preset-${index}`}
                    >
                      {option.label}
                    </option>
                  ))}
                  <option value="custom">Custom spacing</option>
                </select>
              </div>
              {gridSelection === "custom" && (
                <div className="calculator-input-group">
                  <label htmlFor="flooring-custom-spacing">
                    Custom spacing (mm)
                  </label>
                  <input
                    id="flooring-custom-spacing"
                    type="number"
                    min="25"
                    max="2000"
                    step="1"
                    required
                    value={customSpacing}
                    onChange={(event) => {
                      setCustomSpacing(event.target.value);
                      clearCalculation();
                    }}
                  />
                </div>
              )}
              <div className="calculator-input-group">
                <label htmlFor="flooring-diameter">Rebar diameter</label>
                <select
                  id="flooring-diameter"
                  value={diameterMm}
                  onChange={(event) => {
                    setDiameterMm(
                      Number(event.target.value) as FlooringDiameter,
                    );
                    clearCalculation();
                  }}
                >
                  {FLOORING_DIAMETERS.map((diameter) => (
                    <option key={diameter} value={diameter}>
                      {diameter} mm
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flooring-dimension-row">
              <div className="calculator-input-group">
                <label htmlFor="flooring-tmt-price">
                  TMT price per kg (INR)
                </label>
                <input
                  id="flooring-tmt-price"
                  type="number"
                  min="0"
                  max="1000000"
                  step="0.01"
                  required
                  value={tmtPricePerKg}
                  onChange={(event) => {
                    setTmtPricePerKg(event.target.value);
                    clearCalculation();
                  }}
                />
              </div>
              <fieldset className="flooring-gst-picker">
                <legend>TMT price</legend>
                <label>
                  <input
                    type="radio"
                    name="flooring-tmt-gst"
                    checked={tmtPriceIncludesGst}
                    onChange={() => {
                      setTmtPriceIncludesGst(true);
                      clearCalculation();
                    }}
                  />
                  <span>
                    Includes {formatQuantity(settings.tmt.gstPercentage)}% GST
                  </span>
                </label>
                <label>
                  <input
                    type="radio"
                    name="flooring-tmt-gst"
                    checked={!tmtPriceIncludesGst}
                    onChange={() => {
                      setTmtPriceIncludesGst(false);
                      clearCalculation();
                    }}
                  />
                  <span>
                    Excludes {formatQuantity(settings.tmt.gstPercentage)}% GST
                  </span>
                </label>
              </fieldset>
            </div>

            <p className="flooring-field-note">
              GFRP price treatment:{" "}
              {settings.gfrp.priceIncludesGst
                ? "GST-inclusive"
                : "GST-exclusive"}
              . GST rate: {formatQuantity(settings.tmt.gstPercentage)}%.
            </p>
            <button
              type="submit"
              className="button button--primary calculator-submit flooring-calculate-button"
            >
              CALCULATE YOUR SAVINGS <ArrowRight size={17} />
            </button>
          </form>
        </div>

        <div className="flooring-calculator-output">
          {calculationError && (
            <p className="flooring-error" role="alert">
              {calculationError}
            </p>
          )}

          {result ? (
            <div className="flooring-results" aria-live="polite">
              <div className="flooring-summary-grid">
                <div className="flooring-summary-card flooring-summary-card--primary">
                  <span>Total running metres required</span>
                  <strong>{formatQuantity(result.runningMetres)} m</strong>
                </div>
                <div className="flooring-summary-card">
                  <span>TMT total material cost</span>
                  <strong>
                    {formatCurrency(result.tmt.totalMaterialCost)}
                  </strong>
                </div>
                <div className="flooring-summary-card flooring-summary-card--savings">
                  <span>
                    Savings with Shinestar GFRP {result.selectedDiameterMm} mm
                  </span>
                  <strong>
                    {formatSavings(result.sameDiameterGfrp.savings)}
                  </strong>
                </div>
                <div className="flooring-summary-card flooring-summary-card--savings">
                  <span>
                    {result.lowerDiameterMm === null
                      ? "Lower-dia substitution"
                      : `Savings with Shinestar GFRP ${result.lowerDiameterMm} mm`}
                  </span>
                  <strong>
                    {result.lowerDiameterMm === null
                      ? result.selectedDiameterMm === 6
                        ? "Not available for 6 mm"
                        : "No comparison configured"
                      : formatSavings(
                          result.lowerDiameterGfrp?.savings ?? null,
                        )}
                  </strong>
                </div>
                <div className="flooring-summary-card">
                  <span>Same-diameter savings percentage</span>
                  <strong>{formatPercentage(percentage)}</strong>
                </div>
                <div className="flooring-summary-card">
                  <span>Same-diameter savings per sq.ft</span>
                  <strong>
                    {formatCurrency(result.sameDiameterGfrp.savingsPerSqFt)}
                  </strong>
                </div>
                {result.co2Available && (
                  <>
                    <div className="flooring-summary-card flooring-summary-card--co2">
                      <span>
                        Shinestar GFRP {result.selectedDiameterMm} mm CO₂
                        savings
                      </span>
                      <strong>
                        {formatCo2Savings(result.sameDiameterGfrp.co2SavingsKg)}
                      </strong>
                    </div>
                    {result.lowerDiameterGfrp && (
                      <div className="flooring-summary-card flooring-summary-card--co2">
                        <span>
                          Shinestar GFRP {result.lowerDiameterGfrp.diameterMm}{" "}
                          mm CO₂ savings
                        </span>
                        <strong>
                          {formatCo2Savings(
                            result.lowerDiameterGfrp.co2SavingsKg,
                          )}
                        </strong>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="flooring-result-basis">
                <strong>Price basis:</strong> TMT{" "}
                {getPricingBasis(
                  result.tmtPriceIncludesGst,
                  result.gstPercentage,
                )}{" "}
                GFRP prices{" "}
                {result.gfrpPriceIncludesGst
                  ? "include GST."
                  : `exclude GST; ${formatQuantity(result.gstPercentage)}% is added.`}{" "}
                Floor area: {formatQuantity(areaForResult)} sq.ft.
              </div>

              <div
                className="flooring-table-scroll"
                role="region"
                aria-label="Flooring material cost comparison"
                tabIndex={0}
              >
                <table className="flooring-comparison-table">
                  <caption>
                    Indicative material comparison for the selected grid spacing
                    and floor area.
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Parameter</th>
                      {comparisonColumns.map(({ label, result: material }) => (
                        <th scope="col" key={label}>
                          {label}
                          <span className="flooring-comparison-diameter">
                            {material
                              ? `${material.diameterMm} mm`
                              : "Not available"}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map(({ label, values }) => (
                      <tr key={label}>
                        <th scope="row">{label}</th>
                        {values.map((value, index) => (
                          <td
                            key={`${label}-${comparisonColumns[index].label}`}
                            className={
                              label === "CO₂ savings" &&
                              value !== "—" &&
                              value !== "Not configured"
                                ? "flooring-co2-cell"
                                : undefined
                            }
                          >
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <section
                className="flooring-area-summary"
                aria-labelledby="flooring-area-summary-title"
              >
                <h3 id="flooring-area-summary-title">
                  Floor area cost summary
                </h3>
                <dl>
                  {materialRows.map(
                    ({ label, result: materialResult, isBaseline }) => (
                      <div key={`area-${label}-${materialResult.diameterMm}`}>
                        <dt>{label} total cost</dt>
                        <dd>
                          {formatCurrency(materialResult.totalMaterialCost)}
                        </dd>
                        <dt>{label} cost per sq.ft</dt>
                        <dd>{formatCurrency(materialResult.costPerSqFt)}</dd>
                        {!isBaseline && (
                          <>
                            <dt>{label} savings vs TMT</dt>
                            <dd>{formatSavings(materialResult.savings)}</dd>
                            <dt>{label} savings percentage</dt>
                            <dd>
                              {formatPercentage(
                                materialResult.savingsPercentage,
                              )}
                            </dd>
                            <dt>{label} savings per sq.ft</dt>
                            <dd>
                              {formatCurrency(materialResult.savingsPerSqFt)}
                            </dd>
                          </>
                        )}
                      </div>
                    ),
                  )}
                </dl>
                <p>
                  Total same-diameter Shinestar GFRP savings:{" "}
                  {formatSavings(result.sameDiameterGfrp.savings)} (
                  {formatPercentage(result.sameDiameterGfrp.savingsPercentage)}
                  ); {formatCurrency(result.sameDiameterGfrp.savingsPerSqFt)}{" "}
                  per sq.ft.
                </p>
                {lowerComparisonAvailable && result.lowerDiameterGfrp && (
                  <p>
                    Lower-diameter GFRP comparison uses {result.lowerDiameterMm}{" "}
                    mm and is indicative only.
                  </p>
                )}
              </section>

              {result.co2Available && (
                <p className="flooring-co2-note">
                  CO₂ values appear only when an administrator enables verified
                  emission factors; results are indicative estimates, not
                  verified lifecycle assessments.
                </p>
              )}

              <div className="flooring-result-actions">
                <div className="flooring-pdf-gate">
                  <label htmlFor="flooring-pdf-mobile">
                    Mobile number to download PDF
                  </label>
                  <input
                    id="flooring-pdf-mobile"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={20}
                    aria-required="true"
                    aria-invalid={Boolean(mobileError)}
                    aria-describedby={
                      mobileError
                        ? "flooring-pdf-mobile-help flooring-pdf-mobile-error"
                        : "flooring-pdf-mobile-help"
                    }
                    value={mobileNumber}
                    onChange={(event) => {
                      setMobileNumber(event.target.value);
                      setMobileError(null);
                      setPdfError(null);
                    }}
                  />
                  <small id="flooring-pdf-mobile-help">
                    Required to unlock this download. Your number is not saved
                    or sent.
                  </small>
                  {mobileError && (
                    <span
                      className="flooring-error"
                      id="flooring-pdf-mobile-error"
                      role="alert"
                    >
                      {mobileError}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  className="button button--outline"
                  onClick={downloadPdf}
                >
                  <Download size={16} /> Download PDF summary
                </button>
                <a
                  className="button button--whatsapp-estimate"
                  href={createWhatsAppHref(result)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={17} /> Enquire on WhatsApp{" "}
                  <ArrowUpRight size={16} />
                </a>
                <Link
                  className="button button--primary"
                  href="/contact/?product=rebar&request=quote"
                >
                  Request a quotation <ArrowRight size={16} />
                </Link>
              </div>
              {pdfError && (
                <p className="flooring-error" role="alert">
                  {pdfError}
                </p>
              )}
            </div>
          ) : (
            <div className="calculator-empty-state">
              Enter your floor area or dimensions and calculate to see an
              indicative TMT and Shinestar comparison. Tensile capacities and
              CO₂ estimates remain unavailable until approved settings are
              published.
            </div>
          )}
          <p className="flooring-result-disclaimer">{DISCLAIMER}</p>
          <p className="flooring-result-disclaimer flooring-result-disclaimer--secondary">
            The lower-diameter comparison is an indicative cost comparison only.
            It is not proof of structural equivalence, a recommendation to
            replace reinforcement, or engineering approval.
          </p>
        </div>
      </div>
    </div>
  );
}
