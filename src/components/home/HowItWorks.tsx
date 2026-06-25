'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, FileSearch, GitCompare, BadgeCheck } from 'lucide-react';

const steps = [
  {
    n: '01',
    Icon: FileSearch,
    title: 'Check Eligibility',
    desc: 'Enter basic details in under 2 minutes — no paperwork, no branch visits.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10 border-blue-500/20',
    glow: 'shadow-[0_0_30px_rgba(59,130,246,0.15)]',
  },
  {
    n: '02',
    Icon: GitCompare,
    title: 'Compare Offers',
    desc: 'Our system matches you with the best lenders based on your profile.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10 border-purple-500/20',
    glow: 'shadow-[0_0_30px_rgba(168,85,247,0.15)]',
  },
  {
    n: '03',
    Icon: BadgeCheck,
    title: 'Get Disbursed',
    desc: 'Loan money in your account within 24–48 hours after approval.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
    glow: 'shadow-[0_0_30px_rgba(52,211,153,0.15)]',
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-20 px-6 relative overflow-hidden" style={{ backgroundColor: '#0A0F1E' }}>
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/10 blur-[100px] pointer-events-none" />

      <div ref={ref} className="relative max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-bold font-sora text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Get Your Loan in{' '}
            <span className="gradient-text">3 Simple Steps</span>
          </motion.h2>
          <motion.p
            className="text-slate-400"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            No branch visits. No paperwork queues.
          </motion.p>
        </div>

        <div className="relative flex flex-col md:flex-row items-stretch gap-4 md:gap-0">
          {steps.map(({ n, Icon, title, desc, color, bg, glow }, i) => (
            <div key={n} className="flex-1 relative flex flex-col md:flex-row items-stretch">
              <motion.div
                className={`flex-1 gradient-border-card p-7 flex flex-col gap-4 ${glow} hover:bg-white/03 transition-colors duration-300`}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${bg} border flex items-center justify-center shrink-0`}>
                    <Icon size={18} className={color} />
                  </div>
                  <span className={`text-3xl font-bold font-sora opacity-30 ${color}`}>{n}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-white font-sora mb-2">{title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
                </div>
              </motion.div>

              {/* Connector arrow between cards */}
              {i < steps.length - 1 && (
                <div className="hidden md:flex items-center justify-center w-8 shrink-0 z-10">
                  <ArrowRight size={16} className="text-slate-600" />
                </div>
              )}
            </div>
          ))}
        </div>

        <motion.div
          className="flex justify-center mt-12"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, duration: 0.6 }}
        >
          <Link
            href="/apply"
            className="shimmer-btn flex items-center gap-2 text-white rounded-full px-8 py-3.5 font-semibold text-sm"
          >
            Start Now <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
