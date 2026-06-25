import { ClipboardList, SearchCheck, BadgeCheck } from 'lucide-react';

const steps = [
  {
    n: '01',
    Icon: ClipboardList,
    title: 'Fill Your Details',
    desc: 'Quick 5-step form. Takes less than 3 minutes.',
  },
  {
    n: '02',
    Icon: SearchCheck,
    title: 'We Match Lenders',
    desc: 'Our engine matches your profile to 50+ banks instantly.',
  },
  {
    n: '03',
    Icon: BadgeCheck,
    title: 'Get Approved',
    desc: 'Receive offers, choose the best, and get disbursed.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
          <p className="text-slate-500">Three simple steps to your perfect loan.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map(({ n, Icon, title, desc }) => (
            <div key={n} className="glass-panel p-8 text-center flex flex-col items-center gap-4">
              <span className="text-5xl font-black text-slate-100">{n}</span>
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center -mt-8"
                style={{ background: 'rgba(37,99,235,0.08)' }}
              >
                <Icon size={26} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
              <p className="text-slate-500 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
