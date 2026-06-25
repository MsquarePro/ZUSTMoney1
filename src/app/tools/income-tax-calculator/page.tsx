"use client";

import { useState, useMemo } from "react";
import { formatINR } from "@/utils/format";
import ResultCard from "@/components/tools/ResultCard";
import DonutChart from "@/components/tools/DonutChart";

type Regime = "old" | "new";

function calcOldRegimeTax(taxable: number): number {
  if (taxable <= 250000) return 0;
  let tax = 0;
  if (taxable > 1000000) { tax += (taxable - 1000000) * 0.30; taxable = 1000000; }
  if (taxable > 500000) { tax += (taxable - 500000) * 0.20; taxable = 500000; }
  if (taxable > 250000) { tax += (taxable - 250000) * 0.05; }
  return tax;
}

function calcNewRegimeTax(taxable: number): number {
  if (taxable <= 300000) return 0;
  let tax = 0;
  const slabs = [[300000, 600000, 0.05], [600000, 900000, 0.10], [900000, 1200000, 0.15], [1200000, 1500000, 0.20], [1500000, Infinity, 0.30]];
  for (const [lo, hi, rate] of slabs) {
    if (taxable <= lo) break;
    tax += (Math.min(taxable, hi) - lo) * rate;
  }
  return tax;
}

export default function IncomeTaxCalculatorPage() {
  const [salary, setSalary] = useState(1000000);
  const [hra, setHra] = useState(200000);
  const [sec80c, setSec80c] = useState(150000);
  const [sec80d, setSec80d] = useState(25000);
  const [homeLoanInterest, setHomeLoanInterest] = useState(0);
  const [regime, setRegime] = useState<Regime>("new");

  const { tax, cess, totalTax, takeHome, taxableIncome, stdDeduction } = useMemo(() => {
    const stdDeduction = 50000;
    let taxableIncome: number;
    let tax: number;

    if (regime === "new") {
      taxableIncome = Math.max(0, salary - stdDeduction);
      tax = calcNewRegimeTax(taxableIncome);
      // Rebate u/s 87A for new regime if income <= 7L
      if (taxableIncome <= 700000) tax = 0;
    } else {
      const deductions = Math.min(sec80c, 150000) + Math.min(sec80d, 75000) + Math.min(homeLoanInterest, 200000) + stdDeduction;
      taxableIncome = Math.max(0, salary - hra - deductions);
      tax = calcOldRegimeTax(taxableIncome);
      // Rebate u/s 87A for old regime if income <= 5L
      if (taxableIncome <= 500000) tax = 0;
    }

    const cess = Math.round(tax * 0.04);
    const totalTax = Math.round(tax + cess);
    const takeHome = salary - totalTax;
    return { tax: Math.round(tax), cess, totalTax, takeHome, taxableIncome, stdDeduction };
  }, [salary, hra, sec80c, sec80d, homeLoanInterest, regime]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">Income Tax Calculator FY 2024–25</h1>
        <p className="text-slate-400 text-sm">Estimate your income tax under old or new regime.</p>
      </div>

      <div className="flex gap-3">
        {(["new", "old"] as Regime[]).map((r) => (
          <button key={r} onClick={() => setRegime(r)}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold border transition-colors ${regime === r ? "bg-[#145693] text-white border-[#145693]" : "border-slate-200 text-slate-600"}`}>
            {r === "new" ? "New Regime" : "Old Regime"}
          </button>
        ))}
      </div>

      <div className="gradient-border-card p-6 space-y-5" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Annual Gross Salary (₹)</label>
          <input type="number" value={salary} onChange={(e) => setSalary(Number(e.target.value))}
            className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#145693]" />
        </div>

        {regime === "old" && (
          <>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">HRA Exemption (₹)</label>
              <input type="number" value={hra} onChange={(e) => setHra(Number(e.target.value))}
                className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#145693]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Section 80C Investments (₹, max 1.5L)</label>
              <input type="number" value={sec80c} onChange={(e) => setSec80c(Math.min(150000, Number(e.target.value)))}
                className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#145693]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Section 80D Health Insurance (₹)</label>
              <input type="number" value={sec80d} onChange={(e) => setSec80d(Number(e.target.value))}
                className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#145693]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Home Loan Interest (₹, max 2L)</label>
              <input type="number" value={homeLoanInterest} onChange={(e) => setHomeLoanInterest(Math.min(200000, Number(e.target.value)))}
                className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#145693]" />
            </div>
          </>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ResultCard label="Total Tax Liability" value={formatINR(totalTax)} highlight />
        <ResultCard label="Taxable Income" value={formatINR(taxableIncome)} />
        <ResultCard label="Cess (4%)" value={formatINR(cess)} />
        <ResultCard label="Take-Home Annual" value={formatINR(takeHome)} />
      </div>

      <div className="gradient-border-card p-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <DonutChart value1={takeHome} value2={totalTax}
          label1={`Take Home: ${formatINR(takeHome)}`}
          label2={`Tax: ${formatINR(totalTax)}`} color2="#ef4444" />
      </div>

      <p className="text-xs text-slate-400">Disclaimer: This is an estimate. Consult a CA for exact computation. Surcharge not included for simplicity.</p>
    </div>
  );
}


