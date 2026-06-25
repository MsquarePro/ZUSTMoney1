import { ShieldCheck, Star, Award, Users } from 'lucide-react';

const stats = [
  { Icon: ShieldCheck, label: '256-bit SSL Encrypted' },
  { Icon: Star, label: '4.8/5 Rating · 12,000+ Reviews' },
  { Icon: Award, label: 'RBI Registered Partner' },
  { Icon: Users, label: '4.2 Lakh+ Customers' },
];

export default function TrustBar() {
  return (
    <section className="border-y border-slate-200 bg-white py-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {stats.map(({ Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-slate-600 text-sm">
              <Icon size={16} className="text-blue-600 shrink-0" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
