"use client";

import { useState, useMemo } from "react";
import type { Metadata } from "next";
import SliderInput from "@/components/tools/SliderInput";
import ResultCard from "@/components/tools/ResultCard";
import DonutChart from "@/components/tools/DonutChart";
import AmortizationTable, { type AmortizationRow } from "@/components/tools/AmortizationTable";
import { calcEMI, formatINR } from "@/utils/format";

function friendlyAmount(v: number) {
  if (v >= 1_00_00_000) return `₹${(v / 1_00_00_000).toFixed(v % 1_00_00_000 === 0 ? 0 : 2)} Cr`;
  if (v >= 1_00_000)    return `₹${(v / 1_00_000).toFixed(v % 1_00_000 === 0 ? 0 : 1)} L`;
  return `₹${v.toLocaleString("en-IN")}`;
}
import { useRouter } from "next/navigation";
import { useLeadStore } from "@/store/leadStore";

export default function EmiCalculatorPage() {
  const [amount, setAmount] = useState(1000000);
  const [rate, setRate] = useState(10.5);
  const [tenure, setTenure] = useState(60);

  
  const router = useRouter();
  const setLoanDetails = useLeadStore((s) => s.setLoanDetails);
  const setToolSource = useLeadStore((s) => s.setToolSource);

  const emi = useMemo(() => calcEMI(amount, rate, tenure), [amount, rate, tenure]);
  const totalPayable = emi * tenure;
  const totalInterest = totalPayable - amount;

  const amortization: AmortizationRow[] = useMemo(() => {
    const rows: AmortizationRow[] = [];
    const r = rate / 100 / 12;
    let balance = amount;
    const yearsMap = new Map<number, AmortizationRow>();

    for (let m = 1; m <= tenure; m++) {
      const interestPart = balance * r;
      const principalPart = emi - interestPart;
      const yr = Math.ceil(m / 12);
      if (!yearsMap.has(yr)) {
        yearsMap.set(yr, { year: yr, openingBalance: balance, principal: 0, interest: 0, closingBalance: 0 });
      }
      const row = yearsMap.get(yr)!;
      row.principal += principalPart;
      row.interest += interestPart;
      balance -= principalPart;
      row.closingBalance = Math.max(0, balance);
    }

    yearsMap.forEach((row) => rows.push(row));
    return rows;
  }, [amount, rate, tenure, emi]);

  function handleApply() {
    setLoanDetails({ loanAmount: amount, tenure });
    setToolSource("emi-calculator");
    router.push("/apply");
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">EMI Calculator</h1>
        <p className="text-slate-400 text-sm">Calculate your monthly loan instalment instantly.</p>
      </div>

      <div className="gradient-border-card p-6 space-y-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <div>
          <SliderInput label="Loan Amount" value={amount} min={50000} max={5000000000} step={50000}
            display={friendlyAmount(amount)} onChange={setAmount} minLabel="₹50K" maxLabel="₹500 Cr" />
          <p className="text-xs text-slate-600 mt-1 text-right">Click the value to type directly</p>
        </div>
        <SliderInput label="Interest Rate (p.a.)" value={rate} min={5} max={30} step={0.1}
          display={`${rate.toFixed(1)}%`} onChange={setRate} minLabel="5%" maxLabel="30%" />
        <SliderInput label="Tenure (months)" value={tenure} min={6} max={480} step={6}
          display={`${tenure} mo`} onChange={setTenure} minLabel="6 mo" maxLabel="40 yr" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ResultCard label="Monthly EMI" value={formatINR(Math.round(emi))} highlight />
        <ResultCard label="Principal" value={formatINR(amount)} />
        <ResultCard label="Total Interest" value={formatINR(Math.round(totalInterest))} />
        <ResultCard label="Total Payable" value={formatINR(Math.round(totalPayable))} />
      </div>

      <div className="gradient-border-card p-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <DonutChart
          value1={amount}
          value2={Math.round(totalInterest)}
          label1={`Principal: ${formatINR(amount)}`}
          label2={`Interest: ${formatINR(Math.round(totalInterest))}`}
        />
      </div>

      <button
        onClick={handleApply}
        className="w-full shimmer-btn text-white font-semibold rounded-xl py-3 text-sm transition-all"
      >
        Apply for Loan — Get Best Rate
      </button>

      <div>
        <h2 className="text-lg font-bold text-white mb-4">Year-wise Amortization</h2>
        <AmortizationTable rows={amortization} />
      </div>
    </div>
  );
}

