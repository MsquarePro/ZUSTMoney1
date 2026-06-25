'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: '₹12,400+ Cr', label: 'Disbursed' },
  { value: '310+',         label: 'Lending Partners' },
  { value: '4.8★',         label: 'Avg Rating' },
  { value: '2.1M+',        label: 'Happy Customers' },
];

export default function TrustStatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="bg-[#0D1B35] border-y border-white/08">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex flex-wrap justify-center items-center gap-0 divide-x divide-white/08">
          {stats.map(({ value, label }, i) => (
            <motion.div
              key={label}
              className="flex flex-col items-center px-10 py-3"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-2xl font-bold gradient-text font-sora">{value}</span>
              <span className="text-sm text-slate-400 mt-0.5">{label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
