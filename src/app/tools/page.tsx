import Link from "next/link";
import { Calculator } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Financial Calculators & Tools | Zust Money",
  description: "Free financial calculators — EMI Calculator. Make smarter money decisions.",
};

const toolGroups = [
  {
    label: "Calculators",
    tools: [
      { label: "EMI Calculator",        desc: "Calculate your monthly loan instalment", href: "/tools/emi-calculator",  icon: Calculator },
    ],
  },
];

export default function ToolsHubPage() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold font-sora text-white mb-2">Financial Calculators</h1>
        <p className="text-slate-400">All the tools you need to make smarter financial decisions — free, instant, and accurate.</p>
      </div>

      {toolGroups.map((group) => (
        <div key={group.label}>
          <h2 className="text-sm font-bold text-blue-400/70 uppercase tracking-widest mb-4">{group.label}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {group.tools.map(({ label, desc, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="gradient-border-card p-5 hover:bg-white/05 transition-all duration-200 group flex gap-4 items-start"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center shrink-0 group-hover:bg-blue-500/25 transition-colors">
                  <Icon size={18} className="text-blue-400" />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm group-hover:text-blue-400 transition-colors">{label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
