import { UserCheck, Building2, Briefcase, CreditCard, BadgeIndianRupee, Calendar } from "lucide-react";
import type { EligibilityCriteria } from "@/types/loan";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  age:        Calendar,
  income:     BadgeIndianRupee,
  employment: Briefcase,
  cibil:      CreditCard,
  employer:   Building2,
  default:    UserCheck,
};

export default function EligibilityCards({ items }: { items: EligibilityCriteria[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item, i) => {
        const Icon = iconMap[item.icon ?? "default"] ?? iconMap.default;
        return (
          <div key={i} className="gradient-border-card p-5 flex gap-4 items-start hover:bg-white/03 transition-colors" style={{ background: 'rgba(255,255,255,0.03)' }}>
            <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center shrink-0">
              <Icon size={18} className="text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">{item.label}</p>
              <p className="text-sm font-semibold text-white">{item.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
