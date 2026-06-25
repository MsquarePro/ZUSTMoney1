"use client";

import { useState, useMemo } from "react";
import { formatINR } from "@/utils/format";
import ResultCard from "@/components/tools/ResultCard";
import DonutChart from "@/components/tools/DonutChart";
import SliderInput from "@/components/tools/SliderInput";

export default function SipCalculatorPage() {
  const [monthlyInvestment, setMonthlyInvestment] = useState(10000);
  const [annualReturn, setAnnualReturn] = useState(12);
  const [tenure, setTenure] = useState(10);

  const { maturity, invested, wealthGain } = useMemo(() => {
    const r = annualReturn / 100 / 12;
    const n = tenure * 12;
    const maturity = r === 0
      ? monthlyInvestment * n
      : monthlyInvestment * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const invested = monthlyInvestment * n;
    return { maturity: Math.round(maturity), invested, wealthGain: Math.round(maturity - invested) };
  }, [monthlyInvestment, annualReturn, tenure]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">SIP Calculator</h1>
        <p className="text-slate-400 text-sm">Project your mutual fund SIP returns with the power of compounding.</p>
      </div>

      <div className="gradient-border-card p-6 space-y-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <SliderInput label="Monthly Investment (₹)" value={monthlyInvestment} min={500} max={200000} step={500}
          display={formatINR(monthlyInvestment)} onChange={setMonthlyInvestment} />
        <SliderInput label="Expected Annual Return (%)" value={annualReturn} min={1} max={30} step={0.5}
          display={`${annualReturn.toFixed(1)}%`} onChange={setAnnualReturn} minLabel="1%" maxLabel="30%" />
        <SliderInput label="Time Period (years)" value={tenure} min={1} max={40} step={1}
          display={`${tenure} yr`} onChange={setTenure} minLabel="1 yr" maxLabel="40 yr" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ResultCard label="Maturity Value" value={formatINR(maturity)} highlight />
        <ResultCard label="Total Invested" value={formatINR(invested)} />
        <ResultCard label="Wealth Gain" value={formatINR(wealthGain)} />
      </div>

      <div className="gradient-border-card p-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <DonutChart value1={invested} value2={wealthGain}
          label1={`Invested: ${formatINR(invested)}`}
          label2={`Returns: ${formatINR(wealthGain)}`}
          color1="#145693" color2="#10b981" />
      </div>
    </div>
  );
}


