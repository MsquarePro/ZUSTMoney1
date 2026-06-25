'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Got my home loan approved in just 48 hours. The comparison tool saved me ₹3.2 lakhs in interest.",
    name: "Rajesh Kumar",
    city: "Delhi",
    loanType: "Home Loan",
    initials: "RK",
  },
  {
    quote: "Applied for a business loan at midnight, got a call back by 9 AM. Disbursed within 3 days.",
    name: "Priya Sharma",
    city: "Mumbai",
    loanType: "Business Loan",
    initials: "PS",
  },
  {
    quote: "Super simple process — compared 20+ lenders in minutes and found a rate 2% lower than my bank offered.",
    name: "Amit Verma",
    city: "Bangalore",
    loanType: "Personal Loan",
    initials: "AV",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-20 px-6 bg-[#0A0F1E] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />
      <div className="absolute top-0 left-1/4 w-[400px] h-[200px] bg-blue-600/10 blur-[80px] pointer-events-none" />

      <div ref={ref} className="relative max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <motion.h2
            className="text-3xl md:text-4xl font-bold font-sora text-white mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            What Our Customers Say
          </motion.h2>
          <motion.p
            className="text-slate-400"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            Real stories from real people.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ quote, name, city, loanType, initials }, i) => (
            <motion.div
              key={name}
              className="gradient-border-card p-6 flex flex-col gap-5 hover:bg-white/03 transition-colors duration-300"
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-start justify-between">
                <Stars />
                <Quote size={20} className="text-blue-500/30" />
              </div>

              <p className="text-slate-300 text-sm leading-relaxed flex-1">
                &ldquo;{quote}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-2 border-t border-white/08">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-sm">{name}</p>
                  <p className="text-xs text-slate-500">{city}</p>
                </div>
                <span className="text-xs font-medium bg-blue-500/15 text-blue-400 px-2.5 py-1 rounded-full border border-blue-500/20 shrink-0">
                  {loanType}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
