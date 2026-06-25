import type { Metadata } from 'next';
import { Home } from 'lucide-react';
import Navbar from '@/components/Navbar';
import ProductLayout from '@/components/layouts/ProductLayout';

export const metadata: Metadata = {
  title: 'Best Home Loans & Lowest EMI Rates | Zust Money',
  description:
    'Apply for home loans up to ₹5 Crore at interest rates starting 8.50% p.a. Doorstep document collection, zero pre-closure charges, tenures up to 30 years.',
};

const benefits = [
  'Interest rates starting at 8.50% p.a.',
  'Doorstep document collection',
  'Zero pre-closure charges',
];

export default function HomeLoanPage() {
  return (
    <>
      <Navbar />
      <ProductLayout
        title="Unlock Your Dream Home with Lowest Interest Rates"
        subtitle="Get up to ₹5 Crore with quick processing and extended repayment tenures up to 30 years."
        benefits={benefits}
        heroImageOrIcon={
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{ background: 'rgba(37,99,235,0.12)' }}
          >
            <Home size={40} className="text-zust-primary" />
          </div>
        }
      />
    </>
  );
}
