"use client";

import { useState, useMemo } from "react";
import { formatINR } from "@/utils/format";
import ResultCard from "@/components/tools/ResultCard";

const TDS_SECTIONS = [
  { label: "Section 192 — Salary", rate: 10, threshold: 0 },
  { label: "Section 194A — Interest (Bank FD)", rate: 10, threshold: 40000 },
  { label: "Section 194C — Contractor", rate: 1, threshold: 30000 },
  { label: "Section 194D — Insurance Commission", rate: 5, threshold: 15000 },
  { label: "Section 194H — Commission / Brokerage", rate: 5, threshold: 15000 },
  { label: "Section 194I — Rent", rate: 10, threshold: 240000 },
  { label: "Section 194J — Professional Fees", rate: 10, threshold: 30000 },
];

export default function TdsCalculatorPage() {
  const [income, setIncome] = useState(100000);
  const [sectionIdx, setSectionIdx] = useState(0);
  const [pan, setPan] = useState(true);

  const { tds, netAmount, rate } = useMemo(() => {
    const section = TDS_SECTIONS[sectionIdx];
    const base = income - section.threshold;
    let tds = 0;
    const rate = pan ? section.rate : Math.max(section.rate, 20);
    if (base > 0) tds = base * rate / 100;
    return { tds: Math.round(tds), netAmount: income - Math.round(tds), rate };
  }, [income, sectionIdx, pan]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">TDS Calculator</h1>
        <p className="text-slate-400 text-sm">Calculate Tax Deducted at Source for various income types.</p>
      </div>

      <div className="gradient-border-card p-6 space-y-5" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Income / Payment Amount (₹)</label>
          <input type="number" value={income} onChange={(e) => setIncome(Number(e.target.value))}
            className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#145693]" />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">TDS Section</label>
          <select value={sectionIdx} onChange={(e) => setSectionIdx(Number(e.target.value))}
            className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#145693] bg-white">
            {TDS_SECTIONS.map((s, i) => (
              <option key={i} value={i}>{s.label} ({s.rate}%)</option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-slate-700">Does recipient have PAN?</label>
          <div className="flex gap-3">
            {[true, false].map((v) => (
              <button key={String(v)} onClick={() => setPan(v)}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${pan === v ? "bg-[#145693] text-white border-[#145693]" : "border-slate-200 text-slate-600"}`}>
                {v ? "Yes" : "No (20% min)"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ResultCard label="TDS Amount" value={formatINR(tds)} highlight />
        <ResultCard label="Applicable Rate" value={`${rate}%`} />
        <ResultCard label="Net Amount Received" value={formatINR(netAmount)} />
      </div>
    </div>
  );
}


