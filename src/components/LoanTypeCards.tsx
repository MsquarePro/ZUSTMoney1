'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User, Briefcase, Home, CreditCard, ArrowRight } from 'lucide-react';
import type { LoanProduct } from './LoanTypesSection';

gsap.registerPlugin(ScrollTrigger);

const iconMap = { User, Briefcase, Home, CreditCard };

export default function LoanTypeCards({ products }: { products: readonly LoanProduct[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-loan-card]', {
        y: 50,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
    >
      {products.map((product) => {
        const Icon = iconMap[product.iconName as keyof typeof iconMap];
        return (
          <Link
            key={product.id}
            href={product.route}
            data-loan-card
            className="glass-panel glass-panel-hover p-6 flex flex-col gap-4 group"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(37,99,235,0.08)' }}
            >
              <Icon size={24} className="text-blue-600" />
            </div>

            {product.badge && (
              <span
                className="self-start text-xs font-medium px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(37,99,235,0.10)', color: '#2563EB' }}
              >
                {product.badge}
              </span>
            )}

            <h3 className="text-lg font-semibold text-slate-900">{product.title}</h3>
            <p className="text-sm text-slate-500 flex-1">{product.description}</p>

            <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
              <span>Range: {product.range}</span>
              <span>From: {product.rate}</span>
            </div>

            <div className="flex items-center gap-1 text-sm text-blue-600 font-medium mt-auto group-hover:gap-2 transition-all">
              Apply Now <ArrowRight size={14} />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
