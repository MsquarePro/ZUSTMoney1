import { ShieldCheck, Zap, BarChart2, Lock, Users, TrendingUp } from "lucide-react";

const cards = [
  { Icon: ShieldCheck, title: "100% Free, Always",        desc: "No hidden charges. No middlemen. Comparing loans and applying is completely free for borrowers.", color: "text-blue-400",    bg: "bg-blue-500/10 border-blue-500/20" },
  { Icon: Zap,         title: "60-Second Check",           desc: "Enter basic details and instantly know your eligibility across 95+ lenders — no hard credit inquiry.", color: "text-amber-400",   bg: "bg-amber-500/10 border-amber-500/20" },
  { Icon: BarChart2,   title: "Unbiased Comparisons",      desc: "We show you all eligible offers ranked by total cost — not by who pays us the most commission.",    color: "text-purple-400",  bg: "bg-purple-500/10 border-purple-500/20" },
  { Icon: Lock,        title: "Bank-Grade Security",        desc: "256-bit SSL encryption. Your data is never sold. RBI-compliant data handling at every step.",        color: "text-green-400",   bg: "bg-green-500/10 border-green-500/20" },
  { Icon: Users,       title: "Expert Loan Advisors",       desc: "Real humans, not bots. Our advisors are available 6 days a week to guide you through the process.",   color: "text-sky-400",     bg: "bg-sky-500/10 border-sky-500/20" },
  { Icon: TrendingUp,  title: "AI-Powered Matching",        desc: "Our algorithm analyses 90+ parameters to match you with the lender most likely to approve you.",     color: "text-indigo-400",  bg: "bg-indigo-500/10 border-indigo-500/20" },
];

export default function WhyZustMoney() {
  return (
    <section className="py-20 px-6" style={{ backgroundColor: '#0A0F1E' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold font-sora text-white mb-4">
            Why <span className="gradient-text">2.1 Million Indians</span> Choose Us
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            We&apos;re not just a comparison tool. We&apos;re your financial co-pilot.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map(({ Icon, title, desc, color, bg }) => (
            <div key={title} className="gradient-border-card p-6 hover:bg-white/03 transition-colors duration-300">
              <div className={`w-11 h-11 rounded-xl ${bg} border flex items-center justify-center mb-4`}>
                <Icon size={22} className={color} />
              </div>
              <h3 className="font-semibold text-white mb-2">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
