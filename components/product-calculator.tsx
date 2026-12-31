"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { jsPDF } from "jspdf";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calculator,
  Download,
  MessageCircle,
  PaintRoller,
} from "lucide-react";

import {
  calculateProductQuantity,
  calculateRebarFlooringEstimate,
  type CalculatorProduct,
  type FiberCalculatorInput,
  type FlooringMaterialEstimate,
  type RebarFlooringInput,
  type RebarFlooringResult,
} from "@/lib/product-calculators";
import type { RebarCalculatorSettings } from "@/lib/sanity/types";
import { siteConfig } from "@/lib/site-data";
import { RequestFreeSample } from "@/components/request-free-sample";

const formatQuantity = (value: number) => new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 2,
}).format(value);
const formatFiberQuantity = (value: number) => new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
}).format(value);
const formatINR = (value: number, maximumFractionDigits = 0) => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits,
}).format(value);
const formatSignedPercentage = (value: number) => `${value < 0 ? "−" : ""}${Math.abs(value).toFixed(1)}%`;
const formatWeightPerMetre = (value: number) => new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 3,
  maximumFractionDigits: 3,
}).format(value);

function formatSavings(value: number, percentage?: number, maximumFractionDigits = 0) {
  const amount = formatINR(Math.abs(value), maximumFractionDigits);
  const percent = percentage === undefined ? "" : ` (${formatSignedPercentage(percentage)})`;
  return value >= 0 ? `${amount}${percent} savings` : `${amount}${percent} extra cost`;
}

const isNegativeSavings = (value?: number) => value !== undefined && value < 0;
const getSavingsTone = (value?: number) => isNegativeSavings(value) ? " flooring-summary-card--cost" : "";

function formatTensileLoad(value?: number, isIllustrative = false) {
  if (value === undefined) return "Not configured";
  return `${formatQuantity(value)} kN${isIllustrative ? " (illustrative)" : ""}`;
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
    return `${prefix}${amount}${material.savingsPercentage === undefined ? "" : ` (${formatSignedPercentage(material.savingsPercentage)})`}`;
  };
  const rows: Array<[string, string, string, string]> = [
    ["Rebar diameter", ...materialCells((material) => `${material.diameterMm} mm`)],
    ["Tensile load capacity", ...materialCells((material) => formatTensileLoad(material.tensileLoadKN, material.tensileLoadIsIllustrative))],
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
    "GFRP tensile loads marked illustrative use a 500 MPa placeholder; they are not verified product specifications. Sanity values override.",
    14,
    180,
    { maxWidth: pageWidth - 28 },
  );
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

  const hasIllustrativeTensileLoad = Boolean(
    result?.gfrp.tensileLoadIsIllustrative || result?.gfrpLowerDiameter?.tensileLoadIsIllustrative,
  );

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
  const quoteHref = "/get-a-quote/";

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
                  <small><span className="flooring-summary-percentage">{formatSignedPercentage(result.gfrp.savingsPercentage ?? 0)}</span><span> · {formatINR(result.gfrp.savingsPerSquareFoot ?? 0, 2)} per sq.ft</span></small>
                </div>
                <div className={`flooring-summary-card flooring-summary-card--savings${getSavingsTone(result.gfrpLowerDiameter?.savingsAmount)}`}>
                  <span>Lower-dia GFRP{result.gfrpLowerDiameter ? ` · ${result.gfrpLowerDiameter.diameterMm} mm` : ""}</span>
                  <strong>{result.gfrpLowerDiameter ? formatSavings(result.gfrpLowerDiameter.savingsAmount ?? 0) : "Not available"}</strong>
                  <small>{result.gfrpLowerDiameter ? <><span className="flooring-summary-percentage">{formatSignedPercentage(result.gfrpLowerDiameter.savingsPercentage ?? 0)}</span><span> · {formatINR(result.gfrpLowerDiameter.savingsPerSquareFoot ?? 0, 2)} per sq.ft</span></> : "No smaller configured diameter"}</small>
                </div>
                <div className={`flooring-summary-card flooring-summary-card--percentage${getSavingsTone(result.gfrpLowerDiameter?.savingsAmount)}`}>
                  <span>Lower-dia savings percentage</span>
                  <strong>{result.gfrpLowerDiameter ? formatSignedPercentage(result.gfrpLowerDiameter.savingsPercentage ?? 0) : "Not available"}</strong>
                </div>
                {result.gfrp.co2SavingsKg !== undefined ? (
                  <>
                    <div className={`flooring-summary-card flooring-summary-card--environment${getSavingsTone(result.gfrp.co2SavingsKg)}`}>
                      <span>Same-dia CO₂ savings</span>
                      <strong>{formatCo2Savings(result.gfrp)}</strong>
                      <small>Verified factors · <span className="flooring-summary-percentage">{formatSignedPercentage(result.gfrp.co2SavingsPercentage ?? 0)}</span></small>
                    </div>
                    {result.gfrpLowerDiameter ? (
                      <div className={`flooring-summary-card flooring-summary-card--environment${getSavingsTone(result.gfrpLowerDiameter.co2SavingsKg)}`}>
                        <span>Lower-dia CO₂ savings</span>
                        <strong>{formatCo2Savings(result.gfrpLowerDiameter)}</strong>
                        <small>Verified factors · <span className="flooring-summary-percentage">{formatSignedPercentage(result.gfrpLowerDiameter.co2SavingsPercentage ?? 0)}</span></small>
                      </div>
                    ) : null}
                  </>
                ) : null}
              </div>

              <div className="flooring-table-section">
                <h3>Detailed Comparison</h3>
                {hasIllustrativeTensileLoad ? (
                  <p className="calculator-global-disclaimer">
                    GFRP tensile loads marked illustrative use a provisional 500 MPa assumption only when that diameter is blank in Sanity. This is not a verified product specification or engineering advice; client-approved Sanity values take precedence.
                  </p>
                ) : null}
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
                      <tr><th scope="row">Tensile load capacity</th><td>{formatTensileLoad(result.tmt.tensileLoadKN)}</td><td>{formatTensileLoad(result.gfrp.tensileLoadKN, result.gfrp.tensileLoadIsIllustrative)}</td><td>{result.gfrpLowerDiameter ? formatTensileLoad(result.gfrpLowerDiameter.tensileLoadKN, result.gfrpLowerDiameter.tensileLoadIsIllustrative) : "Not available"}</td></tr>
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
                      <tr className="flooring-savings-row flooring-savings-row--percentage"><th scope="row">Savings %</th><td>—</td><td className={isNegativeSavings(result.gfrp.savingsAmount) ? "flooring-negative-savings" : undefined}>{formatSignedPercentage(result.gfrp.savingsPercentage ?? 0)}</td><td className={isNegativeSavings(result.gfrpLowerDiameter?.savingsAmount) ? "flooring-negative-savings" : undefined}>{result.gfrpLowerDiameter ? formatSignedPercentage(result.gfrpLowerDiameter.savingsPercentage ?? 0) : "Not available"}</td></tr>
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
                <RequestFreeSample productName="GFRP Rebar" />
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

function FiberCalculator() {
  const [application, setApplication] = useState<FiberCalculatorInput["application"]>("plastering");
  const [basis, setBasis] = useState<"cementBags" | "concreteVolume">("cementBags");
  const [quantity, setQuantity] = useState("200");
  const input = application === "plastering"
    ? { application: "plastering", cementBags: Number(quantity) } as const
    : basis === "cementBags"
      ? { application: "concrete", basis: "cementBags", cementBags: Number(quantity) } as const
      : { application: "concrete", basis: "concreteVolume", concreteVolume: Number(quantity) } as const;
  const outcome = calculateProductQuantity(input);

  return (
    <div className="calculator-preview fiber-calculator">
      <div className="fiber-application-picker">
        <p>What is your application?</p>
        <div className="fiber-application-options" role="group" aria-label="Application">
          <button
            type="button"
            className={`fiber-application-option${application === "plastering" ? " is-active" : ""}`}
            onClick={() => { setApplication("plastering"); setBasis("cementBags"); }}
            aria-pressed={application === "plastering"}
          >
            <PaintRoller size={24} aria-hidden="true" />
            <span><strong>Plastering</strong><small>Fibre for plaster applications</small></span>
          </button>
          <button
            type="button"
            className={`fiber-application-option${application === "concrete" ? " is-active" : ""}`}
            onClick={() => setApplication("concrete")}
            aria-pressed={application === "concrete"}
          >
            <Building2 size={24} aria-hidden="true" />
            <span><strong>Concrete application</strong><small>Fibre for concrete applications</small></span>
          </button>
        </div>
      </div>

      {application === "concrete" && (
        <div className="fiber-basis-picker">
          <p>How would you like to calculate?</p>
          <div role="group" aria-label="Calculation basis">
            <button type="button" className={basis === "cementBags" ? "is-active" : ""} onClick={() => setBasis("cementBags")} aria-pressed={basis === "cementBags"}>Cement bags</button>
            <button type="button" className={basis === "concreteVolume" ? "is-active" : ""} onClick={() => setBasis("concreteVolume")} aria-pressed={basis === "concreteVolume"}>Concrete m³</button>
          </div>
        </div>
      )}

      <div className="fiber-quantity-input">
        <label htmlFor="fiber-quantity">{basis === "concreteVolume" && application === "concrete" ? "Concrete volume (m³)" : "Number of cement bags"}</label>
        <input
          id="fiber-quantity"
          type="number"
          min="0.01"
          max="100000"
          step="any"
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
        />
      </div>

      <div className="fiber-calculator-result" aria-live="polite">
        {outcome.success ? (
          <>
            <div className="fiber-selected-product">
              <strong>Suitable length {outcome.result.fiberLengthMm}mm</strong>
            </div>
            <div className="fiber-estimated-requirement">
              <h4>Estimated fibre requirement</h4>
              <strong>{formatFiberQuantity(outcome.result.amount)} kg</strong>
            </div>
          </>
        ) : (
          <p className="fiber-calculation-error" role="alert">{outcome.error}</p>
        )}
        <p className="fiber-calculator-disclaimer">
          Illustrative dosage preview only. Final application-specific dosage and fibre selection need to be configured.
        </p>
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
    : <FiberCalculator />;
}
