"use client";

import { useState, useMemo } from "react";
import { calcEMI, formatINR } from "@/utils/format";
import ResultCard from "@/components/tools/ResultCard";
import SliderInput from "@/components/tools/SliderInput";
import { useRouter } from "next/navigation";
import { useLeadStore } from "@/store/leadStore";

export default function BalanceTransferPage() {
  const [outstanding, setOutstanding] = useState(1500000);
  const [currentRate, setCurrentRate] = useState(11);
  const [newRate, setNewRate] = useState(8.75);
  const [remainingTenure, setRemainingTenure] = useState(180);
  const [processingFee, setProcessingFee] = useState(0.5);

  
  const router = useRouter();
  const setToolSource = useLeadStore((s) => s.setToolSource);

  const { currentEmi, newEmi, totalSaving, emiSaving, feeAmount, netSaving } = useMemo(() => {
    const currentEmi = calcEMI(outstanding, currentRate, remainingTenure);
    const newEmi = calcEMI(outstanding, newRate, remainingTenure);
    const totalSaving = (currentEmi - newEmi) * remainingTenure;
    const emiSaving = currentEmi - newEmi;
    const feeAmount = outstanding * processingFee / 100;
    const netSaving = Math.max(0, totalSaving - feeAmount);
    return {
      currentEmi: Math.round(currentEmi),
      newEmi: Math.round(newEmi),
      totalSaving: Math.round(totalSaving),
      emiSaving: Math.round(emiSaving),
      feeAmount: Math.round(feeAmount),
      netSaving: Math.round(netSaving),
    };
  }, [outstanding, currentRate, newRate, remainingTenure, processingFee]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">Balance Transfer Calculator</h1>
        <p className="text-slate-400 text-sm">See how much you save by transferring your loan to a lower interest rate lender.</p>
      </div>

      <div className="gradient-border-card p-6 space-y-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <SliderInput label="Outstanding Loan Amount" value={outstanding} min={100000} max={10000000} step={50000}
          display={formatINR(outstanding)} onChange={setOutstanding} />
        <SliderInput label="Current Interest Rate (% p.a.)" value={currentRate} min={7} max={30} step={0.25}
          display={`${currentRate.toFixed(2)}%`} onChange={setCurrentRate} minLabel="7%" maxLabel="30%" />
        <SliderInput label="New Interest Rate (% p.a.)" value={newRate} min={6} max={currentRate} step={0.25}
          display={`${newRate.toFixed(2)}%`} onChange={setNewRate} minLabel="6%" maxLabel={`${currentRate}%`} />
        <SliderInput label="Remaining Tenure (months)" value={remainingTenure} min={12} max={360} step={12}
          display={`${remainingTenure} mo`} onChange={setRemainingTenure} />
        <SliderInput label="Processing Fee (%)" value={processingFee} min={0} max={3} step={0.1}
          display={`${processingFee.toFixed(1)}%`} onChange={setProcessingFee} minLabel="0%" maxLabel="3%" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <ResultCard label="Net Savings After Fee" value={formatINR(netSaving)} highlight />
        <ResultCard label="Monthly EMI Saving" value={formatINR(emiSaving)} />
        <ResultCard label="Total Gross Saving" value={formatINR(totalSaving)} />
        <ResultCard label="Current EMI" value={formatINR(currentEmi)} />
        <ResultCard label="New EMI" value={formatINR(newEmi)} />
        <ResultCard label="Processing Fee" value={formatINR(feeAmount)} />
      </div>

      {netSaving > 0 && (
        <button
          onClick={() => { setToolSource("balance-transfer"); router.push("/apply"); }}
          className="w-full shimmer-btn text-white font-semibold rounded-xl py-3 text-sm transition-all"
        >
          Transfer My Loan — Save {formatINR(netSaving)}
        </button>
      )}
    </div>
  );
}

