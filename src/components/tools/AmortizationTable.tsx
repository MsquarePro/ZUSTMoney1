import { formatINR } from "@/utils/format";

export interface AmortizationRow {
  year: number;
  openingBalance: number;
  principal: number;
  interest: number;
  closingBalance: number;
}

export default function AmortizationTable({ rows }: { rows: AmortizationRow[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-blue-600/20 text-slate-300 border-b border-white/10">
            <th className="px-4 py-3 text-left font-semibold">Year</th>
            <th className="px-4 py-3 text-right font-semibold">Opening Balance</th>
            <th className="px-4 py-3 text-right font-semibold">Principal</th>
            <th className="px-4 py-3 text-right font-semibold">Interest</th>
            <th className="px-4 py-3 text-right font-semibold">Closing Balance</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.year} className={`border-t border-white/05 ${i % 2 === 0 ? "bg-white/02" : "bg-white/04"}`}>
              <td className="px-4 py-3 text-slate-300 font-medium">{row.year}</td>
              <td className="px-4 py-3 text-slate-400 text-right">{formatINR(Math.round(row.openingBalance))}</td>
              <td className="px-4 py-3 text-blue-400 font-semibold text-right">{formatINR(Math.round(row.principal))}</td>
              <td className="px-4 py-3 text-amber-400 font-semibold text-right">{formatINR(Math.round(row.interest))}</td>
              <td className="px-4 py-3 text-slate-400 text-right">{formatINR(Math.round(row.closingBalance))}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
