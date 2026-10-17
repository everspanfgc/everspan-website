"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  CircleDollarSign,
  MessageCircle,
} from "lucide-react";

import type { CalculatorProduct } from "@/lib/product-calculators";
import { siteConfig } from "@/lib/site-data";

type CalculationResult = {
  cost: number;
  referenceCost: number;
  savings: number;
  savingsAmount: number;
  inputSummary: string;
  referenceName: string;
};

const formatINR = (value: number) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
}).format(value);

export function ProductCalculator({ product }: { product: CalculatorProduct }) {
  const [diameter, setDiameter] = useState(12);
  const [length, setLength] = useState(6);
  const [quantity, setQuantity] = useState(400);
  const [profileType, setProfileType] = useState("medium");
  const [fiberType, setFiberType] = useState("glass");
  const [volume, setVolume] = useState(30);
  const [dosage, setDosage] = useState(1);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const calculate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let cost = 0;
    let referenceCost = 0;
    let inputSummary = "";

    if (product.id === "rebar") {
      const rates: Record<number, { everspan: number; reference: number }> = {
        8: { everspan: 12, reference: 16 },
        10: { everspan: 17, reference: 22 },
        12: { everspan: 23, reference: 30 },
        16: { everspan: 34, reference: 44 },
        20: { everspan: 45, reference: 58 },
      };
      cost = rates[diameter].everspan * length * quantity;
      referenceCost = rates[diameter].reference * length * quantity;
      inputSummary = `${diameter} mm diameter, ${length} m per bar, ${quantity} bars`;
    } else if (product.id === "profiles") {
      const rates: Record<string, { everspan: number; reference: number; label: string }> = {
        light: { everspan: 150, reference: 190, label: "Light section" },
        medium: { everspan: 235, reference: 300, label: "Medium section" },
        heavy: { everspan: 340, reference: 425, label: "Heavy section" },
      };
      cost = rates[profileType].everspan * length * quantity;
      referenceCost = rates[profileType].reference * length * quantity;
      inputSummary = `${rates[profileType].label}, ${length} m per piece, ${quantity} pieces`;
    } else if (product.id === "fiber") {
      const rates: Record<string, { everspan: number; reference: number; label: string }> = {
        glass: { everspan: 235, reference: 285, label: "AR glass fibre" },
        pp: { everspan: 110, reference: 140, label: "PP fibre" },
      };
      cost = rates[fiberType].everspan * dosage * volume;
      referenceCost = rates[fiberType].reference * dosage * volume;
      inputSummary = `${rates[fiberType].label}, ${dosage} kg/m³ dosage, ${volume} m³ concrete`;
    } else {
      const rates: Record<number, { everspan: number; reference: number }> = {
        8: { everspan: 16, reference: 21 },
        10: { everspan: 22, reference: 28 },
        12: { everspan: 30, reference: 39 },
        16: { everspan: 43, reference: 55 },
        20: { everspan: 56, reference: 70 },
      };
      // A provisional fabrication allowance is included in these illustrative bent-element rates.
      cost = rates[diameter].everspan * length * quantity;
      referenceCost = rates[diameter].reference * length * quantity;
      inputSummary = `${diameter} mm diameter, ${length} m per element, ${quantity} elements`;
    }

    const roundedCost = Math.round(cost);
    const roundedReferenceCost = Math.round(referenceCost);
    const savingsAmount = roundedReferenceCost - roundedCost;
    const savings = roundedReferenceCost > 0
      ? Math.round((savingsAmount / roundedReferenceCost) * 100)
      : 0;
    const referenceName = product.id === "fiber" && fiberType === "pp"
      ? "conventional polypropylene concrete fibre benchmark"
      : product.referenceName;
    setResult({ cost: roundedCost, referenceCost: roundedReferenceCost, savings, savingsAmount, inputSummary, referenceName });
  };

  const productTitle = product.name;
  const amountLabel = result && result.savingsAmount >= 0 ? "indicative savings" : "indicative extra cost";
  const whatsappMessage = result
    ? `Hi Everspan, I used the ${productTitle} calculator on your website. Inputs: ${result.inputSummary}. Illustrative ${productTitle} estimate: ${formatINR(result.cost)}. Illustrative comparison against ${result.referenceName}: ${formatINR(result.referenceCost)}. Indicative difference: ${result.savings}% (${amountLabel}: ${formatINR(Math.abs(result.savingsAmount))}). These are preview calculations; please confirm actual pricing, specifications and availability.`
    : "";
  const whatsappHref = result
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : undefined;

  return (
    <div className="calculator-preview">
      <div className="calculator-preview-head">
        <div className="calculator-icon"><Calculator size={20} /></div>
        <div>
          <span>EV TOOL · DEMO CALCULATION</span>
          <strong>{product.name}</strong>
        </div>
        <span className="preview-status">DEMO</span>
      </div>

      <form onSubmit={calculate} className="calculator-form">
        {product.id === "rebar" && (
          <>
            <div className="calculator-input-group">
              <label htmlFor="rebar-diameter">Bar diameter</label>
              <select id="rebar-diameter" value={diameter} onChange={(e) => { setDiameter(Number(e.target.value)); setResult(null); }}>
                {[8, 10, 12, 16, 20].map((d) => <option key={d} value={d}>{d} mm</option>)}
              </select>
            </div>
            <div className="calculator-input-grid">
              <div className="calculator-input-group">
                <label htmlFor="rebar-length">Length per bar (m)</label>
                <input id="rebar-length" type="number" min="0.5" max="100" step="0.5" required value={length} onChange={(e) => { setLength(Number(e.target.value)); setResult(null); }} />
              </div>
              <div className="calculator-input-group">
                <label htmlFor="rebar-quantity">Number of bars</label>
                <input id="rebar-quantity" type="number" min="1" max="100000" step="1" required value={quantity} onChange={(e) => { setQuantity(Number(e.target.value)); setResult(null); }} />
              </div>
            </div>
          </>
        )}

        {product.id === "profiles" && (
          <>
            <div className="calculator-input-group">
              <label htmlFor="profile-type">Profile size class</label>
              <select id="profile-type" value={profileType} onChange={(e) => { setProfileType(e.target.value); setResult(null); }}>
                <option value="light">Light section</option>
                <option value="medium">Medium section</option>
                <option value="heavy">Heavy section</option>
              </select>
            </div>
            <div className="calculator-input-grid">
              <div className="calculator-input-group">
                <label htmlFor="profile-length">Length per piece (m)</label>
                <input id="profile-length" type="number" min="0.5" max="100" step="0.5" required value={length} onChange={(e) => { setLength(Number(e.target.value)); setResult(null); }} />
              </div>
              <div className="calculator-input-group">
                <label htmlFor="profile-quantity">Number of pieces</label>
                <input id="profile-quantity" type="number" min="1" max="100000" step="1" required value={quantity} onChange={(e) => { setQuantity(Number(e.target.value)); setResult(null); }} />
              </div>
            </div>
          </>
        )}

        {product.id === "fiber" && (
          <>
            <div className="calculator-input-group">
              <label htmlFor="fiber-type">Fibre type</label>
              <select id="fiber-type" value={fiberType} onChange={(e) => { setFiberType(e.target.value); setResult(null); }}>
                <option value="glass">AR glass fibre</option>
                <option value="pp">Polypropylene (PP) fibre</option>
              </select>
            </div>
            <div className="calculator-input-grid">
              <div className="calculator-input-group">
                <label htmlFor="fiber-dosage">Dosage (kg/m³)</label>
                <input id="fiber-dosage" type="number" min="0.1" max="100" step="0.1" required value={dosage} onChange={(e) => { setDosage(Number(e.target.value)); setResult(null); }} />
              </div>
              <div className="calculator-input-group">
                <label htmlFor="fiber-volume">Concrete volume (m³)</label>
                <input id="fiber-volume" type="number" min="0.1" max="100000" step="0.1" required value={volume} onChange={(e) => { setVolume(Number(e.target.value)); setResult(null); }} />
              </div>
            </div>
          </>
        )}

        {product.id === "bent" && (
          <>
            <div className="calculator-input-group">
              <label htmlFor="bent-diameter">Bar diameter</label>
              <select id="bent-diameter" value={diameter} onChange={(e) => { setDiameter(Number(e.target.value)); setResult(null); }}>
                {[8, 10, 12, 16, 20].map((d) => <option key={d} value={d}>{d} mm</option>)}
              </select>
            </div>
            <div className="calculator-input-grid">
              <div className="calculator-input-group">
                <label htmlFor="bent-length">Length per element (m)</label>
                <input id="bent-length" type="number" min="0.2" max="100" step="0.1" required value={length} onChange={(e) => { setLength(Number(e.target.value)); setResult(null); }} />
              </div>
              <div className="calculator-input-group">
                <label htmlFor="bent-quantity">Number of elements</label>
                <input id="bent-quantity" type="number" min="1" max="100000" step="1" required value={quantity} onChange={(e) => { setQuantity(Number(e.target.value)); setResult(null); }} />
              </div>
            </div>
          </>
        )}

        <button type="submit" className="button button--primary calculator-submit">
          Calculate estimate <ArrowRight size={16} />
        </button>
      </form>

      {result ? (
        <div className="calculator-results" aria-live="polite">
          <div className="calculator-result-metrics">
            <div className="calculator-result-cost">
              <span>ILLUSTRATIVE {product.name.toUpperCase()} COST</span>
              <strong>{formatINR(result.cost)}</strong>
              <small>Demo rate only</small>
            </div>
            <div className="calculator-result-savings">
              <span>INDICATIVE DIFFERENCE</span>
              <strong>{result.savings >= 0 ? `${result.savings}%` : `${Math.abs(result.savings)}% higher`}</strong>
              <small>Versus the reference product</small>
            </div>
            <div className="calculator-result-amount">
              <span>{result.savingsAmount >= 0 ? "INDICATIVE COST SAVED" : "INDICATIVE EXTRA COST"}</span>
              <strong>{formatINR(Math.abs(result.savingsAmount))}</strong>
              <small>Illustrative difference only</small>
            </div>
          </div>
          <div className="calculator-reference-line">Compared with <strong>{result.referenceName}</strong>: {formatINR(result.referenceCost)} (illustrative benchmark)</div>
          <a className="button button--whatsapp-estimate" href={whatsappHref} target="_blank" rel="noreferrer">
            <MessageCircle size={17} /> Discuss this estimate on WhatsApp <ArrowUpRight size={16} />
          </a>
        </div>
      ) : (
        <div className="calculator-empty-state">
          <CircleDollarSign size={19} />
          <span>Enter your project details, then calculate to see an illustrative estimate and WhatsApp enquiry option.</span>
        </div>
      )}
    </div>
  );
}
