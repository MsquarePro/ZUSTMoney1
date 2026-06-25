import type { Metadata } from "next";
import LoanPageLayout from "@/components/loans/LoanPageLayout";
import type { LoanPageData } from "@/types/loan";

export const metadata: Metadata = {
  title: "Two Wheeler Loan — Bike & Scooter Loans | Zust Money",
  description: "Finance your bike or scooter starting at 9.5% p.a. Up to 95% on-road funding. Fast approval.",
};

const data: LoanPageData = {
  slug: "two-wheeler-loan",
  title: "Two Wheeler Loan",
  subtitle: "Ride your dream bike today. Easy EMIs, high on-road funding, and quick approval in 2 hours.",
  heroTagline: "New & Used · High LTV · 2-Hour Approval",
  minRate: "9.5% p.a.",
  maxAmount: "₹25 Lakh",
  minTenure: "12 months",
  maxTenure: "60 months",
  features: [
    { title: "95% On-Road Funding", description: "Get up to 95% of on-road price funded." },
    { title: "Fast Approval", description: "Approval in as little as 2 hours." },
    { title: "New & Used Bikes", description: "Finance new or certified used two-wheelers." },
    { title: "Low Down Payment", description: "Ride home with just 5–10% down payment." },
    { title: "Doorstep Service", description: "Document pickup at your home or office." },
    { title: "All Brands", description: "Honda, Royal Enfield, Bajaj, TVS, Hero — all covered." },
  ],
  eligibility: [
    { label: "Age", value: "18–60 years", icon: "age" },
    { label: "Minimum Income", value: "₹10,000/month", icon: "income" },
    { label: "Employment", value: "Salaried or Self-Employed", icon: "employment" },
    { label: "Min CIBIL Score", value: "650+", icon: "cibil" },
    { label: "Work Experience", value: "6 months at current job", icon: "employment" },
    { label: "Vehicle Age (Used)", value: "Max 5 years old", icon: "employer" },
  ],
  documents: [
    "PAN Card & Aadhaar", "Last 2 months salary slips",
    "3 months bank statement", "Proforma invoice from dealer",
    "Residence proof",
  ],
  lenders: [
    { name: "Bajaj Finance", interestRate: "9.5%–15%", processingFee: "Up to 3.54%", maxAmount: "₹10 L", tenure: "12–60 mo", minCibil: 650 },
    { name: "HDFC Bank", interestRate: "10.5%–16%", processingFee: "Up to ₹3,500", maxAmount: "₹25 L", tenure: "12–48 mo", minCibil: 700 },
    { name: "TVS Credit", interestRate: "11%–20%", processingFee: "Up to 2%", maxAmount: "₹5 L", tenure: "6–36 mo", minCibil: 650 },
    { name: "Hero FinCorp", interestRate: "10.99%–18%", processingFee: "Up to 2.5%", maxAmount: "₹5 L", tenure: "12–48 mo", minCibil: 650 },
    { name: "ICICI Bank", interestRate: "10.99%–15%", processingFee: "Up to ₹3,000", maxAmount: "₹15 L", tenure: "12–48 mo", minCibil: 700 },
  ],
  faqs: [
    { q: "Can I finance a used two-wheeler?", a: "Yes. Most lenders fund certified used bikes up to 5 years old." },
    { q: "What is the minimum income for a two-wheeler loan?", a: "As low as ₹10,000/month with some NBFCs." },
    { q: "Is insurance included in the loan?", a: "Yes, insurance and registration can be included in the loan amount." },
    { q: "Can students get two-wheeler loans?", a: "Yes, with a co-applicant (parent/guardian) having stable income." },
    { q: "What happens to the RC book?", a: "The RC is held with the lender as a hypothecation until the loan is repaid." },
  ],
};

export default function TwoWheelerLoanPage() {
  return <LoanPageLayout data={data} />;
}
