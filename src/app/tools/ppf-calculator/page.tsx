"use client";

import { useState, useMemo } from "react";
import { formatINR } from "@/utils/format";
import ResultCard from "@/components/tools/ResultCard";
import DonutChart from "@/components/tools/DonutChart";
import SliderInput from "@/components/tools/SliderInput";

const PPF_RATE = 7.1; // current rate

export default function PpfCalculatorPage() {
  const [annualInvestment, setAnnualInvestment] = useState(150000);
  const [tenure, setTenure] = useState(15);

  const { maturity, invested, interest, yearlyData } = useMemo(() => {
    const r = PPF_RATE / 100;
    let balance = 0;
    const yearlyData: { year: number; balance: number }[] = [];

    for (let y = 1; y <= tenure; y++) {
      balance = (balance + annualInvestment) * (1 + r);
      yearlyData.push({ year: y, balance: Math.round(balance) });
    }

    const invested = annualInvestment * tenure;
    return { maturity: Math.round(balance), invested, interest: Math.round(balance - invested), yearlyData };
  }, [annualInvestment, tenure]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">PPF Calculator</h1>
        <p className="text-slate-400 text-sm">Estimate your Public Provident Fund maturity at {PPF_RATE}% p.a. (current rate).</p>
      </div>

      <div className="gradient-border-card p-6 space-y-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <SliderInput label="Yearly Investment (₹, max ₹1.5L)" value={annualInvestment}
          min={500} max={150000} step={500}
          display={formatINR(annualInvestment)} onChange={(v) => setAnnualInvestment(Math.min(150000, v))} />
        <SliderInput label="Tenure (years, min 15)" value={tenure} min={15} max={50} step={5}
          display={`${tenure} yr`} onChange={setTenure} minLabel="15 yr" maxLabel="50 yr" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ResultCard label="Maturity Amount" value={formatINR(maturity)} highlight />
        <ResultCard label="Total Invested" value={formatINR(invested)} />
        <ResultCard label="Total Interest" value={formatINR(interest)} />
      </div>

      <div className="gradient-border-card p-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <DonutChart value1={invested} value2={interest}
          label1={`Invested: ${formatINR(invested)}`}
          label2={`Returns: ${formatINR(interest)}`}
          color1="#145693" color2="#10b981" />
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-700">
        <strong>PPF Highlights:</strong> 15-year lock-in (extendable in 5-year blocks). EEE tax status — investment, interest, and maturity all tax-free. Section 80C benefit up to ₹1.5L/year.
      </div>
    </div>
  );
}


