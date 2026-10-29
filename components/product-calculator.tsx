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
  type CalculatorResult,
} from "@/lib/product-calculators";
import { siteConfig } from "@/lib/site-data";

const rebarDiameters = [8, 10, 12, 16, 20];

const formatQuantity = (value: number) => new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 2,
}).format(value);
const formatINR = (value: number) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
}).format(value);

export function ProductCalculator({ product }: { product: CalculatorProduct }) {
  const [diameter, setDiameter] = useState(12);
  const [length, setLength] = useState(6);
  const [quantity, setQuantity] = useState(400);
  const [profileLength, setProfileLength] = useState("");
  const [profilePieces, setProfilePieces] = useState("");
  const [assemblies, setAssemblies] = useState("");
  const [elementsPerAssembly, setElementsPerAssembly] = useState("");
  const [fiberType, setFiberType] = useState<"glass" | "pp">("glass");
  const [dosage, setDosage] = useState("");
  const [volume, setVolume] = useState("");
  const [dosageUnit, setDosageUnit] = useState("");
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
        input = { productId: "rebar", diameter, length, quantity };
        break;
      case "fiber":
        input = { productId: "fiber", fiberType, dosage: Number(dosage), volume: Number(volume) };
        break;
      case "admixture":
        input = { productId: "admixture", dosage: Number(dosage), unit: dosageUnit, volume: Number(volume) };
        break;
      case "profile":
        input = { productId: "profile", length: Number(profileLength), pieces: Number(profilePieces) };
        break;
      case "bent-elements":
        input = {
          productId: "bent-elements",
          assemblies: Number(assemblies),
          elementsPerAssembly: Number(elementsPerAssembly),
        };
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

  const amountLabel = result && result.savingsAmount !== undefined && result.savingsAmount >= 0
    ? "indicative savings"
    : "indicative extra cost";
  const whatsappMessage = result
    ? `Hi Everspan, I used the ${product.name} calculator on your website. Inputs: ${result.inputSummary}. Illustrative calculated requirement: ${formatQuantity(result.amount)} ${result.unit}.${result.cost !== undefined && result.referenceCost !== undefined && result.savings !== undefined && result.savingsAmount !== undefined && result.referenceName ? ` Illustrative estimate: ${formatINR(result.cost)}. Illustrative comparison against ${result.referenceName}: ${formatINR(result.referenceCost)}. Indicative difference: ${result.savings}% (${amountLabel}: ${formatINR(Math.abs(result.savingsAmount))}).` : ""} Please confirm actual pricing, specifications, dosage and project requirements.`
    : "";
  const whatsappHref = result
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : undefined;
  const sampleRequest = product.id !== "profile" && product.id !== "bent-elements";
  const contactHref = `/contact?product=${product.id}${sampleRequest ? "&request=sample" : ""}`;
  const contactLabel = sampleRequest ? "Request a free sample" : "Ask about this product";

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

      <form onSubmit={calculate} className="calculator-form">
        {product.id === "profile" && (
          <>
            <div className="calculator-input-group">
              <label htmlFor="profile-length">Length per profile (m)</label>
              <input id="profile-length" type="number" min="0.01" step="any" required value={profileLength} onChange={(event) => { setProfileLength(event.target.value); clearCalculation(); }} />
            </div>
            <div className="calculator-input-group">
              <label htmlFor="profile-pieces">Number of profiles</label>
              <input id="profile-pieces" type="number" min="1" step="1" required value={profilePieces} onChange={(event) => { setProfilePieces(event.target.value); clearCalculation(); }} />
            </div>
          </>
        )}

        {product.id === "bent-elements" && (
          <>
            <div className="calculator-input-group">
              <label htmlFor="bent-assemblies">Number of assemblies</label>
              <input id="bent-assemblies" type="number" min="1" step="1" required value={assemblies} onChange={(event) => { setAssemblies(event.target.value); clearCalculation(); }} />
            </div>
            <div className="calculator-input-group">
              <label htmlFor="bent-elements-per-assembly">Bent elements per assembly</label>
              <input id="bent-elements-per-assembly" type="number" min="1" step="1" required value={elementsPerAssembly} onChange={(event) => { setElementsPerAssembly(event.target.value); clearCalculation(); }} />
            </div>
          </>
        )}

        {product.id === "rebar" && (
          <>
            <div className="calculator-input-group">
              <label htmlFor="rebar-diameter">Bar diameter</label>
              <select id="rebar-diameter" value={diameter} onChange={(event) => { setDiameter(Number(event.target.value)); clearCalculation(); }}>
                {rebarDiameters.map((value) => <option key={value} value={value}>{value} mm</option>)}
              </select>
            </div>
            <div className="calculator-input-group">
              <label htmlFor="rebar-length">Length per bar (m)</label>
              <input id="rebar-length" type="number" min="0.5" max="100" step="0.5" required value={length} onChange={(event) => { setLength(Number(event.target.value)); clearCalculation(); }} />
            </div>
            <div className="calculator-input-group">
              <label htmlFor="rebar-quantity">Number of bars</label>
              <input id="rebar-quantity" type="number" min="1" max="100000" step="1" required value={quantity} onChange={(event) => { setQuantity(Number(event.target.value)); clearCalculation(); }} />
            </div>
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

        {product.id === "admixture" && (
          <>
            <div className="calculator-input-group">
              <label htmlFor="admixture-dosage">Dosage per m³</label>
              <input id="admixture-dosage" type="number" min="0.01" max="100000" step="0.01" required value={dosage} onChange={(event) => { setDosage(event.target.value); clearCalculation(); }} />
            </div>
            <div className="calculator-input-group">
              <label htmlFor="admixture-unit">Dosage unit</label>
              <input id="admixture-unit" type="text" required pattern=".*\S.*" title="Enter the dosage unit specified by product guidance." maxLength={12} placeholder="Use product guidance" value={dosageUnit} onChange={(event) => { setDosageUnit(event.target.value); clearCalculation(); }} />
            </div>
            <div className="calculator-input-group">
              <label htmlFor="admixture-volume">Concrete volume (m³)</label>
              <input id="admixture-volume" type="number" min="0.01" max="100000" step="0.01" required value={volume} onChange={(event) => { setVolume(event.target.value); clearCalculation(); }} />
            </div>
          </>
        )}

        <button type="submit" className="button button--primary calculator-submit">
          Calculate estimate <ArrowRight size={16} />
        </button>
      </form>

      {calculationError ? <p className="calculator-global-disclaimer" role="alert">{calculationError}</p> : null}

      {result ? (
        <div className="calculator-results" aria-live="polite">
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
          <span>Enter project details to see an illustrative quantity preview.</span>
        </div>
      )}
      {(product.id === "profile" || product.id === "bent-elements") && (
        <p className="calculator-global-disclaimer">
          This quantity estimator does not calculate structural sizing, load capacity, material strength, bend allowance, pricing or engineering suitability.
        </p>
      )}
    </div>
  );
}
