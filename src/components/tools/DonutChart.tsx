interface DonutChartProps {
  value1: number;
  value2: number;
  label1: string;
  label2: string;
  color1?: string;
  color2?: string;
}

export default function DonutChart({
  value1,
  value2,
  label1,
  label2,
  color1 = "#145693",
  color2 = "#f59e0b",
}: DonutChartProps) {
  const total = value1 + value2;
  const pct1 = total > 0 ? Math.round((value1 / total) * 100) : 50;

  return (
    <div className="flex items-center gap-6 justify-center">
      <div className="relative w-28 h-28 shrink-0">
        <div
          className="w-full h-full rounded-full"
          style={{
            background: `conic-gradient(${color1} 0% ${pct1}%, ${color2} ${pct1}% 100%)`,
          }}
        />
        <div className="absolute inset-3 rounded-full" style={{ backgroundColor: '#0A0F1E' }} />
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full shrink-0" style={{ background: color1 }} />
          <span className="text-slate-300">{label1}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full shrink-0" style={{ background: color2 }} />
          <span className="text-slate-300">{label2}</span>
        </div>
      </div>
    </div>
  );
}
