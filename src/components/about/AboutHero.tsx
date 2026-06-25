const stats = [
  { value: "₹12,400+ Cr", label: "Total Disbursed" },
  { value: "95+ Lenders",  label: "Trusted Partners" },
  { value: "2.1M+",        label: "Happy Customers" },
];

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden min-h-[480px] flex items-center justify-center px-6 py-24" style={{ backgroundColor: '#0A0F1E' }}>
      {/* Ambient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#145693]/30 via-transparent to-blue-600/15 pointer-events-none" />
      <div className="absolute -top-20 left-1/4 w-80 h-80 rounded-full bg-blue-500/15 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-60 h-60 rounded-full bg-indigo-500/10 blur-[60px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div className="relative max-w-4xl mx-auto text-center">
        <span className="inline-block bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs px-4 py-1.5 rounded-full mb-6 font-medium">
          India&apos;s Trusted Loan Marketplace
        </span>

        <h1 className="text-4xl md:text-5xl font-bold font-sora text-white mb-6 leading-tight">
          We&apos;re on a Mission to Make<br />
          Borrowing <span className="gradient-text">Simple &amp; Fair</span>
        </h1>

        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
          Zust Money connects millions of Indians with the right loan, at the right rate,
          from the right lender — in minutes, not days.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {stats.map((s) => (
            <div key={s.label} className="gradient-border-card px-7 py-4 text-center min-w-[160px]">
              <p className="text-2xl font-bold font-sora gradient-text">{s.value}</p>
              <p className="text-slate-400 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
