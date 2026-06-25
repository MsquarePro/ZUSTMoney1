"use client";

import { useState, useMemo } from "react";
import { formatINR } from "@/utils/format";
import ResultCard from "@/components/tools/ResultCard";

export default function SalaryCalculatorPage() {
  const [ctc, setCtc] = useState(1200000);
  const [bonus, setBonus] = useState(100000);
  const [epfEmployee, setEpfEmployee] = useState(true);
  const [professionalTax, setProfessionalTax] = useState(2400);

  const {
    basicSalary, hra, specialAllowance, epfContribution,
    grossMonthly, netMonthly, annualTakeHome,
  } = useMemo(() => {
    const annualCTC = ctc;
    const basicSalary = Math.round(annualCTC * 0.40 / 12);
    const hra = Math.round(basicSalary * 0.50);
    const epfContribution = epfEmployee ? Math.round(basicSalary * 0.12) : 0;
    const grossMonthly = Math.round(annualCTC / 12);
    const specialAllowance = grossMonthly - basicSalary - hra - epfContribution;

    const monthlyPT = Math.round(professionalTax / 12);
    const netMonthly = grossMonthly - epfContribution - monthlyPT;

    return {
      basicSalary,
      hra,
      specialAllowance: Math.max(0, specialAllowance),
      epfContribution,
      grossMonthly,
      netMonthly: Math.round(netMonthly),
      annualTakeHome: Math.round(netMonthly * 12),
    };
  }, [ctc, bonus, epfEmployee, professionalTax]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">Salary Calculator</h1>
        <p className="text-slate-400 text-sm">Break down your CTC to understand your in-hand monthly salary.</p>
      </div>

      <div className="gradient-border-card p-6 space-y-5" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Annual CTC (₹)</label>
            <input type="number" value={ctc} onChange={(e) => setCtc(Number(e.target.value))}
              className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#145693]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Annual Bonus (₹)</label>
            <input type="number" value={bonus} onChange={(e) => setBonus(Number(e.target.value))}
              className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#145693]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Professional Tax (₹/year)</label>
            <input type="number" value={professionalTax} onChange={(e) => setProfessionalTax(Number(e.target.value))}
              className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#145693]" />
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" id="epf" checked={epfEmployee} onChange={(e) => setEpfEmployee(e.target.checked)}
              className="w-4 h-4 accent-[#145693]" />
            <label htmlFor="epf" className="text-sm font-medium text-slate-700">EPF Employee Contribution (12% of Basic)</label>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <ResultCard label="Monthly In-Hand" value={formatINR(netMonthly)} highlight />
        <ResultCard label="Annual Take-Home" value={formatINR(annualTakeHome)} />
        <ResultCard label="Gross Monthly" value={formatINR(grossMonthly)} />
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
        <p className="text-sm font-bold text-slate-700 mb-4">Monthly Salary Breakdown</p>
        <div className="space-y-2 text-sm">
          {[
            { label: "Basic Salary", value: formatINR(basicSalary), type: "earn" },
            { label: "HRA (50% of Basic)", value: formatINR(hra), type: "earn" },
            { label: "Special Allowance", value: formatINR(specialAllowance), type: "earn" },
            { label: "EPF Deduction", value: `− ${formatINR(epfContribution)}`, type: "ded" },
            { label: "Professional Tax", value: `− ${formatINR(Math.round(professionalTax / 12))}`, type: "ded" },
          ].map((row) => (
            <div key={row.label} className="flex justify-between">
              <span className="text-slate-500">{row.label}</span>
              <span className={`font-semibold ${row.type === "ded" ? "text-red-500" : "text-slate-800"}`}>{row.value}</span>
            </div>
          ))}
          <div className="border-t border-slate-100 pt-3 flex justify-between font-bold">
            <span className="text-[#145693]">Net Monthly</span>
            <span className="text-[#145693]">{formatINR(netMonthly)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}


