'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { Wallet, Home, Briefcase, Truck, Building2, Landmark, ArrowRight } from 'lucide-react';

const products = [
  {
    Icon: Wallet,
    name: 'Personal Loan',
    desc: 'For any personal need — travel, education, or emergencies.',
    href: '/loans/personal-loan',
    gradient: 'from-blue-500/20 to-indigo-500/10',
    iconBg: 'bg-blue-500/15 border-blue-500/20',
    iconColor: 'text-blue-400',
  },
  {
    Icon: Home,
    name: 'Home Loan',
    desc: 'Turn your dream home into reality with the best rates.',
    href: '/loans/home-loan',
    gradient: 'from-emerald-500/20 to-teal-500/10',
    iconBg: 'bg-emerald-500/15 border-emerald-500/20',
    iconColor: 'text-emerald-400',
  },
  {
    Icon: Briefcase,
    name: 'Business Loan',
    desc: 'Fuel your business growth with fast, flexible funding.',
    href: '/loans/business-loan',
    gradient: 'from-purple-500/20 to-violet-500/10',
    iconBg: 'bg-purple-500/15 border-purple-500/20',
    iconColor: 'text-purple-400',
  },
  {
    Icon: Truck,
    name: 'Commercial Vehicle Loan',
    desc: 'Finance trucks, buses, and fleet vehicles to grow your business.',
    href: '/loans/commercial-vehicle-loan',
    gradient: 'from-amber-500/20 to-orange-500/10',
    iconBg: 'bg-amber-500/15 border-amber-500/20',
    iconColor: 'text-amber-400',
  },
  {
    Icon: Building2,
    name: 'Loan Against Property',
    desc: 'Unlock your property’s value for large funding needs.',
    href: '/loans/loan-against-property',
    gradient: 'from-rose-500/20 to-pink-500/10',
    iconBg: 'bg-rose-500/15 border-rose-500/20',
    iconColor: 'text-rose-400',
  },
  {
    Icon: Landmark,
    name: 'Project Loan',
    desc: 'Long-term structured finance for large-scale projects.',
    href: '/loans/project-loan',
    gradient: 'from-cyan-500/20 to-sky-500/10',
    iconBg: 'bg-cyan-500/15 border-cyan-500/20',
    iconColor: 'text-cyan-400',
  },
];

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show:   (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.65, ease: EASE },
  }),
};

export default function ProductCards() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <motion.h2
            className="text-3xl md:text-4xl font-bold font-sora text-slate-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Find the Right Loan for You
          </motion.h2>
          <motion.p
            className="text-slate-500 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            Compare offers from 95+ lenders and get the best rate matched to your profile.
          </motion.p>
        </div>

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {products.map(({ Icon, name, desc, href, gradient, iconBg, iconColor }, i) => (
            <motion.div
              key={name}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              className="group relative bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4 overflow-hidden hover:border-blue-200 hover:shadow-[0_8px_40px_rgba(59,130,246,0.12)] transition-all duration-300"
            >
              {/* Gradient wash on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />

              <div className="relative">
                <div className={`w-12 h-12 rounded-xl ${iconBg} border flex items-center justify-center`}>
                  <Icon size={22} className={iconColor} />
                </div>
              </div>

              <div className="relative flex-1">
                <h3 className="font-semibold text-slate-800 font-sora mb-1.5 group-hover:text-slate-900 transition-colors">{name}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>

              <Link
                href={href}
                className="relative flex items-center gap-1.5 text-sm font-semibold text-[#145693] group-hover:gap-2.5 transition-all duration-200"
              >
                Check Eligibility
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
