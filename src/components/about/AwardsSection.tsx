import { Trophy, Star, Award, BadgeCheck } from "lucide-react";

const awards = [
  { Icon: Trophy,     color: "text-amber-400",  bg: "bg-amber-500/10 border-amber-500/20",  award: "Best FinTech Startup 2023",  body: "Economic Times Startup Awards" },
  { Icon: Star,       color: "text-amber-400",  bg: "bg-amber-500/10 border-amber-500/20",  award: "Top 50 FinTech India",       body: "Inc42 FinTech Report 2023" },
  { Icon: Award,      color: "text-amber-400",  bg: "bg-amber-500/10 border-amber-500/20",  award: "Best Loan Marketplace",      body: "IAMAI Digital Awards 2022" },
  { Icon: BadgeCheck, color: "text-blue-400",   bg: "bg-blue-500/10 border-blue-500/20",    award: "RBI Registered",             body: "NBFC Partner — Compliant & Trusted" },
];

export default function AwardsSection() {
  return (
    <section className="py-16 px-6 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold font-sora text-slate-900 text-center mb-12">
          Awards &amp; Recognition
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {awards.map(({ Icon, color, bg, award, body }) => (
            <div key={award}
              className="bg-white rounded-2xl border border-slate-200 p-6 text-center hover:border-blue-200 hover:shadow-[0_8px_30px_rgba(59,130,246,0.08)] transition-all duration-300">
              <div className={`w-12 h-12 rounded-xl ${bg} border flex items-center justify-center mb-4 mx-auto`}>
                <Icon size={24} className={color} />
              </div>
              <p className="font-semibold text-slate-800 text-sm leading-snug mb-2">{award}</p>
              <p className="text-xs text-slate-500 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
