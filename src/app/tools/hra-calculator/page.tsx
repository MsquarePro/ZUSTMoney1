"use client";

import { useState, useMemo } from "react";
import { formatINR } from "@/utils/format";
import ResultCard from "@/components/tools/ResultCard";

export default function HraCalculatorPage() {
  const [basicSalary, setBasicSalary] = useState(40000);
  const [hraReceived, setHraReceived] = useState(16000);
  const [rentPaid, setRentPaid] = useState(15000);
  const [isMetro, setIsMetro] = useState(true);

  const { exempt, taxable, rule1, rule2, rule3 } = useMemo(() => {
    const annualBasic = basicSalary * 12;
    const annualHra = hraReceived * 12;
    const annualRent = rentPaid * 12;
    const metroPct = isMetro ? 0.50 : 0.40;

    const rule1 = annualHra;
    const rule2 = metroPct * annualBasic;
    const rule3 = Math.max(0, annualRent - 0.10 * annualBasic);
    const exempt = Math.min(rule1, rule2, rule3);
    const taxable = annualHra - exempt;
    return { exempt: Math.round(exempt), taxable: Math.round(taxable), rule1, rule2: Math.round(rule2), rule3: Math.round(rule3) };
  }, [basicSalary, hraReceived, rentPaid, isMetro]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-sora text-white mb-1">HRA Exemption Calculator</h1>
        <p className="text-slate-400 text-sm">Calculate your HRA exemption under Section 10(13A) of the Income Tax Act.</p>
      </div>

      <div className="gradient-border-card p-6 space-y-5" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {[
            { label: "Monthly Basic Salary (₹)", value: basicSalary, set: setBasicSalary },
            { label: "Monthly HRA Received (₹)", value: hraReceived, set: setHraReceived },
            { label: "Monthly Rent Paid (₹)", value: rentPaid, set: setRentPaid },
          ].map(({ label, value, set }) => (
            <div key={label}>
              <label className="block text-sm font-medium text-slate-700 mb-2">{label}</label>
              <input type="number" value={value} onChange={(e) => set(Number(e.target.value))}
                className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#145693]" />
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">City Type</label>
            <div className="flex gap-3">
              {[true, false].map((v) => (
                <button key={String(v)} onClick={() => setIsMetro(v)}
                  className={`flex-1 py-3 rounded-lg text-sm font-medium border transition-colors ${isMetro === v ? "bg-[#145693] text-white border-[#145693]" : "border-slate-200 text-slate-600"}`}>
                  {v ? "Metro" : "Non-Metro"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
        <ResultCard label="HRA Exempt (Annual)" value={formatINR(exempt)} highlight />
        <ResultCard label="HRA Taxable (Annual)" value={formatINR(taxable)} />
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
        <p className="text-sm font-bold text-slate-700 mb-4">HRA Exemption is Minimum of:</p>
        <div className="space-y-3">
          {[
            { label: "1. Actual HRA Received", value: formatINR(rule1) },
            { label: `2. ${isMetro ? "50%" : "40%"} of Basic Salary`, value: formatINR(rule2) },
            { label: "3. Rent Paid − 10% of Basic", value: formatINR(rule3) },
          ].map((r) => (
            <div key={r.label} className="flex justify-between text-sm">
              <span className="text-slate-300">{r.label}</span>
              <span className="font-semibold text-slate-800">{r.value}</span>
            </div>
          ))}
          <div className="flex justify-between text-sm border-t border-slate-100 pt-3 font-bold">
            <span className="text-[#145693]">Exempt Amount</span>
            <span className="text-[#145693]">{formatINR(exempt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}


