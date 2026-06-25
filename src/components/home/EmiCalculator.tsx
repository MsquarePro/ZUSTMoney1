"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, useInView } from "framer-motion";
import { Pencil } from "lucide-react";
import { useLeadStore } from "@/store/leadStore";

function calcEMI(principal: number, annualRate: number, tenureMonths: number): number {
  const r = annualRate / 100 / 12;
  const n = tenureMonths;
  if (r === 0) return principal / n;
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

function friendlyAmount(v: number) {
  if (v >= 1_00_00_000) return `₹${(v / 1_00_00_000).toFixed(v % 1_00_00_000 === 0 ? 0 : 2)} Cr`;
  if (v >= 1_00_000)    return `₹${(v / 1_00_000).toFixed(v % 1_00_000 === 0 ? 0 : 1)} L`;
  return `₹${v.toLocaleString("en-IN")}`;
}

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  minLabel: string;
  maxLabel: string;
  onChange: (v: number) => void;
}

function parseShorthand(s: string): number {
  const t = s.trim().toLowerCase();
  const base = parseFloat(t);
  if (isNaN(base)) return NaN;
  if (t.endsWith("cr"))  return base * 1_00_00_000;
  if (t.endsWith("l"))   return base * 1_00_000;
  if (t.endsWith("k"))   return base * 1_000;
  return base;
}

function Slider({ label, value, min, max, step, display, minLabel, maxLabel, onChange }: SliderProps) {
  const [editing, setEditing] = useState(false);
  const [raw, setRaw]         = useState("");
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

  function handleType(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value;
    setRaw(v);
    const num = parseShorthand(v);
    if (!isNaN(num) && num >= min && num <= max) onChange(num);
  }

  function commit() {
    const num = parseShorthand(raw);
    if (!isNaN(num)) onChange(Math.min(max, Math.max(min, num)));
    setEditing(false);
  }

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center gap-3">
        <span className="text-sm text-slate-400 shrink-0">{label}</span>
        {editing ? (
          <input
            autoFocus
            type="text"
            inputMode="decimal"
            value={raw}
            onChange={handleType}
            onBlur={commit}
            onKeyDown={(e) => e.key === "Enter" && commit()}
            className="w-28 text-right text-sm font-bold text-white bg-white/10 border border-blue-500/50 rounded-lg px-2 py-0.5 focus:outline-none focus:border-blue-400 appearance-none"
          />
        ) : (
          <button
            onClick={() => { setRaw(String(value)); setEditing(true); }}
            className="group flex items-center gap-1.5 text-sm font-bold text-white bg-blue-500/15 hover:bg-blue-500/25 px-3 py-1 rounded-lg transition-colors cursor-text border border-blue-500/40 hover:border-blue-400"
            title="Click to type a value"
          >
            {display}
            <Pencil size={12} className="text-blue-400 opacity-70 group-hover:opacity-100 transition-opacity" />
          </button>
        )}
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(to right, #3B82F6 0%, #3B82F6 ${pct}%, rgba(255,255,255,0.1) ${pct}%, rgba(255,255,255,0.1) 100%)`,
        }}
      />
      <div className="flex justify-between text-xs text-slate-600">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}

export default function EmiCalculator() {
  const [amount, setAmount] = useState(1000000);
  const [rate,   setRate]   = useState(10.5);
  const [tenure, setTenure] = useState(60);   // months — same as tools page

  const router = useRouter();
  const setLoanDetails = useLeadStore((s) => s.setLoanDetails);

  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const emi           = calcEMI(amount, rate, tenure);
  const totalPayable  = emi * tenure;
  const totalInterest = totalPayable - amount;
  const principalPct  = Math.round((amount / totalPayable) * 100);

  function handleApply() {
    setLoanDetails({ loanAmount: amount, tenure });
    router.push("/apply");
  }

  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <motion.h2
            className="text-3xl md:text-4xl font-bold font-sora text-slate-900 mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Calculate Your EMI Instantly
          </motion.h2>
          <motion.p
            className="text-slate-500"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            Drag the sliders or click any value to type it directly.
          </motion.p>
        </div>

        <motion.div
          ref={ref}
          className="rounded-2xl overflow-hidden shadow-[0_8px_60px_rgba(0,0,0,0.15)] border border-slate-200"
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* Left — dark inputs panel */}
            <div className="bg-[#0A0F1E] p-8 space-y-8">
              <div>
                <h3 className="text-white font-semibold font-sora mb-1">Loan Details</h3>
                <p className="text-slate-500 text-xs">Drag sliders or click a value to type it</p>
              </div>
              <Slider
                label="Loan Amount"
                value={amount}
                min={50000}
                max={5000000000}
                step={50000}
                display={friendlyAmount(amount)}
                minLabel="₹50K"
                maxLabel="₹500 Cr"
                onChange={setAmount}
              />
              <Slider
                label="Interest Rate (p.a.)"
                value={rate}
                min={5}
                max={30}
                step={0.1}
                display={`${rate.toFixed(1)}%`}
                minLabel="5%"
                maxLabel="30%"
                onChange={setRate}
              />
              <Slider
                label="Tenure (months)"
                value={tenure}
                min={6}
                max={480}
                step={6}
                display={`${tenure} mo`}
                minLabel="6 mo"
                maxLabel="40 yr"
                onChange={setTenure}
              />
            </div>

            {/* Right — light results panel */}
            <div className="bg-white p-8 flex flex-col gap-7 justify-between">
              <div>
                <p className="text-sm text-slate-500 mb-1">Monthly EMI</p>
                <p className="text-5xl font-bold font-sora text-[#145693]">
                  ₹{Math.round(emi).toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-slate-400 mt-1">for {tenure} months at {rate.toFixed(1)}% p.a.</p>
              </div>

              {/* Donut */}
              <div className="flex items-center gap-8">
                <div className="relative w-28 h-28 shrink-0">
                  <div
                    className="w-full h-full rounded-full"
                    style={{
                      background: `conic-gradient(#145693 0% ${principalPct}%, #F59E0B ${principalPct}% 100%)`,
                    }}
                  />
                  <div className="absolute inset-3 rounded-full bg-white flex items-center justify-center">
                    <span className="text-xs font-bold text-slate-600 text-center leading-tight">
                      {principalPct}%<br /><span className="font-normal text-slate-400">Principal</span>
                    </span>
                  </div>
                </div>

                <div className="space-y-3 text-sm flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#145693]" />
                      <span className="text-slate-600">Principal</span>
                    </div>
                    <span className="font-semibold text-slate-800">{friendlyAmount(amount)}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-amber-400" />
                      <span className="text-slate-600">Interest</span>
                    </div>
                    <span className="font-semibold text-slate-800">{friendlyAmount(Math.round(totalInterest))}</span>
                  </div>
                  <div className="border-t border-slate-100 pt-2 flex items-center justify-between gap-2">
                    <span className="text-slate-500 font-medium">Total Payable</span>
                    <span className="font-bold text-slate-900">{friendlyAmount(Math.round(totalPayable))}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleApply}
                className="w-full shimmer-btn text-white font-semibold rounded-xl py-3.5 text-sm transition-all duration-300"
              >
                Apply Now — Get Best Rate
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
