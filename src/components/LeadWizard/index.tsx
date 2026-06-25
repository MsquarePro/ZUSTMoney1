'use client';

import { X } from 'lucide-react';
import { useLeadStore } from '@/store/leadStore';
import SimpleLeadForm from './SimpleLeadForm';

export default function LeadWizard() {
  const isOpen = useLeadStore((s) => s.isOpen);
  const closeWizard = useLeadStore((s) => s.closeWizard);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto"
      style={{ backgroundColor: 'rgba(6,9,18,0.85)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => e.target === e.currentTarget && closeWizard()}
    >
      <div className="relative w-full max-w-2xl my-8">
        <button
          onClick={closeWizard}
          className="absolute -top-4 right-0 z-10 text-white/70 hover:text-white transition-colors p-1"
          aria-label="Close"
        >
          <X size={22} />
        </button>
        <SimpleLeadForm />
      </div>
    </div>
  );
}
