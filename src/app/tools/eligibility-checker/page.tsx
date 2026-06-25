"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLeadStore } from "@/store/leadStore";
import { formatINR } from "@/utils/format";

function eligibilityFactor(income: number, obligations: number, cibil: number, age: number): number {
  const netIncome = income - obligations;
  const foir = 0.5;
  const maxEmi = netIncome * foir;
  const r = 10.5 / 100 / 12;
  const n = cibil >= 750 ? 60 : cibil >= 700 ? 48 : 36;
  if (r === 0 || maxEmi <= 0) return 0;
  const eligibility = (maxEmi * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n));
  const ageFactor = age > 50 ? 0.8 : 1;
  return Math.floor(eligibility * ageFactor / 10000) * 10000;
}

const inputCls = "w-full border border-white/10 bg-white/05 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all";
const labelCls = "block text-sm font-medium text-slate-400 mb-2";

export default function EligibilityCheckerPage() {
  const [income,      setIncome]      = useState(50000);
  const [obligations, setObligations] = useState(10000);
  const [cibil,       setCibil]       = useState(750);
  const [age,         setAge]         = useState(30);
  const [result,      setResult]      = useState<number | null>(null);

  const router = useRouter();
  const setToolSource = useLeadStore((s) => s.setToolSource);

  function handleCheck() {
    setResult(eligibilityFactor(income, obligations, cibil, age));
  }

  function handleApply() {
    setToolSource("eligibility-checker");
    router.push('/apply');
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">Loan Eligibility Checker</h1>
        <p className="text-slate-400 text-sm">Estimate the loan amount you can qualify for based on your income and profile.</p>
      </div>

      <div className="gradient-border-card p-6 space-y-5" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className={labelCls}>Monthly Income (₹)</label>
            <input type="number" value={income} onChange={(e) => setIncome(Number(e.target.value))} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Existing EMI Obligations (₹)</label>
            <input type="number" value={obligations} onChange={(e) => setObligations(Number(e.target.value))} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>CIBIL Score</label>
            <input type="number" value={cibil} min={300} max={900} onChange={(e) => setCibil(Number(e.target.value))} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Age (years)</label>
            <input type="number" value={age} min={18} max={65} onChange={(e) => setAge(Number(e.target.value))} className={inputCls} />
          </div>
        </div>

        <button onClick={handleCheck}
          className="w-full shimmer-btn text-white font-semibold rounded-xl py-3 text-sm transition-all">
          Check My Eligibility
        </button>
      </div>

      {result !== null && (
        <div className="gradient-border-card p-6 space-y-4" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <p className="text-sm text-slate-400">Estimated Loan Eligibility</p>
          <p className="text-4xl font-bold font-sora gradient-text">{formatINR(result)}</p>
          <p className="text-sm text-slate-500">Based on 50% FOIR at 10.5% p.a. Actual eligibility may vary by lender.</p>
          {result > 0 ? (
            <button onClick={handleApply}
              className="shimmer-btn text-white font-semibold rounded-xl px-6 py-3 text-sm transition-all">
              Apply Now — Compare Lenders
            </button>
          ) : (
            <p className="text-red-400 text-sm font-medium">Income not sufficient for standard personal loan. Consider NBFCs or improving CIBIL score.</p>
          )}
        </div>
      )}
    </div>
  );
}

