"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { calcEMI, formatINR } from "@/utils/format";
import { useLeadStore } from "@/store/leadStore";

interface LoanInput { label: string; rate: number; tenure: number; }

const defaultLoans: LoanInput[] = [
  { label: "Lender A", rate: 10.5, tenure: 60 },
  { label: "Lender B", rate: 12,   tenure: 48 },
  { label: "Lender C", rate: 14,   tenure: 36 },
];

const inputCls = "w-full border border-white/10 bg-white/05 rounded-lg px-3 py-2 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 transition-all";

export default function LoanComparisonPage() {
  const [amount, setAmount] = useState(1000000);
  const [loans,  setLoans]  = useState<LoanInput[]>(defaultLoans);

  const router = useRouter();
  const setToolSource  = useLeadStore((s) => s.setToolSource);
  const setLoanDetails = useLeadStore((s) => s.setLoanDetails);

  function updateLoan(i: number, key: keyof LoanInput, value: string | number) {
    setLoans((prev) => prev.map((l, idx) => idx === i ? { ...l, [key]: value } : l));
  }

  const results = useMemo(() =>
    loans.map((l) => {
      const emi = calcEMI(amount, l.rate, l.tenure);
      const total = emi * l.tenure;
      return { ...l, emi: Math.round(emi), total: Math.round(total), interest: Math.round(total - amount) };
    }),
    [loans, amount]
  );

  const bestIdx = results.reduce((best, r, i) => r.total < results[best].total ? i : best, 0);

  function handleApply() {
    setLoanDetails({ loanAmount: amount });
    setToolSource("loan-comparison");
    router.push('/apply');
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">Loan Comparison</h1>
        <p className="text-slate-400 text-sm">Compare EMI and total cost across multiple lenders side by side.</p>
      </div>

      <div className="gradient-border-card p-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <label className="block text-sm font-medium text-slate-400 mb-2">Loan Amount (₹)</label>
        <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className={inputCls} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {loans.map((loan, i) => (
          <div key={i} className="gradient-border-card p-5 space-y-3" style={{ background: 'rgba(255,255,255,0.03)' }}>
            <input value={loan.label} onChange={(e) => updateLoan(i, "label", e.target.value)}
              className="w-full border border-white/10 bg-white/05 rounded-lg px-3 py-2 text-sm font-semibold text-white focus:outline-none focus:border-blue-500/50 transition-all" />
            <div>
              <label className="text-xs text-slate-500 mb-1 block">Rate (% p.a.)</label>
              <input type="number" step={0.1} value={loan.rate} onChange={(e) => updateLoan(i, "rate", Number(e.target.value))} className={inputCls} />
            </div>
            <div>
              <label className="text-xs text-slate-500 mb-1 block">Tenure (months)</label>
              <input type="number" step={6} value={loan.tenure} onChange={(e) => updateLoan(i, "tenure", Number(e.target.value))} className={inputCls} />
            </div>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-blue-600/20 text-slate-300 border-b border-white/10">
              <th className="px-4 py-3 text-left">Lender</th>
              <th className="px-4 py-3 text-right">Rate</th>
              <th className="px-4 py-3 text-right">Tenure</th>
              <th className="px-4 py-3 text-right">Monthly EMI</th>
              <th className="px-4 py-3 text-right">Total Interest</th>
              <th className="px-4 py-3 text-right">Total Cost</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, i) => (
              <tr key={i} className={`border-t border-white/05 ${i === bestIdx ? "bg-green-500/08" : i % 2 === 0 ? "bg-white/02" : "bg-white/04"}`}>
                <td className="px-4 py-3 font-semibold text-white flex items-center gap-2">
                  {r.label}
                  {i === bestIdx && <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full font-medium border border-green-500/20">Best</span>}
                </td>
                <td className="px-4 py-3 text-right text-blue-400 font-semibold">{r.rate}%</td>
                <td className="px-4 py-3 text-right text-slate-400">{r.tenure} mo</td>
                <td className="px-4 py-3 text-right font-bold text-white">{formatINR(r.emi)}</td>
                <td className="px-4 py-3 text-right text-amber-400">{formatINR(r.interest)}</td>
                <td className="px-4 py-3 text-right font-semibold text-white">{formatINR(r.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button onClick={handleApply}
        className="w-full shimmer-btn text-white font-semibold rounded-xl py-3 text-sm transition-all">
        Apply for the Best Rate
      </button>
    </div>
  );
}

