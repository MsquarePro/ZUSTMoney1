'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Shield } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const stagger = {
  show: { transition: { staggerChildren: 0.13 } },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">

      {/* Background image */}
      <Image
        src="/hero-bg.png"
        alt=""
        fill
        priority
        className="object-cover object-center"
        style={{ zIndex: 0 }}
      />

      {/* Overlay: dark on left for text readability, lighter on right to show the image */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to right, rgba(10,15,30,0.90) 0%, rgba(10,15,30,0.80) 45%, rgba(10,15,30,0.40) 100%)',
          zIndex: 1,
        }}
      />

      {/* Ambient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
        <div className="orb-float pulse-glow absolute top-[15%] left-[8%] w-72 h-72 rounded-full bg-blue-600/20 blur-[80px]" />
        <div className="orb-float-slow pulse-glow absolute bottom-[20%] right-[10%] w-96 h-96 rounded-full bg-blue-500/15 blur-[100px]" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[55%] left-[45%] w-48 h-48 rounded-full bg-indigo-500/10 blur-[60px]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 w-full py-24" style={{ zIndex: 3 }}>

        {/* Copy */}
        <motion.div
          className="space-y-8 max-w-2xl"
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={fadeUp}
            className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 text-sm text-blue-300"
          >
            <Shield size={14} className="text-blue-400" />
            RBI Registered Partner &bull; 100% Secure
          </motion.div>

          <motion.h1 variants={fadeUp}
            className="text-4xl md:text-6xl font-bold leading-tight tracking-tight text-white"
          >
            Money is Not a{' '}
            <span className="gradient-text">Problem Anymore.</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="text-lg text-slate-400 leading-relaxed max-w-lg">
            Compare 50+ lenders in 60 seconds. Personal, Business, Home Loans —
            all in one place.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/apply"
              className="shimmer-btn flex items-center justify-center gap-2 text-white rounded-full px-8 py-3.5 font-semibold text-sm"
            >
              Apply for a Loan <ArrowRight size={18} />
            </Link>
          </motion.div>

          <motion.div variants={fadeUp}
            className="flex items-center gap-4 text-slate-500 text-sm pt-2"
          >
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
              No credit score impact
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 inline-block" />
              Instant comparison
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 inline-block" />
              100% Free
            </span>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
