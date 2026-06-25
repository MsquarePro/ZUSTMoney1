"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator } from "lucide-react";

const toolGroups = [
  {
    label: "Calculators",
    tools: [
      { label: "EMI Calculator",         href: "/tools/emi-calculator",  icon: Calculator },
    ],
  },
];

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex gap-6">
      {/* Sidebar */}
      <aside className="w-60 shrink-0 hidden lg:block">
        <div className="sticky top-20 rounded-xl border border-white/08 overflow-hidden" style={{ background: '#0D1B35' }}>
          {toolGroups.map((group) => (
            <div key={group.label}>
              <p className="px-4 py-3 text-xs font-bold text-blue-400/60 uppercase tracking-widest border-b border-white/08">
                {group.label}
              </p>
              {group.tools.map(({ label, href, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-3 px-4 py-3 text-sm transition-all duration-150 border-b border-white/05 last:border-0 ${
                    pathname === href
                      ? "bg-blue-500/15 text-blue-400 font-semibold border-r-2 border-r-blue-400"
                      : "text-slate-400 hover:bg-white/05 hover:text-white"
                  }`}
                >
                  <Icon size={15} className="shrink-0" />
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}
