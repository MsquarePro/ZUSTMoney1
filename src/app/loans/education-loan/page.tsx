import type { Metadata } from "next";
import LoanPageLayout from "@/components/loans/LoanPageLayout";
import type { LoanPageData } from "@/types/loan";

export const metadata: Metadata = {
  title: "Education Loan — Study in India & Abroad | Zust Money",
  description: "Education loans from ₹50K to ₹1.5 Cr for India and abroad. Starting at 8.15% p.a. Moratorium period available.",
};

const data: LoanPageData = {
  slug: "education-loan",
  title: "Education Loan",
  subtitle: "Invest in your future. Fund your degree in India or abroad with flexible repayment and moratorium periods.",
  heroTagline: "India & Abroad · Moratorium Available · Tax Benefit",
  minRate: "8.15% p.a.",
  maxAmount: "₹15 Crore",
  minTenure: "12 months",
  maxTenure: "120 months",
  features: [
    { title: "Study Anywhere", description: "Covers courses in India and 40+ countries abroad." },
    { title: "Moratorium Period", description: "No repayment during study + 6–12 months after completion." },
    { title: "High Loan Amount", description: "Up to ₹1.5 Crore for premier global universities." },
    { title: "Tax Benefit", description: "Full interest deduction under Section 80E for 8 years." },
    { title: "Covers All Expenses", description: "Tuition, accommodation, travel, books all covered." },
    { title: "Subsidy Schemes", description: "Interest subsidy for economically weaker sections." },
  ],
  eligibility: [
    { label: "Applicant Age", value: "21–90 years", icon: "age" },
    { label: "Course", value: "Diploma/UG/PG/Professional", icon: "employment" },
    { label: "Co-borrower", value: "Parent/Guardian/Spouse required", icon: "employer" },
    { label: "Institution", value: "Recognised by UGC/AICTE/Govt", icon: "employment" },
    { label: "Admission Status", value: "Confirmed admission letter needed", icon: "cibil" },
    { label: "Co-borrower Income", value: "Stable income required", icon: "income" },
  ],
  documents: [
    "Admission letter from institution", "Fee structure document",
    "PAN & Aadhaar (student & co-borrower)", "Last 2 years marksheets",
    "Co-borrower salary slips / ITR", "Bank statement (6 months)",
    "Scholarship letter (if any)", "Passport (for abroad study)",
  ],
  lenders: [
    { name: "SBI Student Loan", interestRate: "8.15%–10.15%", processingFee: "Nil", maxAmount: "₹1.5 Cr", tenure: "Up to 15 yr", minCibil: 650 },
    { name: "Bank of Baroda", interestRate: "8.40%–10.60%", processingFee: "Nil", maxAmount: "₹1.5 Cr", tenure: "Up to 15 yr", minCibil: 650 },
    { name: "HDFC Credila", interestRate: "10.5%–13.5%", processingFee: "1%", maxAmount: "No limit", tenure: "Up to 12 yr", minCibil: 700 },
    { name: "Avanse Financial", interestRate: "11%–14%", processingFee: "1%", maxAmount: "₹75 L", tenure: "Up to 12 yr", minCibil: 650 },
    { name: "Auxilo", interestRate: "10.99%–14%", processingFee: "1%", maxAmount: "₹60 L", tenure: "Up to 10 yr", minCibil: 650 },
  ],
  heroBg: '/educationloan.png',
  faqs: [
    { q: "Is there a moratorium on education loans?", a: "Yes. Repayment starts after course completion + 6–12 months grace period." },
    { q: "Do I need collateral for an education loan?", a: "Loans up to ₹7.5 lakh are typically collateral-free. Above that, security is required." },
    { q: "What is the Section 80E benefit?", a: "Interest paid on education loan is fully deductible for 8 consecutive years." },
    { q: "Can I get an education loan for an MBA abroad?", a: "Yes, most banks fund top MBA programs in USA, UK, Canada, and Australia." },
    { q: "What if I don't get a job after the course?", a: "You can apply for a repayment extension based on unemployment proof." },
  ],
};

export default function EducationLoanPage() {
  return <LoanPageLayout data={data} />;
}
