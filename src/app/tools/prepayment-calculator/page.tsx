"use client";

import { useState, useMemo } from "react";
import { calcEMI, formatINR } from "@/utils/format";
import ResultCard from "@/components/tools/ResultCard";
import SliderInput from "@/components/tools/SliderInput";

export default function PrepaymentCalculatorPage() {
  const [loanAmount, setLoanAmount] = useState(2000000);
  const [rate, setRate] = useState(9);
  const [originalTenure, setOriginalTenure] = useState(240);
  const [paidMonths, setPaidMonths] = useState(36);
  const [prepaymentAmt, setPrepaymentAmt] = useState(200000);

  const { interestSaved, monthsSaved, newTenure, originalInterest } = useMemo(() => {
    const emi = calcEMI(loanAmount, rate, originalTenure);
    const r = rate / 100 / 12;

    // Outstanding after paidMonths
    let balance = loanAmount;
    for (let i = 0; i < paidMonths; i++) {
      const interest = balance * r;
      balance = balance - (emi - interest);
    }
    const outstanding = Math.max(0, balance);
    const outstandingAfterPrepay = Math.max(0, outstanding - prepaymentAmt);

    // Remaining months without prepayment
    const remainingMonths = originalTenure - paidMonths;

    // Remaining months with prepayment (same EMI, reduced tenure)
    let newBalance = outstandingAfterPrepay;
    let newMonths = 0;
    while (newBalance > 1 && newMonths < remainingMonths) {
      const interest = newBalance * r;
      newBalance = newBalance - (emi - interest);
      newMonths++;
    }

    const interestWithout = emi * remainingMonths - outstanding;
    const interestWith = emi * newMonths - outstandingAfterPrepay;
    const saved = Math.max(0, interestWithout - interestWith - prepaymentAmt * 0.02); // approx penalty

    return {
      interestSaved: Math.round(saved),
      monthsSaved: remainingMonths - newMonths,
      newTenure: paidMonths + newMonths,
      originalInterest: Math.round(emi * originalTenure - loanAmount),
    };
  }, [loanAmount, rate, originalTenure, paidMonths, prepaymentAmt]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">Prepayment Calculator</h1>
        <p className="text-slate-400 text-sm">Find out how much interest you save by making a lump sum prepayment.</p>
      </div>

      <div className="gradient-border-card p-6 space-y-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <SliderInput label="Loan Amount" value={loanAmount} min={100000} max={10000000} step={100000}
          display={formatINR(loanAmount)} onChange={setLoanAmount} />
        <SliderInput label="Interest Rate (p.a.)" value={rate} min={6} max={24} step={0.25}
          display={`${rate.toFixed(2)}%`} onChange={setRate} minLabel="6%" maxLabel="24%" />
        <SliderInput label="Original Tenure (months)" value={originalTenure} min={12} max={360} step={12}
          display={`${originalTenure} mo`} onChange={setOriginalTenure} minLabel="12 mo" maxLabel="360 mo" />
        <SliderInput label="EMIs Already Paid" value={paidMonths} min={1} max={originalTenure - 1} step={1}
          display={`${paidMonths} mo`} onChange={setPaidMonths} />
        <SliderInput label="Prepayment Amount" value={prepaymentAmt} min={10000} max={2000000} step={10000}
          display={formatINR(prepaymentAmt)} onChange={setPrepaymentAmt} />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ResultCard label="Interest Saved" value={formatINR(interestSaved)} highlight />
        <ResultCard label="Months Saved" value={`${monthsSaved} months`} />
        <ResultCard label="New Tenure" value={`${newTenure} months`} />
        <ResultCard label="Total Interest (No Prepay)" value={formatINR(originalInterest)} />
      </div>
    </div>
  );
}


