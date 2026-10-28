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

import type { CalculatorProduct } from "@/lib/product-calculators";
import { siteConfig } from "@/lib/site-data";

type CalculationResult = {
  amount: number;
  unit: string;
  inputSummary: string;
  cost?: number;
  referenceCost?: number;
  savings?: number;
  savingsAmount?: number;
  referenceName?: string;
};

const rebarDiameters = [8, 10, 12, 16, 20];
const rebarDemoRates: Record<number, { everspan: number; reference: number }> = {
  8: { everspan: 12, reference: 16 },
  10: { everspan: 17, reference: 22 },
  12: { everspan: 23, reference: 30 },
  16: { everspan: 34, reference: 44 },
  20: { everspan: 45, reference: 58 },
};
const fiberDemoRates = {
  glass: { everspan: 235, reference: 285, label: "AR glass fibre" },
  pp: { everspan: 110, reference: 140, label: "polypropylene fibre" },
};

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
  const [fiberType, setFiberType] = useState<keyof typeof fiberDemoRates>("glass");
  const [dosage, setDosage] = useState("");
  const [volume, setVolume] = useState("");
  const [dosageUnit, setDosageUnit] = useState("");
  const [result, setResult] = useState<CalculationResult | null>(null);

  const calculate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (product.id === "rebar") {
      const rates = rebarDemoRates[diameter];
      const cost = rates ? Math.round(rates.everspan * length * quantity) : undefined;
      const referenceCost = rates ? Math.round(rates.reference * length * quantity) : undefined;
      const savingsAmount = cost !== undefined && referenceCost !== undefined ? referenceCost - cost : undefined;
      setResult({
        amount: length * quantity,
        unit: "m total length",
        inputSummary: `${diameter} mm diameter, ${length} m per bar, ${quantity} bars`,
        ...(cost !== undefined && referenceCost !== undefined && savingsAmount !== undefined ? {
          cost,
          referenceCost,
          savingsAmount,
          savings: Math.round((savingsAmount / referenceCost) * 100),
          referenceName: "standard steel reinforcement bars",
        } : {}),
      });
      return;
    }

    const enteredDosage = Number(dosage);
    const enteredVolume = Number(volume);
    const unit = product.id === "fiber" ? "kg" : dosageUnit.trim();
    if (!unit) return;
    const inputUnit = product.id === "fiber" ? "kg/m³" : `${unit}/m³`;
    const amount = enteredDosage * enteredVolume;
    const fiberRates = product.id === "fiber" ? fiberDemoRates[fiberType] : undefined;
    const fiberCost = fiberRates ? Math.round(fiberRates.everspan * amount) : undefined;
    const fiberReferenceCost = fiberRates ? Math.round(fiberRates.reference * amount) : undefined;
    const fiberSavingsAmount = fiberCost !== undefined && fiberReferenceCost !== undefined
      ? fiberReferenceCost - fiberCost
      : undefined;

    setResult({
      amount,
      unit,
      inputSummary: `${product.id === "fiber" ? `${fiberRates?.label}, ` : ""}${enteredDosage} ${inputUnit} dosage, ${enteredVolume} m³ concrete`,
      ...(fiberCost !== undefined && fiberReferenceCost !== undefined && fiberSavingsAmount !== undefined ? {
        cost: fiberCost,
        referenceCost: fiberReferenceCost,
        savingsAmount: fiberSavingsAmount,
        savings: Math.round((fiberSavingsAmount / fiberReferenceCost) * 100),
        referenceName: fiberType === "pp"
          ? "conventional polypropylene concrete fibre benchmark"
          : "conventional concrete reinforcement fibre",
      } : {}),
    });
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
        {product.id === "rebar" && (
          <>
            <div className="calculator-input-group">
              <label htmlFor="rebar-diameter">Bar diameter</label>
              <select id="rebar-diameter" value={diameter} onChange={(event) => { setDiameter(Number(event.target.value)); setResult(null); }}>
                {rebarDiameters.map((value) => <option key={value} value={value}>{value} mm</option>)}
              </select>
            </div>
            <div className="calculator-input-group">
              <label htmlFor="rebar-length">Length per bar (m)</label>
              <input id="rebar-length" type="number" min="0.5" max="100" step="0.5" required value={length} onChange={(event) => { setLength(Number(event.target.value)); setResult(null); }} />
            </div>
            <div className="calculator-input-group">
              <label htmlFor="rebar-quantity">Number of bars</label>
              <input id="rebar-quantity" type="number" min="1" max="100000" step="1" required value={quantity} onChange={(event) => { setQuantity(Number(event.target.value)); setResult(null); }} />
            </div>
          </>
        )}

        {product.id === "fiber" && (
          <>
            <div className="calculator-input-group">
              <label htmlFor="fiber-type">Fibre type</label>
              <select id="fiber-type" value={fiberType} onChange={(event) => { setFiberType(event.target.value as keyof typeof fiberDemoRates); setResult(null); }}>
                <option value="glass">AR glass fibre</option>
                <option value="pp">Polypropylene fibre</option>
              </select>
            </div>
            <div className="calculator-input-group">
              <label htmlFor="fiber-dosage">Project dosage (kg/m³)</label>
              <input id="fiber-dosage" type="number" min="0.01" max="100" step="0.01" required value={dosage} onChange={(event) => { setDosage(event.target.value); setResult(null); }} />
            </div>
            <div className="calculator-input-group">
              <label htmlFor="fiber-volume">Concrete volume (m³)</label>
              <input id="fiber-volume" type="number" min="0.01" max="100000" step="0.01" required value={volume} onChange={(event) => { setVolume(event.target.value); setResult(null); }} />
            </div>
          </>
        )}

        {product.id === "admixture" && (
          <>
            <div className="calculator-input-group">
              <label htmlFor="admixture-dosage">Dosage per m³</label>
              <input id="admixture-dosage" type="number" min="0.01" max="100000" step="0.01" required value={dosage} onChange={(event) => { setDosage(event.target.value); setResult(null); }} />
            </div>
            <div className="calculator-input-group">
              <label htmlFor="admixture-unit">Dosage unit</label>
              <input id="admixture-unit" type="text" required pattern=".*\S.*" title="Enter the dosage unit specified by product guidance." maxLength={12} placeholder="Use product guidance" value={dosageUnit} onChange={(event) => { setDosageUnit(event.target.value); setResult(null); }} />
            </div>
            <div className="calculator-input-group">
              <label htmlFor="admixture-volume">Concrete volume (m³)</label>
              <input id="admixture-volume" type="number" min="0.01" max="100000" step="0.01" required value={volume} onChange={(event) => { setVolume(event.target.value); setResult(null); }} />
            </div>
          </>
        )}

        <button type="submit" className="button button--primary calculator-submit">
          Calculate estimate <ArrowRight size={16} />
        </button>
      </form>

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
            <Link className="button button--primary" href={`/contact?product=${product.id}&request=sample`}>
              Request a free sample <ArrowRight size={16} />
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
    </div>
  );
}
