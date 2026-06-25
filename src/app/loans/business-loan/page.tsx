import type { Metadata } from "next";
import LoanPageLayout from "@/components/loans/LoanPageLayout";
import type { LoanPageData } from "@/types/loan";

export const metadata: Metadata = {
  title: "Business Loan — Fast Funding for Your Business | Zust Money",
  description: "Get business loans from ₹1L to ₹2 Cr. Starting at 11% p.a. Collateral-free options available. Quick disbursal.",
};

const data: LoanPageData = {
  slug: "business-loan",
  title: "Business Loan",
  subtitle: "Fuel your business growth with collateral-free funding. Fast disbursal, flexible tenures.",
  heroTagline: "Collateral-Free · Flexible · Quick Disbursal",
  minRate: "11% p.a.",
  maxAmount: "₹10 Crore",
  minTenure: "12 months",
  maxTenure: "60 months",
  features: [
    { title: "Collateral-Free", description: "Unsecured business loans — no assets required." },
    { title: "High Loan Amounts", description: "Up to ₹10 Crore based on business revenue." },
    { title: "Quick Disbursal", description: "Funds credited within 72 hours of approval." },
    { title: "Flexible Repayment", description: "1-5 years repayment options." },
    { title: "MSME & ICGTS Schemes", description: "Access government-backed MSME and ICGTS credit schemes." },
    { title: "Overdraft Facility", description: "Pay interest only on amount used with OD facility." },
  ],
  eligibility: [
    { label: "Age", value: "21–65 years", icon: "age" },
    { label: "Business Vintage", value: "Min 1 year in operation", icon: "income" },
    { label: "Annual Turnover", value: "₹20 Lakh+", icon: "employer" },
    { label: "Min CIBIL Score", value: "700+", icon: "cibil" },
    { label: "Business Type", value: "Proprietorship, Partnership, Pvt Ltd", icon: "employer" },
    { label: "ITR Filed", value: "Last 2 years ITR required", icon: "employment" },
  ],
  documents: [
    "PAN Card (Personal & Business)", "Aadhaar Card",
    "Business registration certificate", "Last 2 years ITR with P&L",
    "6 months current account statement", "GST registration certificate",
    "Shop establishment / trade licence",
  ],
  lenders: [
    { name: "HDFC Bank", interestRate: "11%–22%", processingFee: "Up to 2%", maxAmount: "₹50 L", tenure: "12–48 mo", minCibil: 700 },
    { name: "ICICI Bank", interestRate: "11.25%–20%", processingFee: "Up to 2%", maxAmount: "₹2 Cr", tenure: "12–60 mo", minCibil: 700 },
    { name: "Bajaj Finance", interestRate: "11%–30%", processingFee: "Up to 3.54%", maxAmount: "₹80 L", tenure: "12–60 mo", minCibil: 685 },
    { name: "Lendingkart", interestRate: "15%–27%", processingFee: "Up to 2%", maxAmount: "₹2 Cr", tenure: "1–36 mo", minCibil: 650 },
    { name: "FlexiLoans", interestRate: "18%–36%", processingFee: "1–2%", maxAmount: "₹1 Cr", tenure: "3–36 mo", minCibil: 650 },
  ],
  heroBg: '/buisnessloan.png',
  faqs: [
    { q: "How much business loan can I get?", a: "Up to ₹2 Crore based on business turnover and credit profile." },
    { q: "Is collateral required for a business loan?", a: "Most lenders offer collateral-free loans up to ₹50 lakh." },
    { q: "What is the minimum business age for a loan?", a: "Typically 2 years in operation with filed ITRs." },
    { q: "Can startups get business loans?", a: "Startups under 2 years can explore MUDRA loans and SIDBI schemes." },
    { q: "What is the EMI for a ₹10 lakh business loan?", a: "At 14% for 36 months, EMI is approximately ₹34,178." },
  ],
};

export default function BusinessLoanPage() {
  return <LoanPageLayout data={data} />;
}
