"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  MessageCircle,
} from "lucide-react";

import {
  calculateProductQuantity,
  type CalculatorInput,
  type CalculatorProduct,
  type RebarComparisonDelta,
  type CalculatorResult,
} from "@/lib/product-calculators";
import { siteConfig } from "@/lib/site-data";

const formatQuantity = (value: number) => new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 2,
}).format(value);
const formatWeight = (value: number) => new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
}).format(Number(value.toFixed(2)));
const formatINR = (value: number) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
}).format(value);
const formatPercentage = (value: number) => `${Math.abs(value).toFixed(1)}%`;

function formatCostDifference(delta: RebarComparisonDelta) {
  const label = delta.amount >= 0 ? "Save" : "Extra cost";
  return `${label} ${formatINR(Math.abs(delta.amount))} (${formatPercentage(delta.percentage)})`;
}

function createWhatsAppMessage(product: CalculatorProduct, result: CalculatorResult) {
  const fiberComparisonDetails = result.cost !== undefined
    && result.referenceCost !== undefined
    && result.savings !== undefined
    && result.savingsAmount !== undefined
    && result.referenceName
    ? ` Illustrative estimate: ${formatINR(result.cost)}. Illustrative comparison against ${result.referenceName}: ${formatINR(result.referenceCost)}. Indicative difference: ${result.savings}% (${result.savingsAmount >= 0 ? "indicative savings" : "indicative extra cost"}: ${formatINR(Math.abs(result.savingsAmount))}).`
    : "";
  const resultDetails = result.rebarComparison
    ? `Estimated running length: ${formatQuantity(result.amount)} m. At ${result.rebarComparison.diameterMm} mm, estimated GFRP total: ${formatINR(result.rebarComparison.gfrp.totalIncludingGst)}; conventional steel total: ${formatINR(result.rebarComparison.steel.totalIncludingGst)}. Estimated material cost difference: ${formatCostDifference(result.rebarComparison.costSavings)}. Estimated weight reduction: ${formatWeight(result.rebarComparison.weightReduction.amount)} kg (${formatPercentage(result.rebarComparison.weightReduction.percentage)}).`
    : `Illustrative calculated requirement: ${formatQuantity(result.amount)} ${result.unit}.${fiberComparisonDetails}`;

  return `Hi Everspan, I used the ${product.name} calculator on your website. Inputs: ${result.inputSummary}. ${resultDetails} Please confirm current pricing, specifications, dosage and project requirements.`;
}

export function ProductCalculator({ product }: { product: CalculatorProduct }) {
  const [plotArea, setPlotArea] = useState("10000");
  const [plotAreaUnit, setPlotAreaUnit] = useState<"sqft" | "sqm">("sqft");
  const [gridSpacingMm, setGridSpacingMm] = useState("150");
  const [rebarDiameterMm, setRebarDiameterMm] = useState<6 | 8>(8);
  const [fiberType, setFiberType] = useState<"glass" | "pp">("glass");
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

    let input: CalculatorInput;
    switch (product.id) {
      case "rebar":
        input = {
          productId: "rebar",
          plotArea: Number(plotArea),
          plotAreaUnit,
          gridSpacingMm: Number(gridSpacingMm),
          diameterMm: rebarDiameterMm,
        };
        break;
      case "fiber":
        input = { productId: "fiber", fiberType, dosage: Number(dosage), volume: Number(volume) };
        break;
    }

    const outcome = calculateProductQuantity(input);
    if (!outcome.success) {
      setResult(null);
      setCalculationError(outcome.error);
      return;
    }

    setCalculationError(null);
    setResult(outcome.result);
  };

  const whatsappMessage = result
    ? createWhatsAppMessage(product, result)
    : "";
  const whatsappHref = result
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : undefined;
  const contactHref = `/contact?product=${product.id}&request=sample`;
  const contactLabel = "Request a free sample";

  return (
    <div className="calculator-preview">
      <div className="calculator-preview-head">
        <div className="calculator-icon"><Calculator size={20} /></div>
        <div>
          <span>PROJECT INPUTS</span>
          <strong>{product.id === "rebar" ? "Quantity & cost comparison" : "Quantity preview"}</strong>
        </div>
        <span className="preview-status">{product.id === "rebar" ? "REFERENCE" : "DEMO"}</span>
      </div>

      <div className={`calculator-layout${product.id === "rebar" ? " calculator-layout--rebar" : ""}`}>
        <form onSubmit={calculate} className={`calculator-form${product.id === "rebar" ? " calculator-form--rebar" : ""}`}>
          {product.id === "rebar" && (
            <>
              <div className="calculator-input-group">
                <label htmlFor="rebar-area">Plot area</label>
                <div className="calculator-area-input">
                  <input id="rebar-area" type="number" min="1" max="100000000" step="any" required value={plotArea} onChange={(event) => { setPlotArea(event.target.value); clearCalculation(); }} />
                  <select aria-label="Plot area unit" value={plotAreaUnit} onChange={(event) => { setPlotAreaUnit(event.target.value === "sqm" ? "sqm" : "sqft"); clearCalculation(); }}>
                    <option value="sqft">sq ft</option>
                    <option value="sqm">m²</option>
                  </select>
                </div>
              </div>
              <div className="calculator-input-group">
                <label htmlFor="rebar-spacing">Grid spacing (mm)</label>
                <input id="rebar-spacing" type="number" min="25" max="2000" step="1" required value={gridSpacingMm} onChange={(event) => { setGridSpacingMm(event.target.value); clearCalculation(); }} />
              </div>
              <div className="calculator-input-group">
                <label htmlFor="rebar-diameter">Bar diameter</label>
                <select id="rebar-diameter" value={rebarDiameterMm} onChange={(event) => { setRebarDiameterMm(event.target.value === "6" ? 6 : 8); clearCalculation(); }}>
                  <option value={6}>6 mm</option>
                  <option value={8}>8 mm</option>
                </select>
              </div>
              <p className="calculator-input-note">Uses average reference rates. Assumes equal spacing both ways and one layer; excludes wastage, laps and cutting allowance.</p>
            </>
          )}

          {product.id === "fiber" && (
            <>
              <div className="calculator-input-group">
                <label htmlFor="fiber-type">Fibre type</label>
                <select id="fiber-type" value={fiberType} onChange={(event) => { setFiberType(event.target.value as "glass" | "pp"); clearCalculation(); }}>
                  <option value="glass">AR glass fibre</option>
                  <option value="pp">Polypropylene fibre</option>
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
            </>
          )}

          <button type="submit" className="button button--primary calculator-submit">
            Calculate estimate <ArrowRight size={16} />
          </button>
        </form>

        <div className="calculator-output">
          {calculationError ? <p className="calculator-global-disclaimer" role="alert">{calculationError}</p> : null}
          {result ? (
            <div className="calculator-results" aria-live="polite">
              {result.rebarComparison ? (
                <>
                  <div className="calculator-quantity-result">
                    <span>ESTIMATED TOTAL RUNNING METRES · BOTH DIRECTIONS · SINGLE LAYER</span>
                    <strong>{formatQuantity(result.amount)} m</strong>
                    <small>{result.inputSummary}</small>
                  </div>
                  <div className="rebar-difference-grid">
                    <div>
                      <span>Estimated material cost reduction</span>
                      <strong>{formatCostDifference(result.rebarComparison.costSavings)}</strong>
                      <small>GFRP vs steel · includes GST</small>
                    </div>
                    <div>
                      <span>Estimated weight reduction</span>
                      <strong>{formatWeight(result.rebarComparison.weightReduction.amount)} kg ({formatPercentage(result.rebarComparison.weightReduction.percentage)})</strong>
                      <small>Same diameter and running length</small>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="calculator-quantity-result">
                    <span>ILLUSTRATIVE MATERIAL REQUIREMENT</span>
                    <strong>{formatQuantity(result.amount)} {result.unit}</strong>
                    <small>{result.inputSummary}</small>
                  </div>
                  {result.cost !== undefined && result.referenceCost !== undefined && result.savings !== undefined && result.savingsAmount !== undefined && result.referenceName ? (
                    <>
                      <div className="calculator-result-metrics">
                        <div className="calculator-result-cost">
                          <span>ILLUSTRATIVE ESTIMATED COST</span>
                          <strong>{formatINR(result.cost)}</strong>
                          <small>Demo rate only</small>
                        </div>
                        <div className="calculator-result-savings">
                          <span>INDICATIVE DIFFERENCE</span>
                          <strong>{result.savings >= 0 ? `${result.savings}%` : `${Math.abs(result.savings)}% higher`}</strong>
                          <small>Versus illustrative reference</small>
                        </div>
                        <div className="calculator-result-amount">
                          <span>{result.savingsAmount >= 0 ? "INDICATIVE COST SAVED" : "INDICATIVE EXTRA COST"}</span>
                          <strong>{formatINR(Math.abs(result.savingsAmount))}</strong>
                          <small>Illustrative difference only</small>
                        </div>
                      </div>
                      <div className="calculator-reference-line">Compared with <strong>{result.referenceName}</strong>: {formatINR(result.referenceCost)} (illustrative benchmark)</div>
                    </>
                  ) : null}
                </>
              )}
              <div className="calculator-result-actions">
                <Link className="button button--primary" href={contactHref}>
                  {contactLabel} <ArrowRight size={16} />
                </Link>
                <a className="button button--whatsapp-estimate" href={whatsappHref} target="_blank" rel="noreferrer">
                  <MessageCircle size={17} /> Discuss this estimate <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          ) : (
            <div className="calculator-empty-state">
              <span>{product.id === "rebar" ? "Enter the plot area, grid spacing and bar diameter to compare average GFRP and steel estimates." : "Enter project details and calculate to see your estimate."}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
