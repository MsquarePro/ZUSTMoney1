import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import SimpleLeadForm from '@/components/LeadWizard/SimpleLeadForm';

export const metadata: Metadata = {
  title: 'Apply for a Loan | Zust Money',
  description: 'Apply for a personal loan, home loan, business loan and more. Get matched with the best offers in minutes.',
};

export default function ApplyPage() {
  return (
    <main className="min-h-screen bg-[#060912] pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto mb-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors duration-200"
        >
          <ArrowLeft size={16} />
          Back
        </Link>
      </div>
      <SimpleLeadForm />
    </main>
  );
}
