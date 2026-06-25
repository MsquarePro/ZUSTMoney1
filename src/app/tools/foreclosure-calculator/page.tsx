"use client";

import { useState, useMemo } from "react";
import { calcEMI, formatINR } from "@/utils/format";
import ResultCard from "@/components/tools/ResultCard";
import SliderInput from "@/components/tools/SliderInput";

export default function ForeclosureCalculatorPage() {
  const [loanAmount, setLoanAmount] = useState(2000000);
  const [rate, setRate] = useState(9);
  const [totalTenure, setTotalTenure] = useState(240);
  const [paidMonths, setPaidMonths] = useState(60);
  const [penaltyPct, setPenaltyPct] = useState(2);

  const { outstanding, penaltyAmt, totalForeclosure, interestSaved, emi } = useMemo(() => {
    const emi = calcEMI(loanAmount, rate, totalTenure);
    const r = rate / 100 / 12;
    let balance = loanAmount;
    for (let i = 0; i < paidMonths; i++) {
      const interest = balance * r;
      balance = Math.max(0, balance - (emi - interest));
    }
    const outstanding = Math.round(balance);
    const penaltyAmt = Math.round(outstanding * penaltyPct / 100);
    const totalForeclosure = outstanding + penaltyAmt;
    const remainingMonths = totalTenure - paidMonths;
    const futureInterest = Math.round(emi * remainingMonths - outstanding);
    const interestSaved = Math.max(0, futureInterest - penaltyAmt);
    return { outstanding, penaltyAmt, totalForeclosure, interestSaved, emi: Math.round(emi) };
  }, [loanAmount, rate, totalTenure, paidMonths, penaltyPct]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">Foreclosure Calculator</h1>
        <p className="text-slate-400 text-sm">Calculate the total amount required to close your loan early.</p>
      </div>

      <div className="gradient-border-card p-6 space-y-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <SliderInput label="Loan Amount" value={loanAmount} min={100000} max={10000000} step={100000}
          display={formatINR(loanAmount)} onChange={setLoanAmount} />
        <SliderInput label="Interest Rate (% p.a.)" value={rate} min={6} max={24} step={0.25}
          display={`${rate.toFixed(2)}%`} onChange={setRate} minLabel="6%" maxLabel="24%" />
        <SliderInput label="Original Tenure (months)" value={totalTenure} min={12} max={360} step={12}
          display={`${totalTenure} mo`} onChange={setTotalTenure} />
        <SliderInput label="EMIs Paid So Far" value={paidMonths} min={1} max={totalTenure - 1} step={1}
          display={`${paidMonths} mo`} onChange={setPaidMonths} />
        <SliderInput label="Foreclosure Penalty (%)" value={penaltyPct} min={0} max={5} step={0.5}
          display={`${penaltyPct.toFixed(1)}%`} onChange={setPenaltyPct} minLabel="0%" maxLabel="5%" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <ResultCard label="Total Foreclosure Amount" value={formatINR(totalForeclosure)} highlight />
        <ResultCard label="Outstanding Principal" value={formatINR(outstanding)} />
        <ResultCard label="Foreclosure Penalty" value={formatINR(penaltyAmt)} />
        <ResultCard label="Monthly EMI" value={formatINR(emi)} />
        <ResultCard label="Interest Saved" value={formatINR(interestSaved)} />
        <ResultCard label="Remaining Tenure" value={`${totalTenure - paidMonths} months`} />
      </div>
    </div>
  );
}


