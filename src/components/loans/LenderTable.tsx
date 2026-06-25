"use client";

import { useRouter } from "next/navigation";
import { useLeadStore } from "@/store/leadStore";
import type { LenderRow, LoanSlug } from "@/types/loan";

export default function LenderTable({ lenders, loanType }: { lenders: LenderRow[]; loanType: LoanSlug }) {
  const router = useRouter();
  const setLoanType        = useLeadStore((s) => s.setLoanType);
  const setPreferredLender = useLeadStore((s) => s.setPreferredLender);

  function handleApply(lenderName: string) {
    setLoanType(loanType);
    setPreferredLender(lenderName);
    router.push('/apply');
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-blue-600/20 text-slate-300 border-b border-white/10">
            <th className="px-4 py-3 text-left font-semibold">Lender</th>
            <th className="px-4 py-3 text-left font-semibold">Interest Rate</th>
            <th className="px-4 py-3 text-left font-semibold">Processing Fee</th>
            <th className="px-4 py-3 text-left font-semibold">Max Amount</th>
            <th className="px-4 py-3 text-left font-semibold">Tenure</th>
            <th className="px-4 py-3 text-left font-semibold">Min CIBIL</th>
            <th className="px-4 py-3 text-center font-semibold">Apply</th>
          </tr>
        </thead>
        <tbody>
          {lenders.map((lender, i) => (
            <tr key={i} className={`border-t border-white/05 ${i % 2 === 0 ? "bg-white/02" : "bg-white/04"}`}>
              <td className="px-4 py-3 font-semibold text-white">{lender.name}</td>
              <td className="px-4 py-3 text-blue-400 font-semibold">{lender.interestRate}</td>
              <td className="px-4 py-3 text-slate-400">{lender.processingFee}</td>
              <td className="px-4 py-3 text-slate-400">{lender.maxAmount}</td>
              <td className="px-4 py-3 text-slate-400">{lender.tenure}</td>
              <td className="px-4 py-3 text-slate-400">{lender.minCibil}+</td>
              <td className="px-4 py-3 text-center">
                <button
                  onClick={() => handleApply(lender.name)}
                  className="shimmer-btn text-white text-xs font-semibold rounded-lg px-4 py-2 transition-all"
                >
                  Apply
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
