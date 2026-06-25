"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";

interface SliderInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (v: number) => void;
  minLabel?: string;
  maxLabel?: string;
  prefix?: string;
  suffix?: string;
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

export default function SliderInput({
  label, value, min, max, step, display, onChange, minLabel, maxLabel, prefix, suffix,
}: SliderInputProps) {
  const [editing, setEditing] = useState(false);
  const [raw, setRaw]         = useState("");

  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

  function handleType(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value;
    setRaw(v);
    const num = parseShorthand(v);
    if (!isNaN(num) && num >= min && num <= max) onChange(num);
  }

  function commitEdit() {
    const num = parseShorthand(raw);
    if (!isNaN(num)) onChange(Math.min(max, Math.max(min, num)));
    setEditing(false);
  }

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center gap-3">
        <span className="text-sm font-medium text-slate-400 shrink-0">{label}</span>

        {editing ? (
          <div className="flex items-center gap-1">
            {prefix && <span className="text-blue-400 text-sm font-bold">{prefix}</span>}
            <input
              autoFocus
              type="text"
              inputMode="decimal"
              value={raw}
              onChange={handleType}
              onBlur={commitEdit}
              onKeyDown={(e) => e.key === "Enter" && commitEdit()}
              className="w-32 text-right text-sm font-bold text-white bg-white/10 border border-blue-500/50 rounded-lg px-2 py-0.5 focus:outline-none focus:border-blue-400 appearance-none"
            />
            {suffix && <span className="text-blue-400 text-sm font-bold">{suffix}</span>}
          </div>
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
        <span>{minLabel ?? min.toLocaleString("en-IN")}</span>
        <span>{maxLabel ?? max.toLocaleString("en-IN")}</span>
      </div>
    </div>
  );
}
