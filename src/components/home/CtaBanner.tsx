'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';

export default function CtaBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-20 px-6 bg-slate-50">
      <motion.div
        ref={ref}
        className="max-w-6xl mx-auto relative rounded-2xl overflow-hidden"
        initial={{ opacity: 0, y: 32 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Dark cinematic bg */}
        <div className="absolute inset-0 bg-[#0A0F1E]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#145693]/40 via-transparent to-blue-600/20" />

        {/* Orbs */}
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-blue-500/20 blur-[60px] orb-float pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full bg-indigo-500/15 blur-[50px] orb-float-slow pointer-events-none" />

        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />

        <div className="relative px-8 py-14 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-xl">
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">Ready to get started?</p>
            <h2 className="text-3xl md:text-4xl font-bold font-sora text-white mb-4 leading-tight">
              Get the Best Loan Deal{' '}
              <span className="gradient-text">Today</span>
            </h2>
            <p className="text-slate-400 text-base leading-relaxed">
              Join 2.1 million Indians who found their perfect loan on Zust Money.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              href="/apply"
              className="shimmer-btn flex items-center justify-center gap-2 text-white font-semibold rounded-full px-7 py-3.5 text-sm"
            >
              Check My Eligibility <ArrowRight size={16} />
            </Link>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 border border-white/20 text-white rounded-full px-7 py-3.5 text-sm font-semibold hover:border-blue-400 hover:bg-white/05 transition-all duration-200"
            >
              <Phone size={15} /> Talk to an Expert
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
