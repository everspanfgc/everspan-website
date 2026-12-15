"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { jsPDF } from "jspdf";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Download,
  MessageCircle,
} from "lucide-react";

import {
  calculateProductQuantity,
  calculateRebarFlooringEstimate,
  type CalculatorProduct,
  type CalculatorResult,
  type FiberCalculatorInput,
  type FlooringMaterialEstimate,
  type RebarFlooringInput,
  type RebarFlooringResult,
} from "@/lib/product-calculators";
import type { RebarCalculatorSettings } from "@/lib/sanity/types";
import { siteConfig } from "@/lib/site-data";

const formatQuantity = (value: number) => new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 2,
}).format(value);
const formatINR = (value: number, maximumFractionDigits = 0) => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits,
}).format(value);
const formatPercentage = (value: number) => `${Math.abs(value).toFixed(1)}%`;
const formatWeightPerMetre = (value: number) => new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 3,
  maximumFractionDigits: 3,
}).format(value);

function formatSavings(value: number, percentage?: number, maximumFractionDigits = 0) {
  const amount = formatINR(Math.abs(value), maximumFractionDigits);
  const percent = percentage === undefined ? "" : ` (${formatPercentage(percentage)})`;
  return value >= 0 ? `${amount}${percent} savings` : `${amount}${percent} extra cost`;
}

const isNegativeSavings = (value?: number) => value !== undefined && value < 0;
const getSavingsTone = (value?: number) => isNegativeSavings(value) ? " flooring-summary-card--cost" : "";

function formatTensileLoad(value?: number) {
  return value === undefined ? "Not configured" : `${formatQuantity(value)} kN`;
}

function formatCo2Savings(material?: FlooringMaterialEstimate) {
  if (material?.co2SavingsKg === undefined) return "Not available";
  const amount = `${formatQuantity(Math.abs(material.co2SavingsKg))} kg CO₂e`;
  return material.co2SavingsKg >= 0 ? `${amount} savings` : `${amount} increase`;
}

function createRebarWhatsAppMessage(result: RebarFlooringResult) {
  const lowerOption = result.gfrpLowerDiameter
    ? `Lower-diameter GFRP: ${formatQuantity(result.gfrpLowerDiameter.diameterMm)} mm, ${formatSavings(result.gfrpLowerDiameter.savingsAmount ?? 0, result.gfrpLowerDiameter.savingsPercentage)}.`
    : "A lower-diameter GFRP option is not configured for the selected diameter.";
  const co2Details = result.gfrp.co2SavingsKg === undefined
    ? ""
    : ` CO₂e difference: same-diameter GFRP ${formatCo2Savings(result.gfrp)}; lower-diameter GFRP ${formatCo2Savings(result.gfrpLowerDiameter)}.`;
  return [
    "Hi Everspan, I used the Flooring Cost & Savings Calculator.",
    `Floor area: ${formatQuantity(result.floorAreaSqFt)} sq.ft; method: ${result.calculationMethod === "areaOnly" ? "area-only" : "length × breadth with boundary rods"}; grid spacing: ${formatQuantity(result.gridSpacingMm / 25.4)} inches; selected diameter: ${result.selectedDiameterMm} mm.`,
    `Estimated running length: ${formatQuantity(result.runningMetres)} m; TMT rate: ${formatINR(result.tmtRatePerKg, 2)}/kg.`,
    `TMT total: ${formatINR(result.tmt.totalCost)}; same-diameter GFRP (${result.gfrp.diameterMm} mm): ${formatINR(result.gfrp.totalCost)}, ${formatSavings(result.gfrp.savingsAmount ?? 0, result.gfrp.savingsPercentage)}.`,
    `${lowerOption}${co2Details}`,
    "Please confirm current rates, specifications and project requirements. Final reinforcement selection must be approved by a qualified structural engineer.",
  ].join(" ");
}

function createRebarComparisonPdf(result: RebarFlooringResult) {
  const pdf = new jsPDF({ orientation: "landscape" });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const columns = [14, 88, 147, 206];
  const tableWidth = pageWidth - 28;
  const lower = result.gfrpLowerDiameter;
  const money = (value: number) => `INR ${formatQuantity(value)}`;
  const materialCells = (getValue: (material: FlooringMaterialEstimate) => string): [string, string, string] => [
    getValue(result.tmt),
    getValue(result.gfrp),
    lower ? getValue(lower) : "Not available",
  ];
  const pdfSavings = (material?: FlooringMaterialEstimate) => {
    if (!material || material.savingsAmount === undefined) return "Not available";
    const prefix = material.savingsAmount >= 0 ? "" : "Extra cost ";
    const amount = `INR ${formatQuantity(Math.abs(material.savingsAmount))}`;
    return `${prefix}${amount}${material.savingsPercentage === undefined ? "" : ` (${formatPercentage(material.savingsPercentage)})`}`;
  };
  const rows: Array<[string, string, string, string]> = [
    ["Rebar diameter", ...materialCells((material) => `${material.diameterMm} mm`)],
    ["Tensile load capacity", ...materialCells((material) => material.tensileLoadKN === undefined ? "Not configured" : `${formatQuantity(material.tensileLoadKN)} kN`)],
    ["Weight per metre", ...materialCells((material) => `${formatWeightPerMetre(material.weightPerMetreKg)} kg`)],
    ["Length required", ...materialCells(() => `${formatQuantity(result.runningMetres)} m`)],
    ["Cost per metre", ...materialCells((material) => money(material.costPerMetre))],
    ["Total material cost", ...materialCells((material) => money(material.totalCost))],
    ["Cost savings", "-", pdfSavings(result.gfrp), pdfSavings(lower)],
  ];
  if (result.gfrp.co2SavingsKg !== undefined) {
    rows.push([
      "CO2 savings",
      "-",
      formatCo2Savings(result.gfrp),
      formatCo2Savings(lower),
    ]);
  }

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(18);
  pdf.text("Everspan Flooring Cost & Savings Comparison", 14, 17);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.text(
    `Floor area: ${formatQuantity(result.floorAreaSqFt)} sq.ft | Running length: ${formatQuantity(result.runningMetres)} m | Grid: ${formatQuantity(result.gridSpacingMm / 25.4)} inches`,
    14,
    25,
  );
  pdf.text(
    `Method: ${result.calculationMethod === "areaOnly" ? "Area-only estimate" : "Length x breadth, including boundary rods"} | TMT rate: ${money(result.tmtRatePerKg)}/kg | GST: ${result.tmtRateIncludesGst ? "included" : "excluded"} at ${formatQuantity(result.gstPercentage)}%`,
    14,
    31,
  );

  const headerTop = 39;
  const rowHeight = 10;
  pdf.setFillColor(20, 45, 76);
  pdf.rect(14, headerTop, tableWidth, rowHeight, "F");
  pdf.setTextColor(255, 255, 255);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(9);
  const headers = [
    "Parameter",
    `TMT Steel (${result.tmt.diameterMm} mm)`,
    `Shinestar GFRP (${result.gfrp.diameterMm} mm)`,
    lower ? `Shinestar GFRP (${lower.diameterMm} mm)` : "Lower-dia GFRP",
  ];
  headers.forEach((value, index) => pdf.text(value, columns[index], headerTop + 6.5));

  pdf.setTextColor(35, 44, 56);
  pdf.setFont("helvetica", "normal");
  rows.forEach((row, rowIndex) => {
    const top = headerTop + rowHeight + rowIndex * rowHeight;
    if (rowIndex % 2 === 0) {
      pdf.setFillColor(244, 247, 250);
      pdf.rect(14, top, tableWidth, rowHeight, "F");
    }
    row.forEach((value, columnIndex) => pdf.text(value, columns[columnIndex], top + 6.5, { maxWidth: columnIndex === 0 ? 70 : 56 }));
  });

  const summaryTop = headerTop + rowHeight + rows.length * rowHeight + 10;
  pdf.setFont("helvetica", "bold");
  pdf.text("Floor Area Summary", 14, summaryTop);
  pdf.setFont("helvetica", "normal");
  pdf.text(`TMT cost per sq.ft: ${money(result.tmt.costPerSquareFoot)}`, 14, summaryTop + 7);
  pdf.text(`Same-dia GFRP cost per sq.ft: ${money(result.gfrp.costPerSquareFoot)} | ${pdfSavings({ ...result.gfrp, savingsAmount: result.gfrp.savingsPerSquareFoot, savingsPercentage: undefined })} per sq.ft`, 14, summaryTop + 14);
  if (lower) {
    pdf.text(`Lower-dia GFRP cost per sq.ft: ${money(lower.costPerSquareFoot)} | ${pdfSavings({ ...lower, savingsAmount: lower.savingsPerSquareFoot, savingsPercentage: undefined })} per sq.ft`, 14, summaryTop + 21);
  }
  pdf.setFontSize(8);
  pdf.text(
    "Calculations are indicative estimates based on the selected grid spacing and material specifications. Actual quantities may vary depending on structural design, site conditions, laps, wastage and cover requirements. Final reinforcement selection must be approved by a qualified structural engineer.",
    14,
    187,
    { maxWidth: pageWidth - 28 },
  );
  return pdf;
}

function RebarFlooringCalculator({ settings }: { settings?: RebarCalculatorSettings | null }) {
  const defaultDiameter = settings?.diameters.find((item) => item.diameterMm === 8)?.diameterMm
    ?? settings?.diameters[0]?.diameterMm
    ?? "";
  const [calculationMethod, setCalculationMethod] = useState<"areaOnly" | "lengthBreadth">("areaOnly");
  const [areaUnit, setAreaUnit] = useState<"sqft" | "sqm">("sqft");
  const [floorArea, setFloorArea] = useState("10000");
  const [length, setLength] = useState("");
  const [breadth, setBreadth] = useState("");
  const [gridSpacingMm, setGridSpacingMm] = useState(String(settings?.gridSpacingOptions[0]?.spacingMm ?? ""));
  const [diameterMm, setDiameterMm] = useState(String(defaultDiameter));
  const [tmtRatePerKg, setTmtRatePerKg] = useState(String(settings?.tmtRatePerKg ?? ""));
  const [tmtRateIncludesGst, setTmtRateIncludesGst] = useState(settings?.tmtPriceIncludesGst ?? false);
  const [result, setResult] = useState<RebarFlooringResult | null>(null);
  const [calculationError, setCalculationError] = useState<string | null>(null);
  const [pdfGateOpen, setPdfGateOpen] = useState(false);
  const [mobileNumber, setMobileNumber] = useState("");
  const [pdfError, setPdfError] = useState<string | null>(null);

  const clearCalculation = () => {
    setResult(null);
    setCalculationError(null);
    setPdfError(null);
  };

  const calculate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const common = {
      areaUnit: calculationMethod === "areaOnly" ? "sqft" : areaUnit,
      gridSpacingMm: Number(gridSpacingMm),
      diameterMm: Number(diameterMm),
      tmtRatePerKg: Number(tmtRatePerKg),
      tmtRateIncludesGst,
    };
    const input: RebarFlooringInput = calculationMethod === "areaOnly"
      ? { ...common, calculationMethod, floorArea: Number(floorArea) }
      : { ...common, calculationMethod, length: Number(length), breadth: Number(breadth) };
    const outcome = calculateRebarFlooringEstimate(input, settings);
    if (!outcome.success) {
      setResult(null);
      setCalculationError(outcome.error);
      return;
    }
    setCalculationError(null);
    setResult(outcome.result);
    setPdfGateOpen(false);
  };

  const downloadPdf = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const mobileDigits = mobileNumber.replace(/\D/g, "");
    if (!result || mobileDigits.length < 8 || mobileDigits.length > 15) {
      setPdfError("Enter a valid mobile number to download the comparison.");
      return;
    }
    createRebarComparisonPdf(result).save("everspan-flooring-cost-comparison.pdf");
    setPdfError(null);
    setPdfGateOpen(false);
  };

  const whatsappHref = result
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(createRebarWhatsAppMessage(result))}`
    : "";
  const quoteHref = "/contact/?product=rebar&request=quote";

  if (!settings) {
    return (
      <div className="calculator-settings-missing" role="status">
        Rebar calculator settings have not been published in Sanity yet. The calculator will be available after an administrator publishes its settings.
      </div>
    );
  }
  if (!settings.diameters.length || !settings.gridSpacingOptions.length) {
    return (
      <div className="calculator-settings-missing" role="alert">
        Rebar calculator settings need at least one diameter and grid spacing option in Sanity.
      </div>
    );
  }

  return (
    <div className="calculator-preview flooring-calculator">
      <div className="calculator-preview-head">
        <div className="calculator-icon"><Calculator size={20} /></div>
        <div>
          <span>FLOORING PLANNING</span>
          <strong>Flooring Cost &amp; Savings Calculator</strong>
        </div>
        <span className="preview-status">ESTIMATE</span>
      </div>

      <div className="calculator-layout calculator-layout--flooring">
        <form onSubmit={calculate} className="calculator-form calculator-form--flooring">
          <div className="calculator-input-group">
            <label htmlFor="flooring-method">Calculation method</label>
            <select id="flooring-method" value={calculationMethod} onChange={(event) => { setCalculationMethod(event.target.value === "lengthBreadth" ? "lengthBreadth" : "areaOnly"); clearCalculation(); }}>
              <option value="areaOnly">Area-only estimate</option>
              <option value="lengthBreadth">Length × breadth (includes boundary rods)</option>
            </select>
            <small>Area-only is an estimate. Length × breadth includes boundary rods.</small>
          </div>

          {calculationMethod === "areaOnly" ? (
            <div className="calculator-input-group">
              <label htmlFor="flooring-area">Floor area (sq.ft)</label>
              <input id="flooring-area" type="number" min="0.01" max="100000000" step="any" required value={floorArea} onChange={(event) => { setFloorArea(event.target.value); clearCalculation(); }} />
            </div>
          ) : (
            <>
              <fieldset className="calculator-area-unit">
                <legend>Dimension unit</legend>
                <label>
                  <input type="radio" name="flooring-area-unit" value="sqft" checked={areaUnit === "sqft"} onChange={() => { setAreaUnit("sqft"); clearCalculation(); }} />
                  <span>ft</span>
                </label>
                <label>
                  <input type="radio" name="flooring-area-unit" value="sqm" checked={areaUnit === "sqm"} onChange={() => { setAreaUnit("sqm"); clearCalculation(); }} />
                  <span>m</span>
                </label>
              </fieldset>
              <div className="calculator-input-grid">
                <div className="calculator-input-group">
                  <label htmlFor="flooring-length">Length ({areaUnit === "sqft" ? "ft" : "m"})</label>
                  <input id="flooring-length" type="number" min="0.01" max="100000" step="any" required value={length} onChange={(event) => { setLength(event.target.value); clearCalculation(); }} />
                </div>
                <div className="calculator-input-group">
                  <label htmlFor="flooring-breadth">Breadth ({areaUnit === "sqft" ? "ft" : "m"})</label>
                  <input id="flooring-breadth" type="number" min="0.01" max="100000" step="any" required value={breadth} onChange={(event) => { setBreadth(event.target.value); clearCalculation(); }} />
                </div>
                <p className="flooring-area-preview">
                  Floor area {length && breadth ? `${formatQuantity(Number(length) * Number(breadth))} ${areaUnit === "sqft" ? "sq.ft" : "sq.m"}` : "is calculated from length × breadth"}
                </p>
              </div>
            </>
          )}

          <div className="calculator-input-group">
            <label htmlFor="rebar-spacing">Grid spacing (inches)</label>
            <select id="rebar-spacing" required value={gridSpacingMm} onChange={(event) => { setGridSpacingMm(event.target.value); clearCalculation(); }}>
              {settings.gridSpacingOptions.map((option) => (
                <option key={`${option.label}-${option.spacingMm}`} value={option.spacingMm}>{option.label}</option>
              ))}
            </select>
          </div>

          <div className="calculator-input-group">
            <label htmlFor="rebar-diameter">Rebar diameter</label>
            <select id="rebar-diameter" required value={diameterMm} onChange={(event) => { setDiameterMm(event.target.value); clearCalculation(); }}>
              {settings.diameters.slice().sort((a, b) => a.diameterMm - b.diameterMm).map((item) => (
                <option key={item.diameterMm} value={item.diameterMm}>{item.diameterMm} mm</option>
              ))}
            </select>
          </div>

          <div className="calculator-input-group">
            <label htmlFor="tmt-rate">TMT steel rate (₹/kg)</label>
            <input id="tmt-rate" type="number" min="0.01" step="0.01" required value={tmtRatePerKg} onChange={(event) => { setTmtRatePerKg(event.target.value); clearCalculation(); }} />
          </div>

          <fieldset className="calculator-gst-settings">
            <legend>GST settings ({formatQuantity(settings.gstPercentage)}%)</legend>
            <label>
              <input type="radio" name="tmt-gst-treatment" checked={tmtRateIncludesGst} onChange={() => { setTmtRateIncludesGst(true); clearCalculation(); }} />
              <span>Rate includes {formatQuantity(settings.gstPercentage)}% GST</span>
            </label>
            <label>
              <input type="radio" name="tmt-gst-treatment" checked={!tmtRateIncludesGst} onChange={() => { setTmtRateIncludesGst(false); clearCalculation(); }} />
              <span>Rate excludes {formatQuantity(settings.gstPercentage)}% GST</span>
            </label>
          </fieldset>

          <p className="calculator-input-note">
            The selected diameter is used for TMT and same-diameter GFRP. Lower-diameter GFRP uses the next smaller configured size. GFRP rates use the GST treatment set in Sanity.
          </p>

          <button type="submit" className="button button--primary calculator-submit flooring-calculate-button">
            CALCULATE YOUR SAVINGS <ArrowRight size={16} />
          </button>
        </form>

        <div className="calculator-output flooring-output">
          {calculationError ? <p className="calculator-global-disclaimer" role="alert">{calculationError}</p> : null}
          {result ? (
            <div className="calculator-results flooring-results" aria-live="polite">
              <div className="flooring-running-length">
                <span>TOTAL RUNNING METRES REQUIRED</span>
                <strong>{formatQuantity(result.runningMetres)} m</strong>
                <small>
                  {result.calculationMethod === "areaOnly" ? "Area-only estimate" : "Length × breadth, including boundary rods"}
                  {" · "}{formatQuantity(result.floorAreaSqFt)} sq.ft · {formatQuantity(result.gridSpacingMm / 25.4)} inch grid
                </small>
              </div>

              <div className="flooring-summary-cards">
                <div className="flooring-summary-card flooring-summary-card--neutral">
                  <span>Total TMT material cost</span>
                  <strong>{formatINR(result.tmt.totalCost)}</strong>
                  <small>{formatINR(result.tmt.costPerSquareFoot, 2)} per sq.ft</small>
                </div>
                <div className={`flooring-summary-card flooring-summary-card--savings${getSavingsTone(result.gfrp.savingsAmount)}`}>
                  <span>Same-dia GFRP · {result.gfrp.diameterMm} mm</span>
                  <strong>{formatSavings(result.gfrp.savingsAmount ?? 0)}</strong>
                  <small>{formatPercentage(result.gfrp.savingsPercentage ?? 0)} · {formatINR(result.gfrp.savingsPerSquareFoot ?? 0, 2)} per sq.ft</small>
                </div>
                <div className={`flooring-summary-card flooring-summary-card--savings${getSavingsTone(result.gfrpLowerDiameter?.savingsAmount)}`}>
                  <span>Lower-dia GFRP{result.gfrpLowerDiameter ? ` · ${result.gfrpLowerDiameter.diameterMm} mm` : ""}</span>
                  <strong>{result.gfrpLowerDiameter ? formatSavings(result.gfrpLowerDiameter.savingsAmount ?? 0) : "Not available"}</strong>
                  <small>{result.gfrpLowerDiameter ? `${formatPercentage(result.gfrpLowerDiameter.savingsPercentage ?? 0)} · ${formatINR(result.gfrpLowerDiameter.savingsPerSquareFoot ?? 0, 2)} per sq.ft` : "No smaller configured diameter"}</small>
                </div>
                {result.gfrp.co2SavingsKg !== undefined ? (
                  <>
                    <div className={`flooring-summary-card flooring-summary-card--environment${getSavingsTone(result.gfrp.co2SavingsKg)}`}>
                      <span>Same-dia CO₂ savings</span>
                      <strong>{formatCo2Savings(result.gfrp)}</strong>
                      <small>Verified factors · {formatPercentage(result.gfrp.co2SavingsPercentage ?? 0)}</small>
                    </div>
                    {result.gfrpLowerDiameter ? (
                      <div className={`flooring-summary-card flooring-summary-card--environment${getSavingsTone(result.gfrpLowerDiameter.co2SavingsKg)}`}>
                        <span>Lower-dia CO₂ savings</span>
                        <strong>{formatCo2Savings(result.gfrpLowerDiameter)}</strong>
                        <small>Verified factors · {formatPercentage(result.gfrpLowerDiameter.co2SavingsPercentage ?? 0)}</small>
                      </div>
                    ) : null}
                  </>
                ) : null}
              </div>

              <div className="flooring-table-section">
                <h3>Detailed Comparison</h3>
                <div className="flooring-table-scroll" role="region" aria-label="Detailed material comparison" tabIndex={0}>
                  <table className="flooring-comparison-table">
                    <thead>
                      <tr>
                        <th scope="col">Parameter</th>
                        <th scope="col">TMT Steel<br />({result.tmt.diameterMm} mm)</th>
                        <th scope="col">Shinestar GFRP<br />({result.gfrp.diameterMm} mm)</th>
                        <th scope="col">{result.gfrpLowerDiameter ? "Shinestar GFRP" : "Lower-dia GFRP"}<br />{result.gfrpLowerDiameter ? `(${result.gfrpLowerDiameter.diameterMm} mm)` : "(not available)"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><th scope="row">Rebar diameter</th><td>{result.tmt.diameterMm} mm</td><td>{result.gfrp.diameterMm} mm</td><td>{result.gfrpLowerDiameter ? `${result.gfrpLowerDiameter.diameterMm} mm` : "Not available"}</td></tr>
                      <tr><th scope="row">Tensile load capacity</th><td>{formatTensileLoad(result.tmt.tensileLoadKN)}</td><td>{formatTensileLoad(result.gfrp.tensileLoadKN)}</td><td>{result.gfrpLowerDiameter ? formatTensileLoad(result.gfrpLowerDiameter.tensileLoadKN) : "Not available"}</td></tr>
                      <tr><th scope="row">Weight per metre</th><td>{formatWeightPerMetre(result.tmt.weightPerMetreKg)} kg</td><td>{formatWeightPerMetre(result.gfrp.weightPerMetreKg)} kg</td><td>{result.gfrpLowerDiameter ? `${formatWeightPerMetre(result.gfrpLowerDiameter.weightPerMetreKg)} kg` : "Not available"}</td></tr>
                      <tr><th scope="row">Length required</th><td>{formatQuantity(result.runningMetres)} m</td><td>{formatQuantity(result.runningMetres)} m</td><td>{result.gfrpLowerDiameter ? `${formatQuantity(result.runningMetres)} m` : "Not available"}</td></tr>
                      <tr><th scope="row">Cost per metre</th><td>{formatINR(result.tmt.costPerMetre, 2)}</td><td>{formatINR(result.gfrp.costPerMetre, 2)}</td><td>{result.gfrpLowerDiameter ? formatINR(result.gfrpLowerDiameter.costPerMetre, 2) : "Not available"}</td></tr>
                      <tr><th scope="row">Total material cost</th><td>{formatINR(result.tmt.totalCost)}</td><td>{formatINR(result.gfrp.totalCost)}</td><td>{result.gfrpLowerDiameter ? formatINR(result.gfrpLowerDiameter.totalCost) : "Not available"}</td></tr>
                      <tr className="flooring-savings-row"><th scope="row">Cost savings</th><td>—</td><td className={isNegativeSavings(result.gfrp.savingsAmount) ? "flooring-negative-savings" : undefined}>{formatSavings(result.gfrp.savingsAmount ?? 0, result.gfrp.savingsPercentage)}</td><td className={isNegativeSavings(result.gfrpLowerDiameter?.savingsAmount) ? "flooring-negative-savings" : undefined}>{result.gfrpLowerDiameter ? formatSavings(result.gfrpLowerDiameter.savingsAmount ?? 0, result.gfrpLowerDiameter.savingsPercentage) : "Not available"}</td></tr>
                      {result.gfrp.co2SavingsKg !== undefined ? (
                        <tr className="flooring-co2-row"><th scope="row">CO₂ savings</th><td>—</td><td className={result.gfrp.co2SavingsKg < 0 ? "flooring-negative-savings" : undefined}>{formatCo2Savings(result.gfrp)}</td><td className={result.gfrpLowerDiameter?.co2SavingsKg !== undefined && result.gfrpLowerDiameter.co2SavingsKg < 0 ? "flooring-negative-savings" : undefined}>{formatCo2Savings(result.gfrpLowerDiameter)}</td></tr>
                      ) : null}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flooring-table-section">
                <h3>Floor Area Summary · {formatQuantity(result.floorAreaSqFt)} sq.ft</h3>
                <div className="flooring-table-scroll" role="region" aria-label="Floor area cost summary" tabIndex={0}>
                  <table className="flooring-comparison-table flooring-area-summary-table">
                    <thead>
                      <tr><th scope="col">Parameter</th><th scope="col">TMT Steel</th><th scope="col">Same-dia GFRP</th><th scope="col">Lower-dia GFRP</th></tr>
                    </thead>
                    <tbody>
                      <tr><th scope="row">Total cost</th><td>{formatINR(result.tmt.totalCost)}</td><td>{formatINR(result.gfrp.totalCost)}</td><td>{result.gfrpLowerDiameter ? formatINR(result.gfrpLowerDiameter.totalCost) : "Not available"}</td></tr>
                      <tr><th scope="row">Cost per sq.ft</th><td>{formatINR(result.tmt.costPerSquareFoot, 2)}</td><td>{formatINR(result.gfrp.costPerSquareFoot, 2)}</td><td>{result.gfrpLowerDiameter ? formatINR(result.gfrpLowerDiameter.costPerSquareFoot, 2) : "Not available"}</td></tr>
                      <tr className="flooring-savings-row"><th scope="row">Total savings</th><td>—</td><td className={isNegativeSavings(result.gfrp.savingsAmount) ? "flooring-negative-savings" : undefined}>{formatSavings(result.gfrp.savingsAmount ?? 0)}</td><td className={isNegativeSavings(result.gfrpLowerDiameter?.savingsAmount) ? "flooring-negative-savings" : undefined}>{result.gfrpLowerDiameter ? formatSavings(result.gfrpLowerDiameter.savingsAmount ?? 0) : "Not available"}</td></tr>
                      <tr className="flooring-savings-row"><th scope="row">Savings %</th><td>—</td><td className={isNegativeSavings(result.gfrp.savingsAmount) ? "flooring-negative-savings" : undefined}>{formatPercentage(result.gfrp.savingsPercentage ?? 0)}</td><td className={isNegativeSavings(result.gfrpLowerDiameter?.savingsAmount) ? "flooring-negative-savings" : undefined}>{result.gfrpLowerDiameter ? formatPercentage(result.gfrpLowerDiameter.savingsPercentage ?? 0) : "Not available"}</td></tr>
                      <tr className="flooring-savings-row"><th scope="row">Savings per sq.ft</th><td>—</td><td className={isNegativeSavings(result.gfrp.savingsAmount) ? "flooring-negative-savings" : undefined}>{formatSavings(result.gfrp.savingsPerSquareFoot ?? 0, undefined, 2)}</td><td className={isNegativeSavings(result.gfrpLowerDiameter?.savingsAmount) ? "flooring-negative-savings" : undefined}>{result.gfrpLowerDiameter ? formatSavings(result.gfrpLowerDiameter.savingsPerSquareFoot ?? 0, undefined, 2) : "Not available"}</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flooring-result-actions">
                <a className="button button--whatsapp-estimate" href={whatsappHref} target="_blank" rel="noreferrer">
                  <MessageCircle size={17} /> WhatsApp enquiry <ArrowUpRight size={16} />
                </a>
                <Link className="button button--primary" href={quoteHref}>
                  Request a quotation <ArrowRight size={16} />
                </Link>
                <button className="button button--outline flooring-pdf-trigger" type="button" onClick={() => { setPdfGateOpen((open) => !open); setPdfError(null); }}>
                  <Download size={17} /> Download comparison PDF
                </button>
              </div>

              {pdfGateOpen ? (
                <form className="flooring-pdf-gate" onSubmit={downloadPdf}>
                  <label htmlFor="flooring-mobile">Enter your mobile number to download the PDF</label>
                  <div className="flooring-pdf-gate-row">
                    <input id="flooring-mobile" type="tel" autoComplete="tel" required minLength={8} maxLength={18} value={mobileNumber} onChange={(event) => { setMobileNumber(event.target.value); setPdfError(null); }} />
                    <button className="button button--primary" type="submit">Download PDF</button>
                  </div>
                  <small>Your number is checked in this page only; it is not sent to or stored by the website.</small>
                  {pdfError ? <p role="alert">{pdfError}</p> : null}
                </form>
              ) : null}
            </div>
          ) : (
            <div className="calculator-empty-state">
              <span>Enter the floor area or dimensions, grid spacing, diameter and TMT rate, then calculate to see the three material comparisons.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FiberCalculator({ product }: { product: CalculatorProduct }) {
  const fiberType = "glass" as const;
  const [dosage, setDosage] = useState("");
  const [volume, setVolume] = useState("");
  const [result, setResult] = useState<CalculatorResult | null>(null);
  const [calculationError, setCalculationError] = useState<string | null>(null);
  const clearCalculation = () => {
    setResult(null);
    setCalculationError(null);
  };

  const calculate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const input: FiberCalculatorInput = {
      productId: "fiber",
      fiberType,
      dosage: Number(dosage),
      volume: Number(volume),
    };
    const outcome = calculateProductQuantity(input);
    if (!outcome.success) {
      setResult(null);
      setCalculationError(outcome.error);
      return;
    }
    setCalculationError(null);
    setResult(outcome.result);
  };

  const fiberComparisonDetails = result?.cost !== undefined
    && result.referenceCost !== undefined
    && result.savings !== undefined
    && result.savingsAmount !== undefined
    && result.referenceName
    ? ` Illustrative estimate: ${formatINR(result.cost)}. Comparison against ${result.referenceName}: ${formatINR(result.referenceCost)}.`
    : "";
  const whatsappMessage = result
    ? `Hi Everspan, I used the ${product.name} calculator. Inputs: ${result.inputSummary}. Estimated requirement: ${formatQuantity(result.amount)} ${result.unit}.${fiberComparisonDetails} Please confirm current pricing, dosage and project requirements.`
    : "";
  const whatsappHref = result
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : "";
  const contactHref = `/contact/?product=${product.id}&request=sample`;

  return (
    <div className="calculator-preview">
      <div className="calculator-preview-head">
        <div className="calculator-icon"><Calculator size={20} /></div>
        <div>
          <span>PROJECT INPUTS</span>
          <strong>Quantity preview</strong>
        </div>
        <span className="preview-status">DEMO</span>
      </div>
      <div className="calculator-layout">
        <form onSubmit={calculate} className="calculator-form calculator-form--fiber">
          <div className="calculator-input-group">
            <label htmlFor="fiber-type">Fibre type</label>
            <select id="fiber-type" value={fiberType} onChange={clearCalculation}>
              <option value="glass">AR glass fibre</option>
            </select>
          </div>
          <div className="calculator-input-group">
            <label htmlFor="fiber-dosage">Project dosage (kg/m³)</label>
            <input id="fiber-dosage" type="number" min="0.01" max="100" step="0.01" required value={dosage} onChange={(event) => { setDosage(event.target.value); clearCalculation(); }} />
          </div>
          <div className="calculator-input-group">
            <label htmlFor="fiber-volume">Concrete volume (m³)</label>
            <input id="fiber-volume" type="number" min="0.01" max="100000" step="0.01" required value={volume} onChange={(event) => { setVolume(event.target.value); clearCalculation(); }} />
          </div>
          <button type="submit" className="button button--primary calculator-submit">Calculate estimate <ArrowRight size={16} /></button>
        </form>
        <div className="calculator-output">
          {calculationError ? <p className="calculator-global-disclaimer" role="alert">{calculationError}</p> : null}
          {result ? (
            <div className="calculator-results" aria-live="polite">
              <div className="calculator-quantity-result">
                <span>ILLUSTRATIVE MATERIAL REQUIREMENT</span>
                <strong>{formatQuantity(result.amount)} {result.unit}</strong>
                <small>{result.inputSummary}</small>
              </div>
              {result.cost !== undefined && result.referenceCost !== undefined && result.savings !== undefined && result.savingsAmount !== undefined && result.referenceName ? (
                <div className="calculator-result-metrics">
                  <div className="calculator-result-cost"><span>ILLUSTRATIVE ESTIMATED COST</span><strong>{formatINR(result.cost)}</strong><small>Demo rate only</small></div>
                  <div className="calculator-result-savings"><span>INDICATIVE DIFFERENCE</span><strong>{result.savings >= 0 ? `${result.savings}%` : `${Math.abs(result.savings)}% higher`}</strong><small>Versus illustrative reference</small></div>
                  <div className="calculator-result-amount"><span>{result.savingsAmount >= 0 ? "INDICATIVE COST SAVED" : "INDICATIVE EXTRA COST"}</span><strong>{formatINR(Math.abs(result.savingsAmount))}</strong><small>Illustrative difference only</small></div>
                </div>
              ) : null}
              <div className="calculator-result-actions">
                <Link className="button button--primary" href={contactHref}>Request a free sample <ArrowRight size={16} /></Link>
                <a className="button button--whatsapp-estimate" href={whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Discuss this estimate <ArrowUpRight size={16} /></a>
              </div>
            </div>
          ) : (
            <div className="calculator-empty-state"><span>Enter project details and calculate to see your estimate.</span></div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProductCalculator({
  product,
  rebarSettings,
}: {
  product: CalculatorProduct;
  rebarSettings?: RebarCalculatorSettings | null;
}) {
  return product.id === "rebar"
    ? <RebarFlooringCalculator settings={rebarSettings} />
    : <FiberCalculator product={product} />;
}
