"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useLeadStore } from "@/store/leadStore";
import LenderTable from "./LenderTable";
import EligibilityCards from "./EligibilityCards";
import DocumentsList from "./DocumentsList";
import type { LoanPageData } from "@/types/loan";

const ALL_TABS = ["Overview", "Eligibility", "Documents", "Interest Rates", "FAQs"] as const;
type Tab = (typeof ALL_TABS)[number];

interface LoanPageLayoutProps {
  data: LoanPageData;
}

export default function LoanPageLayout({ data }: LoanPageLayoutProps) {
  const TABS = ALL_TABS.filter((t) => !(t === "Interest Rates" && data.hideInterestRates));
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const router = useRouter();
  const setLoanType = useLeadStore((s) => s.setLoanType);

  function handleApply() {
    setLoanType(data.slug);
    router.push('/apply');
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0A0F1E' }}>
      {/* Hero — dark cinematic */}
      <section
        className="relative overflow-hidden pt-32 pb-64 px-6"
        style={{ backgroundColor: '#0A0F1E' }}
      >
        {/* Hero background image — Next.js optimized (WebP, preload, CDN) */}
        {data.heroBg && (
          <Image
            src={data.heroBg}
            alt=""
            fill
            priority
            quality={85}
            className="object-cover object-center"
            sizes="100vw"
          />
        )}
        {/* Dark overlay */}
        <div className={`absolute inset-0 pointer-events-none ${data.heroBg ? 'bg-black/60' : 'bg-gradient-to-r from-[#145693]/30 via-transparent to-blue-600/10'}`} />
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-blue-500/15 blur-[80px] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        <div className="relative max-w-6xl mx-auto">
          <p className="text-blue-400 text-xs font-semibold mb-3 uppercase tracking-widest">
            {data.heroTagline}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold font-sora text-white mb-4 leading-tight">
            {data.title}
          </h1>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl leading-relaxed">{data.subtitle}</p>

          <div className="flex flex-wrap gap-4 mb-10">
            {[
              { label: 'Starting Rate', value: data.minRate },
              { label: 'Max Amount',    value: data.maxAmount },
              { label: 'Tenure Up To', value: data.maxTenure },
            ].map(({ label, value }) => (
              <div key={label} className="gradient-border-card px-6 py-4 text-center min-w-[140px]">
                <p className="text-slate-400 text-xs mb-1">{label}</p>
                <p className="text-white text-2xl font-bold font-sora">{value}</p>
              </div>
            ))}
          </div>

          <button
            onClick={handleApply}
            className="shimmer-btn text-white font-bold rounded-full px-8 py-3.5 text-sm"
          >
            Check Eligibility & Apply
          </button>
        </div>
      </section>

      {/* Tabs */}
      <div className="sticky top-0 z-40 border-b border-white/10" style={{ background: 'rgba(10,15,30,0.95)', backdropFilter: 'blur(16px)' }}>
        <div className="max-w-6xl mx-auto px-6 flex gap-0 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-4 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab
                  ? "border-blue-400 text-blue-400"
                  : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-12" style={{ backgroundColor: '#0A0F1E' }}>

        {/* Overview */}
        {activeTab === "Overview" && (
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-bold font-sora text-white mb-6">Key Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {data.features.map((f, i) => (
                  <div key={i} className="gradient-border-card p-6 hover:bg-white/03 transition-colors duration-300" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center mb-4">
                      <CheckCircle2 size={20} className="text-blue-400" />
                    </div>
                    <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{f.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10" style={{ background: 'rgba(20,86,147,0.15)' }}>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-transparent to-indigo-600/10 pointer-events-none" />
              <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-blue-500/15 blur-[50px] pointer-events-none" />
              <div className="relative">
                <h3 className="text-2xl font-bold font-sora text-white mb-2">Ready to Apply?</h3>
                <p className="text-slate-400 text-sm">Get your loan approved in 24–72 hours. No hidden charges.</p>
              </div>
              <button onClick={handleApply} className="relative shimmer-btn text-white font-bold rounded-full px-8 py-3.5 text-sm shrink-0">
                Apply Now
              </button>
            </div>
          </div>
        )}

        {/* Eligibility */}
        {activeTab === "Eligibility" && (
          <div>
            <h2 className="text-2xl font-bold font-sora text-white mb-6">Eligibility Criteria</h2>
            <EligibilityCards items={data.eligibility} />
          </div>
        )}

        {/* Documents */}
        {activeTab === "Documents" && (
          <div>
            <h2 className="text-2xl font-bold font-sora text-white mb-6">Required Documents</h2>
            <DocumentsList documents={data.documents} />
          </div>
        )}

        {/* Interest Rates */}
        {activeTab === "Interest Rates" && (
          <div>
            <h2 className="text-2xl font-bold font-sora text-white mb-6">Compare Lenders</h2>
            <LenderTable lenders={data.lenders} loanType={data.slug} />
          </div>
        )}

        {/* FAQs */}
        {activeTab === "FAQs" && (
          <div>
            <h2 className="text-2xl font-bold font-sora text-white mb-6">Frequently Asked Questions</h2>
            <div className="rounded-2xl border border-white/10 overflow-hidden" style={{ background: 'rgba(255,255,255,0.03)' }}>
              {data.faqs.map((faq, i) => (
                <div key={i} className={i < data.faqs.length - 1 ? "border-b border-white/08" : ""}>
                  <button
                    className="w-full flex items-center justify-between px-6 py-5 text-left"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className={`font-semibold pr-4 text-sm transition-colors ${openFaq === i ? "text-blue-400" : "text-slate-200"}`}>{faq.q}</span>
                    <ChevronDown size={18} className={`text-slate-500 shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180 text-blue-400" : ""}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? "max-h-96" : "max-h-0"}`}>
                    <p className="px-6 pb-5 text-sm text-slate-400 leading-relaxed border-t border-white/05 pt-3">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
