import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import { CheckCircle2, Star, Shield, Users, TrendingUp, Gift } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Become a Member | Zust Money',
  description: 'Join Zust Money and get exclusive access to the best loan deals, lowest interest rates, and priority support from 50+ lenders.',
};

const perks = [
  {
    Icon: TrendingUp,
    title: 'Exclusive Rate Offers',
    desc: 'Members get access to pre-negotiated rates unavailable to the general public.',
  },
  {
    Icon: Star,
    title: 'Priority Processing',
    desc: 'Skip the queue. Your applications are fast-tracked with our partner lenders.',
  },
  {
    Icon: Shield,
    title: 'Free Credit Health Report',
    desc: 'Get a detailed CIBIL analysis and personalised tips to improve your score.',
  },
  {
    Icon: Gift,
    title: 'Cashback & Rewards',
    desc: 'Earn cashback on every loan disbursed through Zust Money.',
  },
  {
    Icon: Users,
    title: 'Dedicated Relationship Manager',
    desc: 'A personal finance advisor assigned to guide you through every step.',
  },
  {
    Icon: CheckCircle2,
    title: 'Zero Platform Fee',
    desc: 'No hidden charges. Our service is completely free for all members.',
  },
];

const plans = [
  {
    name: 'Basic',
    price: 'Free',
    highlight: false,
    features: ['Access to 50+ lenders', 'Loan comparison tool', 'Email support', 'Credit score check'],
  },
  {
    name: 'Premium',
    price: '₹499 / year',
    highlight: true,
    features: [
      'Everything in Basic',
      'Exclusive member-only rates',
      'Priority loan processing',
      'Dedicated relationship manager',
      'Free monthly credit report',
      'Cashback on disbursals',
    ],
  },
];

export default function BecomeAMemberPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-r from-[#145693] to-[#0c3966] text-white pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm text-white/80">
            <Star size={14} />
            Join 4.2 Lakh+ Members
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Unlock India&apos;s Best<br />Loan Deals
          </h1>
          <p className="text-lg text-white/75 max-w-xl mx-auto leading-relaxed">
            Become a Zust Money member and get exclusive rates, priority processing,
            and a dedicated advisor — all at zero cost.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <a
              href="#plans"
              className="bg-white text-[#145693] rounded-full px-8 py-3 font-semibold hover:bg-slate-100 transition-colors"
            >
              View Membership Plans
            </a>
            <a
              href="#perks"
              className="border border-white text-white rounded-full px-8 py-3 font-semibold hover:bg-white/10 transition-colors"
            >
              See All Perks
            </a>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section id="perks" className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Become a Member?</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Every member gets tools and benefits designed to save money and reduce friction.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map(({ Icon, title, desc }) => (
              <div key={title} className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 flex gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(37,99,235,0.08)' }}
                >
                  <Icon size={22} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">{title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Choose Your Plan</h2>
            <p className="text-slate-500">Start free. Upgrade when you need more.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 flex flex-col gap-6 ${
                  plan.highlight
                    ? 'bg-gradient-to-b from-[#145693] to-[#0c3966] text-white shadow-[0_8px_30px_rgba(20,86,147,0.3)]'
                    : 'bg-white border border-slate-200 shadow-sm text-slate-900'
                }`}
              >
                <div>
                  <p className={`text-sm font-medium mb-1 ${plan.highlight ? 'text-blue-200' : 'text-blue-600'}`}>
                    {plan.name}
                  </p>
                  <p className={`text-3xl font-bold ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>
                    {plan.price}
                  </p>
                </div>

                <ul className="space-y-3 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <CheckCircle2
                        size={16}
                        className={`shrink-0 mt-0.5 ${plan.highlight ? 'text-blue-200' : 'text-blue-600'}`}
                      />
                      <span className={plan.highlight ? 'text-white/85' : 'text-slate-600'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors ${
                    plan.highlight
                      ? 'bg-white text-[#145693] hover:bg-slate-100'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {plan.highlight ? 'Get Premium Access' : 'Start for Free'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer spacer handled by layout */}
    </>
  );
}
