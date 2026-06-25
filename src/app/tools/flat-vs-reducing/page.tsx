"use client";

import { useState, useMemo } from "react";
import { formatINR } from "@/utils/format";
import ResultCard from "@/components/tools/ResultCard";
import SliderInput from "@/components/tools/SliderInput";

export default function FlatVsReducingPage() {
  const [amount, setAmount] = useState(500000);
  const [flatRate, setFlatRate] = useState(12);
  const [tenure, setTenure] = useState(36);

  const { flatEmi, reducingEmi, flatTotal, reducingTotal, reducingRate, flatInterest, reducingInterest } = useMemo(() => {
    const n = tenure;
    // Flat rate
    const flatInterest = amount * flatRate / 100 * n / 12;
    const flatTotal = amount + flatInterest;
    const flatEmi = flatTotal / n;

    // Equivalent reducing rate — solve iteratively
    let lo = flatRate / 2, hi = flatRate * 3;
    for (let i = 0; i < 100; i++) {
      const mid = (lo + hi) / 2;
      const r = mid / 100 / 12;
      const emi = (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      if (Math.abs(emi - flatEmi) < 0.01) { lo = mid; break; }
      if (emi < flatEmi) lo = mid; else hi = mid;
    }
    const reducingRate = Math.round((lo + hi) / 2 * 100) / 100;
    const r = reducingRate / 100 / 12;
    const reducingEmi = r === 0 ? amount / n : (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const reducingTotal = reducingEmi * n;
    const reducingInterest = reducingTotal - amount;

    return {
      flatEmi: Math.round(flatEmi),
      reducingEmi: Math.round(reducingEmi),
      flatTotal: Math.round(flatTotal),
      reducingTotal: Math.round(reducingTotal),
      reducingRate,
      flatInterest: Math.round(flatInterest),
      reducingInterest: Math.round(reducingInterest),
    };
  }, [amount, flatRate, tenure]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">Flat Rate vs Reducing Balance</h1>
        <p className="text-slate-400 text-sm">Understand the real cost of a flat rate loan compared to reducing balance.</p>
      </div>

      <div className="gradient-border-card p-6 space-y-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <SliderInput label="Loan Amount" value={amount} min={50000} max={5000000} step={50000}
          display={formatINR(amount)} onChange={setAmount} />
        <SliderInput label="Flat Rate (% p.a.)" value={flatRate} min={8} max={36} step={0.5}
          display={`${flatRate.toFixed(1)}%`} onChange={setFlatRate} minLabel="8%" maxLabel="36%" />
        <SliderInput label="Tenure (months)" value={tenure} min={12} max={84} step={6}
          display={`${tenure} mo`} onChange={setTenure} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs font-bold text-slate-400 uppercase mb-4">Flat Rate Loan</p>
          <div className="space-y-3">
            <div className="flex justify-between text-sm"><span className="text-slate-500">Rate</span><span className="font-bold text-slate-800">{flatRate}% p.a.</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-500">Monthly EMI</span><span className="font-bold text-[#145693]">{formatINR(flatEmi)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-500">Total Interest</span><span className="font-bold text-amber-600">{formatINR(flatInterest)}</span></div>
            <div className="flex justify-between text-sm border-t border-slate-100 pt-3"><span className="text-slate-700 font-semibold">Total Cost</span><span className="font-bold text-slate-800">{formatINR(flatTotal)}</span></div>
          </div>
        </div>
        <div className="bg-white rounded-xl border-2 border-[#145693] shadow-sm p-5 relative">
          <span className="absolute top-3 right-3 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Equivalent</span>
          <p className="text-xs font-bold text-slate-400 uppercase mb-4">Reducing Balance</p>
          <div className="space-y-3">
            <div className="flex justify-between text-sm"><span className="text-slate-500">Equivalent Rate</span><span className="font-bold text-slate-800">{reducingRate}% p.a.</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-500">Monthly EMI</span><span className="font-bold text-[#145693]">{formatINR(reducingEmi)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-500">Total Interest</span><span className="font-bold text-amber-600">{formatINR(reducingInterest)}</span></div>
            <div className="flex justify-between text-sm border-t border-slate-100 pt-3"><span className="text-slate-700 font-semibold">Total Cost</span><span className="font-bold text-slate-800">{formatINR(reducingTotal)}</span></div>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <p className="text-sm font-semibold text-amber-800 mb-1">Key Insight</p>
        <p className="text-sm text-amber-700">A {flatRate}% flat rate loan is equivalent to approximately <strong>{reducingRate}% reducing balance rate</strong>. Always compare on reducing balance basis.</p>
      </div>
    </div>
  );
}


