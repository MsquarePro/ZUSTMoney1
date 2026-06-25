"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface Stat { prefix: string; value: number; suffix: string; label: string; }

const stats: Stat[] = [
  { prefix: "₹", value: 12400, suffix: " Cr+", label: "Loans Disbursed" },
  { prefix: "",   value: 2.1,   suffix: "M+",   label: "Customers Served" },
  { prefix: "",   value: 95,    suffix: "+",     label: "Lending Partners" },
  { prefix: "",   value: 4.8,   suffix: " ★",   label: "Average Rating" },
];

function Counter({ stat }: { stat: Stat }) {
  const [display, setDisplay] = useState(0);
  const objRef    = useRef({ value: 0 });
  const elRef     = useRef<HTMLDivElement>(null);
  const animated  = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          objRef.current.value = 0;
          gsap.to(objRef.current, {
            value: stat.value,
            duration: 2,
            ease: "power2.out",
            onUpdate: () => setDisplay(objRef.current.value),
          });
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [stat.value]);

  const formatted = stat.value % 1 !== 0 ? display.toFixed(1) : Math.round(display).toLocaleString("en-IN");

  return (
    <div ref={elRef} className="text-center px-8 py-6">
      <p className="text-4xl md:text-5xl font-bold font-sora gradient-text tabular-nums">
        {stat.prefix}{formatted}{stat.suffix}
      </p>
      <p className="text-slate-400 text-sm mt-2 font-medium">{stat.label}</p>
    </div>
  );
}

export default function NumbersCounter() {
  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold font-sora text-slate-900 mb-3">
            Zust Money by the Numbers
          </h2>
          <p className="text-slate-500 text-lg">Real impact. Real people. Real numbers.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 divide-y-2 lg:divide-y-0 lg:divide-x-2 divide-slate-200 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {stats.map((stat) => (
            <Counter key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
