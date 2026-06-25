"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const faqs = [
  {
    q: "What is the minimum CIBIL score needed for a personal loan?",
    a: "Most lenders require a score of 700+. We show you lenders matched to your exact score so you never apply blindly.",
  },
  {
    q: "How long does loan approval take?",
    a: "In-principle approval is instant. Final disbursal takes 24–72 hours depending on the lender and documentation.",
  },
  {
    q: "Is my data safe on Zust Money?",
    a: "Yes. We use 256-bit SSL encryption and are RBI-compliant. Your data is never sold or shared without consent.",
  },
  {
    q: "Can I apply for a loan with a low CIBIL score?",
    a: "Yes. We partner with NBFCs that offer loans starting from a 600 CIBIL score. We'll match you to the right lender.",
  },
  {
    q: "Are there any hidden charges?",
    a: "No. All fees and charges are shown upfront before you apply. We believe in full transparency.",
  },
  {
    q: "What documents are needed for a home loan?",
    a: "PAN, Aadhaar, last 3 months' salary slips, 6 months' bank statements, and property documents.",
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function FaqAccordion() {
  const [active, setActive] = useState(0);
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const prev = () => setActive((a) => (a - 1 + faqs.length) % faqs.length);
  const next = () => setActive((a) => (a + 1) % faqs.length);

  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <motion.h2
            className="text-3xl md:text-4xl font-bold font-sora text-slate-900 mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            className="text-slate-500"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            Everything you need to know before applying.
          </motion.p>
        </div>

        <div ref={ref}>
          {/* Slider card */}
          <div className="relative">
            {/* Prev button */}
            <button
              onClick={prev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 z-10 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-500 hover:text-[#145693] hover:border-blue-300 hover:shadow-[0_4px_20px_rgba(59,130,246,0.15)] transition-all duration-200"
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Card */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_30px_rgba(0,0,0,0.06)] min-h-[200px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="p-8 md:p-10"
                >
                  {/* Question number badge */}
                  <div className="flex items-center gap-3 mb-5">
                    <span className="w-8 h-8 rounded-full bg-[#145693] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {String(active + 1).padStart(2, "0")}
                    </span>
                    <div className="flex-1 h-px bg-slate-100" />
                    <span className="text-xs text-slate-400">{active + 1} / {faqs.length}</span>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-slate-900 font-sora mb-4 leading-snug">
                    {faqs[active].q}
                  </h3>
                  <p className="text-slate-500 leading-relaxed text-sm md:text-base">
                    {faqs[active].a}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Next button */}
            <button
              onClick={next}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 z-10 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-500 hover:text-[#145693] hover:border-blue-300 hover:shadow-[0_4px_20px_rgba(59,130,246,0.15)] transition-all duration-200"
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {faqs.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === active
                    ? "w-6 h-2 bg-[#145693]"
                    : "w-2 h-2 bg-slate-300 hover:bg-slate-400"
                }`}
                aria-label={`Go to FAQ ${i + 1}`}
              />
            ))}
          </div>

          {/* Quick-jump tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {faqs.map((faq, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${
                  i === active
                    ? "bg-[#145693] text-white border-[#145693]"
                    : "bg-white text-slate-500 border-slate-200 hover:border-blue-300 hover:text-[#145693]"
                }`}
              >
                {faq.q.split(" ").slice(0, 4).join(" ")}…
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
