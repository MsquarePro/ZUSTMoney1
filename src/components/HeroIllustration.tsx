'use client';

import { motion } from 'framer-motion';

export default function HeroIllustration() {
  return (
    <div className="relative w-full max-w-md mx-auto select-none" style={{ height: 420 }}>

      {/* ── Glow behind card ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-64 h-64 rounded-full bg-blue-500/20 blur-[60px]" />
      </div>

      {/* ── Main dashboard card ── */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 rounded-2xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.5)]"
        style={{ background: 'linear-gradient(160deg, #0D1B35 0%, #0A0F1E 100%)', border: '1px solid rgba(255,255,255,0.10)' }}
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Card header */}
        <div className="px-5 pt-5 pb-4 border-b border-white/08">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-slate-400 font-medium">Loan Offers for You</span>
            <span className="text-xs bg-green-500/15 text-green-400 border border-green-500/20 px-2 py-0.5 rounded-full font-semibold">Live</span>
          </div>
          <p className="text-white font-bold text-lg font-sora">₹10,00,000</p>
          <p className="text-slate-500 text-xs mt-0.5">Personal Loan · 5 Year Tenure</p>
        </div>

        {/* Lender rows */}
        {[
          { name: 'HDFC Bank',     rate: '10.5%', emi: '₹21,494', badge: 'Best Rate', badgeCls: 'bg-blue-500/15 text-blue-400 border-blue-500/20' },
          { name: 'ICICI Bank',    rate: '11.0%', emi: '₹21,742', badge: null, badgeCls: '' },
          { name: 'Bajaj Finserv', rate: '12.5%', emi: '₹22,497', badge: null, badgeCls: '' },
        ].map((row, i) => (
          <motion.div
            key={row.name}
            className="flex items-center justify-between px-5 py-3 border-b border-white/05 last:border-0"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3">
              {/* Bank logo placeholder */}
              <div className="w-8 h-8 rounded-lg bg-white/08 border border-white/10 flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-xs">{row.name[0]}</span>
              </div>
              <div>
                <p className="text-white text-xs font-semibold leading-none">{row.name}</p>
                <p className="text-slate-500 text-xs mt-0.5">{row.rate} p.a.</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white text-xs font-bold">{row.emi}<span className="text-slate-500 font-normal">/mo</span></p>
              {row.badge && (
                <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full border ${row.badgeCls}`}>{row.badge}</span>
              )}
            </div>
          </motion.div>
        ))}

        {/* Apply button inside card */}
        <motion.div
          className="px-5 py-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.5 }}
        >
          <div className="w-full rounded-xl py-2.5 text-center text-xs font-semibold text-white shimmer-btn cursor-pointer">
            Apply for Best Rate →
          </div>
        </motion.div>
      </motion.div>

      {/* ── Floating chip: Approval ── */}
      <motion.div
        className="absolute top-6 right-2 rounded-2xl px-4 py-3 shadow-xl"
        style={{ background: 'rgba(13,27,53,0.95)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)' }}
        initial={{ opacity: 0, y: -16, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2.5 7L5.5 10L11.5 4" stroke="#4ade80" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <p className="text-white text-xs font-semibold leading-none">Pre-Approved</p>
            <p className="text-slate-400 text-[10px] mt-0.5">No hard inquiry</p>
          </div>
        </div>
      </motion.div>

      {/* ── Floating chip: EMI saved ── */}
      <motion.div
        className="absolute bottom-10 left-0 rounded-2xl px-4 py-3 shadow-xl"
        style={{ background: 'rgba(13,27,53,0.95)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)' }}
        initial={{ opacity: 0, x: -16, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ delay: 1.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1v12M4 9l3 3 3-3" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <p className="text-white text-xs font-semibold leading-none">Save ₹3.2L</p>
            <p className="text-slate-400 text-[10px] mt-0.5">vs. bank direct</p>
          </div>
        </div>
      </motion.div>

      {/* ── Floating chip: CIBIL score ── */}
      <motion.div
        className="absolute top-12 left-0 rounded-2xl px-4 py-3 shadow-xl"
        style={{ background: 'rgba(13,27,53,0.95)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)' }}
        initial={{ opacity: 0, x: -16, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ delay: 1.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-2.5">
          {/* Mini donut */}
          <svg width="32" height="32" viewBox="0 0 32 32">
            <circle cx="16" cy="16" r="12" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
            <circle cx="16" cy="16" r="12" fill="none" stroke="#3B82F6" strokeWidth="4"
              strokeDasharray="75.4" strokeDashoffset="18" strokeLinecap="round"
              transform="rotate(-90 16 16)" />
            <text x="16" y="20" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">780</text>
          </svg>
          <div>
            <p className="text-white text-xs font-semibold leading-none">CIBIL Score</p>
            <p className="text-green-400 text-[10px] mt-0.5 font-medium">Excellent ↑</p>
          </div>
        </div>
      </motion.div>

      {/* ── Mini bar chart (bottom right) ── */}
      <motion.div
        className="absolute bottom-6 right-2 rounded-2xl px-4 py-3 shadow-xl"
        style={{ background: 'rgba(13,27,53,0.95)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)' }}
        initial={{ opacity: 0, y: 16, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-slate-400 text-[10px] mb-2 font-medium">Savings vs. Direct</p>
        <div className="flex items-end gap-1.5 h-8">
          {[40, 60, 45, 70, 55, 80].map((h, i) => (
            <motion.div
              key={i}
              className="w-2.5 rounded-t-sm"
              style={{ background: i === 5 ? '#3B82F6' : 'rgba(59,130,246,0.3)', height: `${h}%`, transformOrigin: 'bottom' }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 1.3 + i * 0.06, duration: 0.4, ease: 'easeOut' }}
            />
          ))}
        </div>
      </motion.div>

    </div>
  );
}
