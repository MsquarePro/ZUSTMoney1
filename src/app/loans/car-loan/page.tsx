import type { Metadata } from "next";
import LoanPageLayout from "@/components/loans/LoanPageLayout";
import type { LoanPageData } from "@/types/loan";

export const metadata: Metadata = {
  title: "Car Loan — Lowest EMI on New & Used Cars | Zust Money",
  description: "Finance your new or used car starting at 8.5% p.a. Up to 100% on-road funding. Instant approval.",
};

const data: LoanPageData = {
  slug: "car-loan",
  title: "Car Loan",
  subtitle: "Drive home your dream car today. Up to 100% on-road price financing with the lowest EMIs.",
  heroTagline: "New & Used Cars · 100% On-Road Funding · Low Rates",
  minRate: "6.9% p.a.",
  maxAmount: "₹1 Crore",
  minTenure: "12 months",
  maxTenure: "84 months",
  features: [
    { title: "100% On-Road Funding", description: "Get full on-road price funded including insurance and registration." },
    { title: "New & Used Cars", description: "Loans available for new, pre-owned, and certified used cars." },
    { title: "Fast Approval", description: "Approval in 2–4 hours for salaried applicants." },
    { title: "Flexible Tenure", description: "1 to 7 years tenure for comfortable repayment." },
    { title: "Low Down Payment", description: "Some lenders offer zero down payment options." },
    { title: "Doorstep Service", description: "Document pickup and delivery at your doorstep." },
  ],
  eligibility: [
    { label: "Age", value: "21–90 years", icon: "age" },
    { label: "Minimum Income", value: "₹15,000/month", icon: "income" },
    { label: "Employment", value: "Salaried / Self-Employed", icon: "employment" },
    { label: "Min CIBIL Score", value: "500+", icon: "cibil" },
    { label: "Work Experience", value: "1 year total employment", icon: "employment" },
    { label: "Vehicle Age (Used)", value: "Max 8–10 years old", icon: "employer" },
  ],
  documents: [
    "PAN Card & Aadhaar", "Last 3 months salary slips",
    "6 months bank statement", "Proforma invoice from dealer",
    "Vehicle registration certificate (used car)", "Insurance papers (used car)",
  ],
  lenders: [
    { name: "SBI Car Loan", interestRate: "8.65%–9.65%", processingFee: "0.51% + GST", maxAmount: "₹1 Cr", tenure: "12–84 mo", minCibil: 700 },
    { name: "HDFC Bank", interestRate: "8.50%–9.25%", processingFee: "Up to ₹5,000", maxAmount: "₹1 Cr", tenure: "12–84 mo", minCibil: 700 },
    { name: "ICICI Bank", interestRate: "8.80%–10%", processingFee: "Up to ₹5,000", maxAmount: "₹1 Cr", tenure: "12–84 mo", minCibil: 700 },
    { name: "Kotak Mahindra", interestRate: "9.25%–11%", processingFee: "Up to ₹4,000", maxAmount: "₹75 L", tenure: "12–60 mo", minCibil: 700 },
    { name: "Mahindra Finance", interestRate: "10%–15%", processingFee: "Up to 2%", maxAmount: "₹50 L", tenure: "12–60 mo", minCibil: 650 },
  ],
  heroBg: '/carloan.png',
  faqs: [
    { q: "Can I get 100% car loan financing?", a: "Yes. Select lenders offer up to 100% on-road price funding for salaried applicants with strong CIBIL." },
    { q: "What is the loan tenure for a used car?", a: "Used car loans have max tenure of 5 years; new cars up to 7 years." },
    { q: "Is car loan interest rate fixed or floating?", a: "Most car loans are fixed rate for the tenure." },
    { q: "Can self-employed people apply for a car loan?", a: "Yes, with 2 years ITR and business vintage proof." },
    { q: "What happens if I default on a car loan?", a: "The car can be repossessed after 90 days of non-payment (NPA classification)." },
  ],
};

export default function CarLoanPage() {
  return <LoanPageLayout data={data} />;
}
