const milestones = [
  { year: "2021", desc: "Founded in Delhi. First 100 users in Week 1." },
  { year: "2022", desc: "Crossed ₹500 Cr in disbursals. 30+ lender partners." },
  { year: "2023", desc: "Launched AI-powered loan matching. 1M+ users milestone." },
  { year: "2024", desc: "95+ lenders. ₹12,400 Cr disbursed. Expansion to Tier 2 cities." },
];

export default function OurStory() {
  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        <div>
          <p className="text-[#145693] font-semibold text-xs uppercase tracking-widest mb-4">Our Story</p>
          <h2 className="text-3xl md:text-4xl font-bold font-sora text-slate-900 mb-6 leading-tight">
            Born from Frustration.<br />Built with Purpose.
          </h2>
          <div className="space-y-4 text-slate-600 leading-relaxed text-sm">
            <p>
              In 2021, our founders went through the painful experience of applying for a home
              loan — visiting 6 banks, submitting the same documents repeatedly, and still
              getting confusing, inconsistent offers.
            </p>
            <p>
              That experience became the spark for Zust Money. We built the platform we wished
              had existed — one that aggregates India&apos;s top lenders, compares offers
              transparently, and puts the borrower&apos;s interest first.
            </p>
            <p>
              Today, Zust Money is trusted by over 2.1 million Indians to find personal loans,
              home loans, and business loans — all in one place, all for free.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Our Journey</p>
          <div className="relative border-l-2 border-[#145693]/20 pl-6 space-y-8">
            {milestones.map((m) => (
              <div key={m.year} className="relative">
                <span className="absolute -left-[31px] top-1 w-3 h-3 bg-[#145693] rounded-full ring-4 ring-white" />
                <p className="text-sm font-bold font-sora text-[#145693] mb-1">{m.year}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
