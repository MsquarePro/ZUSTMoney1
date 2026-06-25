import type { Metadata } from "next";
import LoanPageLayout from "@/components/loans/LoanPageLayout";
import type { LoanPageData } from "@/types/loan";

export const metadata: Metadata = {
  title: "Home Loan — Best Rates from 8.35% | Zust Money",
  description: "Compare home loan rates from 30+ banks. Starting at 8.35% p.a., tenure up to 30 years. Apply online in minutes.",
};

const data: LoanPageData = {
  slug: "home-loan",
  title: "Home Loan",
  subtitle: "Finance your dream home with the lowest rates. Long tenures, easy EMIs, and top bank partnerships.",
  heroTagline: "Secured · Long Tenure · Low Rates",
  minRate: "7.10% p.a.",
  maxAmount: "₹500 Crore",
  minTenure: "5 years",
  maxTenure: "40 years",
  features: [
    { title: "Lowest Interest Rates", description: "Starting from 8.35% p.a. — linked to repo rate." },
    { title: "High LTV Ratio", description: "Up to 90% of property value financed." },
    { title: "30-Year Tenure", description: "Long tenure keeps EMIs low and affordable." },
    { title: "Tax Benefits", description: "Deduction up to ₹3.5L p.a. under Sections 24 & 80C." },
    { title: "Balance Transfer", description: "Switch your existing home loan to a lower rate." },
    { title: "Top-Up Loan", description: "Get additional funds against your existing home loan." },
  ],
  eligibility: [
    { label: "Age", value: "21–90 years", icon: "age" },
    { label: "Minimum Income", value: "₹15,000/month", icon: "income" },
    { label: "Employment", value: "Salaried / Self-Employed", icon: "employment" },
    { label: "Min CIBIL Score", value: "500+", icon: "cibil" },
    { label: "Work Experience", value: "2 years total / 1 year current", icon: "employment" },
    { label: "Property Type", value: "Ready / Under-Construction / Plot", icon: "employer" },
  ],
  documents: [
    "PAN Card & Aadhaar", "Last 3 months salary slips",
    "6 months bank statement", "Latest 2 years ITR / Form 16",
    "Property documents & NOC", "Sale deed / Agreement to sell",
    "Approved building plan", "Occupancy certificate (ready property)",
  ],
  lenders: [
    { name: "SBI Home Loans", interestRate: "8.35%–9.65%", processingFee: "0.35% + GST", maxAmount: "No limit", tenure: "5–30 yr", minCibil: 700 },
    { name: "HDFC Ltd", interestRate: "8.50%–9.40%", processingFee: "Up to 0.5%", maxAmount: "₹10 Cr", tenure: "5–30 yr", minCibil: 700 },
    { name: "LIC Housing Finance", interestRate: "8.35%–10.35%", processingFee: "0.25%", maxAmount: "₹15 Cr", tenure: "5–30 yr", minCibil: 700 },
    { name: "ICICI Bank", interestRate: "8.75%–9.80%", processingFee: "Up to 0.5%", maxAmount: "₹5 Cr", tenure: "5–30 yr", minCibil: 700 },
    { name: "Axis Bank", interestRate: "8.75%–9.65%", processingFee: "Up to 1%", maxAmount: "₹5 Cr", tenure: "5–30 yr", minCibil: 700 },
    { name: "PNB Housing Finance", interestRate: "8.50%–14.50%", processingFee: "Up to 0.5%", maxAmount: "₹5 Cr", tenure: "5–30 yr", minCibil: 650 },
  ],
  heroBg: '/homeloan.png',
  faqs: [
    { q: "What is the maximum home loan tenure?", a: "Up to 30 years with most banks, subject to retirement age." },
    { q: "Can I get a home loan for an under-construction property?", a: "Yes. Disbursals are stage-wise as construction progresses." },
    { q: "What is LTV ratio?", a: "Loan-to-Value — banks typically fund 75–90% of property value." },
    { q: "Are there tax benefits on home loans?", a: "Yes. ₹2L on interest (Sec 24b) + ₹1.5L on principal (Sec 80C)." },
    { q: "Can I prepay my home loan?", a: "Floating-rate home loans have zero prepayment penalty per RBI rules." },
  ],
};

export default function HomeLoanPage() {
  return <LoanPageLayout data={data} />;
}
