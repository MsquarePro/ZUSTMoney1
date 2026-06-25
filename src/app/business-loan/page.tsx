import type { Metadata } from 'next';
import { Briefcase } from 'lucide-react';
import Navbar from '@/components/Navbar';
import ProductLayout from '@/components/layouts/ProductLayout';

export const metadata: Metadata = {
  title: 'Apply for Fast Business Loan Online | Zust Money',
  description:
    'Get collateral-free business loans up to ₹1 Crore with turnover-based approvals, flexible repayment, and minimal documentation. Apply in minutes.',
};

const benefits = [
  'Turnover-based fast approvals',
  'Flexible repayment terms',
  'Minimal financial documentation',
];

export default function BusinessLoanPage() {
  return (
    <>
      <Navbar />
      <ProductLayout
        title="Collateral-Free Business Loans for Fast Growth"
        subtitle="Scale your operations, manage cash flow, or buy inventory with instant business loans up to ₹1 Crore."
        benefits={benefits}
        heroImageOrIcon={
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{ background: 'rgba(37,99,235,0.12)' }}
          >
            <Briefcase size={40} className="text-zust-primary" />
          </div>
        }
      />
    </>
  );
}
