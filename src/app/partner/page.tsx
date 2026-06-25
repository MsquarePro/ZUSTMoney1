import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import PartnerForm from '@/components/Partner/PartnerForm';

export const metadata: Metadata = {
  title: 'Become a Partner | Zust Money',
  description: 'Partner with Zust Money. Fill in your details and our team will get in touch to onboard you as a channel partner.',
};

export default function PartnerPage() {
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
      <PartnerForm />
    </main>
  );
}
