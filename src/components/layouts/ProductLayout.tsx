'use client';

import { useRef, useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { gsap } from 'gsap';
import { CheckCircle2 } from 'lucide-react';

interface ProductLayoutProps {
  title: string;
  subtitle: string;
  benefits: string[];
  heroImageOrIcon: ReactNode;
}

export default function ProductLayout({ title, subtitle, benefits, heroImageOrIcon }: ProductLayoutProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-product-animate]', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.12,
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen pt-24 pb-16 px-6 overflow-hidden" style={{ backgroundColor: '#0A0F1E' }}>
      {/* Ambient orbs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-blue-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-indigo-500/08 blur-[80px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left — content */}
        <div className="space-y-8">
          <div data-product-animate className="flex items-center justify-center lg:justify-start">
            {heroImageOrIcon}
          </div>

          <h1 data-product-animate className="text-4xl md:text-5xl font-bold leading-tight text-white">
            <span className="gradient-text">{title}</span>
          </h1>

          <p data-product-animate className="text-lg text-slate-400 leading-relaxed">{subtitle}</p>

          <ul data-product-animate className="space-y-3">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-slate-300 text-sm">
                <CheckCircle2 size={18} className="text-blue-400 shrink-0 mt-0.5" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        {/* Right — CTA card */}
        <div data-product-animate className="gradient-border-card p-8 flex flex-col gap-6" style={{ background: 'rgba(255,255,255,0.04)' }}>
          <div className="text-center space-y-2">
            <p className="text-xs text-slate-500 uppercase tracking-widest">Takes 2 minutes</p>
            <h2 className="text-2xl font-bold text-white">Check Your Eligibility</h2>
            <p className="text-slate-400 text-sm">No credit score impact. Instant results from 50+ lenders.</p>
          </div>

          <ul className="space-y-2.5">
            {['No collateral required', 'Paperless application', 'Offers in 60 seconds'].map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-slate-300 text-sm">
                <CheckCircle2 size={15} className="text-blue-400 shrink-0" />
                {point}
              </li>
            ))}
          </ul>

          <button
            onClick={() => router.push('/apply')}
            className="w-full py-4 rounded-xl shimmer-btn text-white font-semibold text-base"
          >
            Check Eligibility — Free
          </button>

          <p className="text-center text-xs text-slate-500">
            By continuing, you agree to our Terms of Use &amp; Privacy Policy.
          </p>
        </div>

      </div>
    </div>
  );
}
