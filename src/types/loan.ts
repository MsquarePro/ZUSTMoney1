export interface LenderRow {
  name: string;
  logo?: string;
  interestRate: string;
  processingFee: string;
  maxAmount: string;
  tenure: string;
  minCibil: number;
}

export interface EligibilityCriteria {
  label: string;
  value: string;
  icon?: string;
}

export interface LoanFeature {
  title: string;
  description: string;
  icon?: string;
}

export interface LoanFAQ {
  q: string;
  a: string;
}

export type LoanSlug =
  | 'personal-loan'
  | 'home-loan'
  | 'business-loan'
  | 'project-loan'
  | 'loan-against-property'
  | 'car-loan'
  | 'used-car-loan'
  | 'two-wheeler-loan'
  | 'commercial-vehicle-loan'
  | 'education-loan';

export interface LoanPageData {
  slug: LoanSlug;
  title: string;
  subtitle: string;
  heroTagline: string;
  minRate: string;
  maxAmount: string;
  minTenure: string;
  maxTenure: string;
  features: LoanFeature[];
  eligibility: EligibilityCriteria[];
  documents: string[];
  lenders: LenderRow[];
  faqs: LoanFAQ[];
  hideInterestRates?: boolean;
  heroBg?: string;
}
