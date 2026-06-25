"use client";

import { useState, useMemo } from "react";
import { formatINR } from "@/utils/format";
import ResultCard from "@/components/tools/ResultCard";
import SliderInput from "@/components/tools/SliderInput";

export default function RdCalculatorPage() {
  const [monthlyDeposit, setMonthlyDeposit] = useState(5000);
  const [rate, setRate] = useState(6.8);
  const [tenure, setTenure] = useState(24);

  const { maturity, invested, interest } = useMemo(() => {
    const r = rate / 100 / 4; // quarterly compounding
    const n = tenure;
    let maturity = 0;
    for (let m = 1; m <= n; m++) {
      const quartersRemaining = (n - m + 1) / 3;
      maturity += monthlyDeposit * Math.pow(1 + r, quartersRemaining);
    }
    const invested = monthlyDeposit * n;
    return { maturity: Math.round(maturity), invested, interest: Math.round(maturity - invested) };
  }, [monthlyDeposit, rate, tenure]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">Recurring Deposit Calculator</h1>
        <p className="text-slate-400 text-sm">Calculate maturity amount for your monthly RD investment.</p>
      </div>

      <div className="gradient-border-card p-6 space-y-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <SliderInput label="Monthly Deposit (₹)" value={monthlyDeposit} min={500} max={100000} step={500}
          display={formatINR(monthlyDeposit)} onChange={setMonthlyDeposit} />
        <SliderInput label="Interest Rate (% p.a.)" value={rate} min={3} max={9} step={0.1}
          display={`${rate.toFixed(1)}%`} onChange={setRate} minLabel="3%" maxLabel="9%" />
        <SliderInput label="Tenure (months)" value={tenure} min={6} max={120} step={6}
          display={`${tenure} mo`} onChange={setTenure} minLabel="6 mo" maxLabel="120 mo" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ResultCard label="Maturity Amount" value={formatINR(maturity)} highlight />
        <ResultCard label="Amount Deposited" value={formatINR(invested)} />
        <ResultCard label="Interest Earned" value={formatINR(interest)} />
      </div>
    </div>
  );
}


