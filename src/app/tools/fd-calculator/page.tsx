"use client";

import { useState, useMemo } from "react";
import { formatINR } from "@/utils/format";
import ResultCard from "@/components/tools/ResultCard";
import SliderInput from "@/components/tools/SliderInput";

type Compounding = "quarterly" | "monthly" | "annually";

export default function FdCalculatorPage() {
  const [principal, setPrincipal] = useState(500000);
  const [rate, setRate] = useState(7);
  const [tenure, setTenure] = useState(3);
  const [compounding, setCompounding] = useState<Compounding>("quarterly");

  const { maturity, interest } = useMemo(() => {
    const n = compounding === "monthly" ? 12 : compounding === "quarterly" ? 4 : 1;
    const r = rate / 100 / n;
    const t = tenure * n;
    const maturity = principal * Math.pow(1 + r, t);
    return { maturity: Math.round(maturity), interest: Math.round(maturity - principal) };
  }, [principal, rate, tenure, compounding]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">Fixed Deposit Calculator</h1>
        <p className="text-slate-400 text-sm">Calculate maturity amount and interest earned on your FD.</p>
      </div>

      <div className="gradient-border-card p-6 space-y-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <SliderInput label="Principal Amount (₹)" value={principal} min={10000} max={10000000} step={10000}
          display={formatINR(principal)} onChange={setPrincipal} />
        <SliderInput label="Interest Rate (% p.a.)" value={rate} min={3} max={10} step={0.1}
          display={`${rate.toFixed(1)}%`} onChange={setRate} minLabel="3%" maxLabel="10%" />
        <SliderInput label="Tenure (years)" value={tenure} min={1} max={10} step={1}
          display={`${tenure} yr`} onChange={setTenure} minLabel="1 yr" maxLabel="10 yr" />
        <div>
          <p className="text-sm font-medium text-slate-700 mb-3">Compounding Frequency</p>
          <div className="flex gap-3">
            {(["monthly", "quarterly", "annually"] as Compounding[]).map((c) => (
              <button key={c} onClick={() => setCompounding(c)}
                className={`px-4 py-2 rounded-lg text-sm font-medium border capitalize transition-colors ${compounding === c ? "bg-[#145693] text-white border-[#145693]" : "border-slate-200 text-slate-600"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ResultCard label="Maturity Amount" value={formatINR(maturity)} highlight />
        <ResultCard label="Principal" value={formatINR(principal)} />
        <ResultCard label="Interest Earned" value={formatINR(interest)} />
      </div>
    </div>
  );
}


