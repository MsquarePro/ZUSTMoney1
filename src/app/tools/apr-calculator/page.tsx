"use client";

import { useState, useMemo } from "react";
import { formatINR } from "@/utils/format";
import ResultCard from "@/components/tools/ResultCard";
import SliderInput from "@/components/tools/SliderInput";

export default function AprCalculatorPage() {
  const [amount, setAmount] = useState(500000);
  const [nominalRate, setNominalRate] = useState(12);
  const [tenure, setTenure] = useState(36);
  const [processingFee, setProcessingFee] = useState(1);
  const [otherCharges, setOtherCharges] = useState(2000);

  const { emi, totalCost, apr, totalInterest } = useMemo(() => {
    const r = nominalRate / 100 / 12;
    const n = tenure;
    const emi = r === 0 ? amount / n : (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const fees = amount * processingFee / 100 + otherCharges;
    const netAmount = amount - fees; // actual amount received
    const totalCost = emi * n;
    const totalInterest = totalCost - amount;

    // Solve APR via bisection (monthly)
    let lo = 0, hi = 1;
    for (let iter = 0; iter < 200; iter++) {
      const mid = (lo + hi) / 2;
      const pv = mid === 0 ? emi * n : emi * (1 - Math.pow(1 + mid, -n)) / mid;
      if (pv > netAmount) lo = mid; else hi = mid;
    }
    const aprMonthly = (lo + hi) / 2;
    const apr = aprMonthly * 12 * 100;

    return { emi: Math.round(emi), totalCost: Math.round(totalCost), apr: apr.toFixed(2), totalInterest: Math.round(totalInterest) };
  }, [amount, nominalRate, tenure, processingFee, otherCharges]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">APR Calculator</h1>
        <p className="text-slate-400 text-sm">Calculate the Annual Percentage Rate including all fees — the true cost of borrowing.</p>
      </div>

      <div className="gradient-border-card p-6 space-y-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <SliderInput label="Loan Amount" value={amount} min={50000} max={5000000} step={50000}
          display={formatINR(amount)} onChange={setAmount} />
        <SliderInput label="Nominal Rate (% p.a.)" value={nominalRate} min={6} max={36} step={0.25}
          display={`${nominalRate.toFixed(2)}%`} onChange={setNominalRate} minLabel="6%" maxLabel="36%" />
        <SliderInput label="Tenure (months)" value={tenure} min={6} max={120} step={6}
          display={`${tenure} mo`} onChange={setTenure} />
        <SliderInput label="Processing Fee (%)" value={processingFee} min={0} max={5} step={0.1}
          display={`${processingFee.toFixed(1)}%`} onChange={setProcessingFee} minLabel="0%" maxLabel="5%" />
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Other Charges (₹)</label>
          <input type="number" value={otherCharges} onChange={(e) => setOtherCharges(Number(e.target.value))}
            className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#145693] transition-colors" />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ResultCard label="APR (True Cost)" value={`${apr}%`} highlight />
        <ResultCard label="Nominal Rate" value={`${nominalRate}%`} />
        <ResultCard label="Monthly EMI" value={formatINR(emi)} />
        <ResultCard label="Total Interest + Fees" value={formatINR(totalInterest + Math.round(amount * processingFee / 100) + otherCharges)} />
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <p className="text-sm font-semibold text-amber-800 mb-1">What is APR?</p>
        <p className="text-sm text-amber-700">APR (Annual Percentage Rate) reflects the true annual cost including interest plus all fees. RBI mandates lenders to disclose APR. Always compare loans by APR, not just the stated interest rate.</p>
      </div>
    </div>
  );
}


