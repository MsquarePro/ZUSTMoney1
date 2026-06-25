import type { Metadata } from 'next';
import { User } from 'lucide-react';
import Navbar from '@/components/Navbar';
import ProductLayout from '@/components/layouts/ProductLayout';

export const metadata: Metadata = {
  title: 'Apply for Instant Personal Loan Online | Zust Money',
  description:
    'Compare and apply for the best personal loans with lowest interest rates. Get instant approval from 50+ lenders, minimal documentation, and disbursal in 24 hours.',
};

const benefits = [
  'Interest rates starting at 10.99% p.a.',
  'Flexible tenure up to 60 months',
  '100% digital process',
];

export default function PersonalLoanPage() {
  return (
    <>
      <Navbar />
      <ProductLayout
        title="Instant Personal Loans up to ₹40 Lakhs"
        subtitle="Zero collateral. Minimal documentation. Get funds disbursed in 24 hours to handle any of life's emergencies."
        benefits={benefits}
        heroImageOrIcon={
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{ background: 'rgba(37,99,235,0.12)' }}
          >
            <User size={40} className="text-zust-primary" />
          </div>
        }
      />
    </>
  );
}
