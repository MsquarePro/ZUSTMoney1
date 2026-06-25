import type { Metadata } from "next";
import LoanPageLayout from "@/components/loans/LoanPageLayout";
import type { LoanPageData } from "@/types/loan";

export const metadata: Metadata = {
  title: "Used Car Loan — Finance Your Pre-Owned Car | Zust Money",
  description: "Get a used car loan starting at 9% p.a. Finance certified pre-owned cars up to ₹50 Lakh. Fast approval.",
};

const data: LoanPageData = {
  slug: "used-car-loan",
  title: "Used Car Loan",
  subtitle: "Finance your dream pre-owned car at competitive rates. Quick approval with minimal documentation.",
  heroTagline: "Certified Pre-Owned Cars · Up to ₹50 Lakh · Fast Approval",
  minRate: "9% p.a.",
  maxAmount: "₹50 Lakh",
  minTenure: "12 months",
  maxTenure: "60 months",
  features: [
    { title: "High Loan-to-Value", description: "Get up to 200% of the car's value financed." },
    { title: "All Makes & Models", description: "Finance any certified pre-owned car from any brand." },
    { title: "Quick Disbursement", description: "Loan disbursed within 24–48 hours of approval." },
    { title: "Flexible Tenure", description: "Choose repayment tenure from 1 to 5 years." },
    { title: "No Foreclosure Penalty", description: "Prepay or foreclose your loan without extra charges." },
    { title: "Minimal Documentation", description: "Simple paperwork with doorstep document collection." },
  ],
  eligibility: [
    { label: "Age", value: "21–90 years", icon: "age" },
    { label: "Minimum Income", value: "₹15,000/month", icon: "income" },
    { label: "Employment", value: "Salaried / Self-Employed", icon: "employment" },
    { label: "Min CIBIL Score", value: "500+", icon: "cibil" },
    { label: "Vehicle Age", value: "Max 10 years old", icon: "employer" },
    { label: "Work Experience", value: "1 year minimum", icon: "employment" },
  ],
  documents: [
    "PAN Card & Aadhaar",
    "Last 3 months salary slips or ITR",
    "6 months bank statement",
    "Vehicle registration certificate",
    "Insurance papers",
    "Car valuation report",
  ],
  lenders: [
    { name: "HDFC Bank", interestRate: "9.75%–12%", processingFee: "Up to ₹5,000", maxAmount: "₹50 L", tenure: "12–60 mo", minCibil: 700 },
    { name: "ICICI Bank", interestRate: "10%–13%", processingFee: "Up to ₹5,000", maxAmount: "₹50 L", tenure: "12–60 mo", minCibil: 700 },
    { name: "Mahindra Finance", interestRate: "10%–15%", processingFee: "Up to 2%", maxAmount: "₹30 L", tenure: "12–60 mo", minCibil: 650 },
    { name: "Cholamandalam", interestRate: "10.5%–15%", processingFee: "Up to 2%", maxAmount: "₹30 L", tenure: "12–60 mo", minCibil: 650 },
    { name: "Tata Capital", interestRate: "10.99%–14%", processingFee: "Up to ₹4,000", maxAmount: "₹50 L", tenure: "12–60 mo", minCibil: 680 },
  ],
  heroBg: '/carloan.png',
  faqs: [
    { q: "What is the maximum loan amount for a used car?", a: "Most lenders offer up to ₹50 Lakh, depending on the vehicle's value and your income." },
    { q: "What is the maximum car age for a used car loan?", a: "Most lenders finance cars up to 10 years old at the time of loan application." },
    { q: "Are interest rates higher for used cars than new cars?", a: "Yes, used car loan rates are typically 1–3% higher due to higher depreciation risk." },
    { q: "Can I get a used car loan without a CIBIL score?", a: "It is difficult, but some NBFCs offer loans to applicants with thin credit files." },
    { q: "Is insurance mandatory for a used car loan?", a: "Yes, comprehensive insurance is required throughout the loan tenure." },
  ],
};

export default function UsedCarLoanPage() {
  return <LoanPageLayout data={data} />;
}
