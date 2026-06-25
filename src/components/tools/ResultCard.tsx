interface ResultCardProps {
  label: string;
  value: string;
  highlight?: boolean;
  subtext?: string;
}

export default function ResultCard({ label, value, highlight = false, subtext }: ResultCardProps) {
  return (
    <div className={`rounded-xl p-4 flex flex-col gap-1 ${
      highlight
        ? "bg-gradient-to-br from-blue-600 to-blue-700 border border-blue-500/30 shadow-[0_4px_20px_rgba(59,130,246,0.3)]"
        : "bg-white/05 border border-white/10"
    }`}>
      <p className={`text-xs font-medium ${highlight ? "text-blue-100" : "text-slate-500"}`}>{label}</p>
      <p className={`text-2xl font-bold font-sora ${highlight ? "text-white" : "text-blue-400"}`}>{value}</p>
      {subtext && (
        <p className={`text-xs ${highlight ? "text-blue-200" : "text-slate-500"}`}>{subtext}</p>
      )}
    </div>
  );
}
