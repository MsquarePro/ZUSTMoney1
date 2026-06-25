import { FileText } from "lucide-react";

export default function DocumentsList({ documents }: { documents: string[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {documents.map((doc, i) => (
        <div key={i} className="flex items-center gap-3 gradient-border-card px-4 py-3 hover:bg-white/03 transition-colors" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/20 flex items-center justify-center shrink-0">
            <FileText size={15} className="text-blue-400" />
          </div>
          <span className="text-sm text-slate-300">{doc}</span>
        </div>
      ))}
    </div>
  );
}
