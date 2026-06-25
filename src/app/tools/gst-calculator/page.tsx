"use client";

import { useState, useMemo } from "react";
import { formatINR } from "@/utils/format";
import ResultCard from "@/components/tools/ResultCard";

const GST_RATES = [5, 12, 18, 28];
type Mode = "add" | "remove";

export default function GstCalculatorPage() {
  const [amount, setAmount] = useState(10000);
  const [gstRate, setGstRate] = useState(18);
  const [mode, setMode] = useState<Mode>("add");

  const { gstAmount, result, cgst, sgst } = useMemo(() => {
    let gstAmount: number;
    let result: number;
    if (mode === "add") {
      gstAmount = amount * gstRate / 100;
      result = amount + gstAmount;
    } else {
      const base = amount / (1 + gstRate / 100);
      gstAmount = amount - base;
      result = base;
    }
    return {
      gstAmount: Math.round(gstAmount * 100) / 100,
      result: Math.round(result * 100) / 100,
      cgst: Math.round(gstAmount / 2 * 100) / 100,
      sgst: Math.round(gstAmount / 2 * 100) / 100,
    };
  }, [amount, gstRate, mode]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">GST Calculator</h1>
        <p className="text-slate-400 text-sm">Add or remove GST from any amount instantly.</p>
      </div>

      <div className="flex gap-3">
        {([["add", "Add GST"], ["remove", "Remove GST"]] as [Mode, string][]).map(([v, l]) => (
          <button key={v} onClick={() => setMode(v)}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold border transition-colors ${mode === v ? "bg-[#145693] text-white border-[#145693]" : "border-slate-200 text-slate-600"}`}>
            {l}
          </button>
        ))}
      </div>

      <div className="gradient-border-card p-6 space-y-5" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            {mode === "add" ? "Pre-GST Amount (₹)" : "GST-Inclusive Amount (₹)"}
          </label>
          <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#145693]" />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-3">GST Rate</label>
          <div className="flex flex-wrap gap-2">
            {GST_RATES.map((r) => (
              <button key={r} onClick={() => setGstRate(r)}
                className={`px-5 py-2.5 rounded-lg text-sm font-semibold border transition-colors ${gstRate === r ? "bg-[#145693] text-white border-[#145693]" : "border-slate-200 text-slate-600"}`}>
                {r}%
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ResultCard label={mode === "add" ? "GST-Inclusive Amount" : "Pre-GST Amount"} value={`₹${result.toLocaleString("en-IN")}`} highlight />
        <ResultCard label="GST Amount" value={`₹${gstAmount.toLocaleString("en-IN")}`} />
        <ResultCard label="CGST (50%)" value={`₹${cgst.toLocaleString("en-IN")}`} />
        <ResultCard label="SGST (50%)" value={`₹${sgst.toLocaleString("en-IN")}`} />
      </div>
    </div>
  );
}


