import { create } from 'zustand';
import type { LoanSlug } from '@/types/loan';

export type EmploymentType = 'salaried' | 'self-employed' | 'business' | null;

export interface LeadState {
  // Modal state
  isOpen: boolean;
  isSubmitted: boolean;

  // Context set before opening (from loan pages, lender table, etc.)
  loanType: LoanSlug | null;
  preferredLender: string;
  toolSource: string;

  // Lead form data
  fullName: string | null;
  mobile: string | null;
  email: string | null;
  dob: string | null;
  pan: string | null;
  aadhaar: string | null;
  employmentType: EmploymentType;
  monthlyIncome: number | null;
  loanAmount: number | null;
  city: string | null;

  // Modal actions
  openWizard: () => void;
  closeWizard: () => void;

  // Context setters (used by LenderTable, LoanPageLayout, tools)
  setLoanType: (t: LoanSlug | null) => void;
  setPreferredLender: (lender: string) => void;
  setToolSource: (source: string) => void;

  // Form data setter
  setLeadData: (data: Partial<Pick<LeadState,
    'fullName' | 'mobile' | 'email' | 'dob' | 'pan' | 'aadhaar' |
    'employmentType' | 'monthlyIncome' | 'loanType' | 'loanAmount' | 'city'
  >>) => void;

  setSubmitted: () => void;

  // Compat shim — EmiCalculator passes { loanAmount, tenure }
  setLoanDetails: (d: { loanAmount?: number | null; tenure?: number }) => void;

  reset: () => void;
}

export const useLeadStore = create<LeadState>()((set) => ({
  isOpen: false,
  isSubmitted: false,
  loanType: null,
  preferredLender: '',
  toolSource: '',
  fullName: null,
  mobile: null,
  email: null,
  dob: null,
  pan: null,
  aadhaar: null,
  employmentType: null,
  monthlyIncome: null,
  loanAmount: null,
  city: null,

  openWizard: () => set({ isOpen: true, isSubmitted: false }),
  closeWizard: () => set({ isOpen: false }),

  setLoanType: (loanType) => set({ loanType }),
  setPreferredLender: (preferredLender) => set({ preferredLender }),
  setToolSource: (toolSource) => set({ toolSource }),

  setLeadData: (data) => set((s) => ({ ...s, ...data })),
  setSubmitted: () => set({ isSubmitted: true }),

  setLoanDetails: ({ loanAmount }) => set((s) => ({
    loanAmount: loanAmount !== undefined ? loanAmount : s.loanAmount,
  })),

  reset: () =>
    set({
      isOpen: false,
      isSubmitted: false,
      loanType: null,
      preferredLender: '',
      toolSource: '',
      fullName: null,
      mobile: null,
      email: null,
      dob: null,
      pan: null,
      aadhaar: null,
      employmentType: null,
      monthlyIncome: null,
      loanAmount: null,
      city: null,
    }),
}));
