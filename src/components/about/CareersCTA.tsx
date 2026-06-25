import { MapPin, ArrowRight } from "lucide-react";

interface Role { title: string; dept: string; deptStyle: string; location: string; }

const roles: Role[] = [
  { title: "Senior Full Stack Engineer",  dept: "Engineering", deptStyle: "bg-blue-500/15 text-blue-400 border border-blue-500/20",   location: "Remote India" },
  { title: "Product Manager — Loans",     dept: "Product",     deptStyle: "bg-purple-500/15 text-purple-400 border border-purple-500/20", location: "Delhi NCR" },
  { title: "Growth Marketing Lead",       dept: "Marketing",   deptStyle: "bg-green-500/15 text-green-400 border border-green-500/20",  location: "Mumbai" },
];

export default function CareersCTA() {
  return (
    <section id="careers" className="py-20 px-6" style={{ backgroundColor: '#0A0F1E' }}>
      <div className="relative overflow-hidden max-w-6xl mx-auto gradient-border-card p-10 md:p-14">
        <div className="absolute inset-0 bg-gradient-to-br from-[#145693]/20 via-transparent to-indigo-600/10 pointer-events-none" />
        <div className="absolute -top-12 -right-12 w-60 h-60 rounded-full bg-blue-500/10 blur-[60px] pointer-events-none" />

        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

          <div>
            <span className="inline-block bg-green-500/15 border border-green-500/20 text-green-400 text-xs font-semibold px-3 py-1 rounded-full mb-5">
              We&apos;re Hiring
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-sora text-white mb-5 leading-tight">
              Want to Build the Future of{' '}
              <span className="gradient-text">Lending in India?</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6 text-sm">
              We&apos;re a team of 120+ passionate builders across Delhi, Mumbai and Bangalore.
              If you love solving hard problems and want real ownership — we&apos;d love to meet you.
            </p>
            <p className="text-sm font-semibold text-blue-400">
              12 open positions across Engineering, Product &amp; Growth
            </p>
          </div>

          <div>
            <div className="space-y-3 mb-5">
              {roles.map((role) => (
                <div key={role.title}
                  className="bg-white/04 rounded-xl border border-white/08 p-4 flex items-center justify-between gap-4 hover:border-white/15 transition-colors">
                  <div className="min-w-0">
                    <p className="font-semibold text-white text-sm truncate">{role.title}</p>
                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${role.deptStyle}`}>{role.dept}</span>
                      <span className="flex items-center gap-1 text-xs text-slate-500">
                        <MapPin size={11} />{role.location}
                      </span>
                    </div>
                  </div>
                  <a href="#" className="shrink-0 flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap">
                    View Role <ArrowRight size={13} />
                  </a>
                </div>
              ))}
            </div>

            <a href="#"
              className="inline-flex items-center gap-2 border border-white/20 text-slate-300 rounded-full px-6 py-2.5 text-sm font-semibold hover:border-blue-400 hover:text-white transition-all">
              View All Openings <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
