import type { Metadata } from "next";
import LoanPageLayout from "@/components/loans/LoanPageLayout";
import type { LoanPageData } from "@/types/loan";

export const metadata: Metadata = {
  title: "Personal Loan — Lowest Interest Rates | Zust Money",
  description: "Apply for a personal loan starting at 10.5% p.a. Instant approval, no collateral, flexible tenure up to 5 years. Compare 30+ lenders.",
};

const data: LoanPageData = {
  slug: "personal-loan",
  title: "Personal Loan",
  subtitle: "Instant funds for any need — medical, travel, wedding, or emergencies. No collateral required.",
  heroTagline: "Unsecured · No Collateral · Instant Approval",
  minRate: "9.75% p.a.",
  maxAmount: "₹1 Crore",
  minTenure: "12 months",
  maxTenure: "94 months",
  features: [
    { title: "No Collateral", description: "Fully unsecured loan — no assets pledged." },
    { title: "Instant Disbursal", description: "In-principle approval in minutes, money in 24 hours." },
    { title: "Flexible Tenure", description: "Choose repayment tenure from 1 to 7 years." },
    { title: "Minimal Documents", description: "Just PAN, Aadhaar, salary slips, and bank statement." },
    { title: "Pre-approved Offers", description: "Existing bank customers get pre-approved rates." },
    { title: "Zero Processing Fees", description: "zero processing fees on personal loan applications." },
  ],
  eligibility: [
    { label: "Age", value: "21–90 years", icon: "age" },
    { label: "Minimum Income", value: "₹15,000/month", icon: "income" },
    { label: "Employment", value: "Salaried Only", icon: "employment" },
    { label: "Min CIBIL Score", value: "500+", icon: "cibil" },
    { label: "Work Experience", value: "1 year total / 6 months current employer", icon: "employment" },
    { label: "Employer Type", value: "Any — MNC, PSU, Pvt. Ltd. etc.", icon: "employer" },
  ],
  documents: [
    "PAN Card", "Aadhaar Card / Passport / Voter ID",
    "Last 3 months salary slips", "6 months bank statement",
    "Latest Form 16 or ITR", "Employer ID card",
  ],
  lenders: [
    { name: "HDFC Bank", interestRate: "10.50%–21%", processingFee: "Up to 2.5%", maxAmount: "₹40 L", tenure: "12–60 mo", minCibil: 700 },
    { name: "ICICI Bank", interestRate: "10.75%–19%", processingFee: "Up to 2.25%", maxAmount: "₹30 L", tenure: "12–72 mo", minCibil: 700 },
    { name: "Axis Bank", interestRate: "10.99%–22%", processingFee: "Up to 2%", maxAmount: "₹40 L", tenure: "12–60 mo", minCibil: 700 },
    { name: "Bajaj Finance", interestRate: "11%–26%", processingFee: "Up to 3.99%", maxAmount: "₹35 L", tenure: "12–84 mo", minCibil: 685 },
    { name: "Tata Capital", interestRate: "10.99%–24%", processingFee: "Up to 2.75%", maxAmount: "₹25 L", tenure: "12–72 mo", minCibil: 700 },
    { name: "Fullerton India", interestRate: "11.99%–36%", processingFee: "Up to 3%", maxAmount: "₹25 L", tenure: "12–60 mo", minCibil: 650 },
  ],
  hideInterestRates: true,
  heroBg: '/personalloan.png',
  faqs: [
    { q: "What is the minimum CIBIL score for a personal loan?", a: "Most banks need 700+. Some NBFCs lend from 650." },
    { q: "How fast is disbursal?", a: "In-principle approval in minutes; money credited in 24–72 hours." },
    { q: "Can I prepay my personal loan?", a: "Yes. Most lenders allow prepayment after 12 EMIs, with a 2–4% fee." },
    { q: "What is the maximum personal loan amount?", a: "Up to ₹40 lakh based on income and lender policy." },
    { q: "Is a guarantor required?", a: "No. Personal loans are fully unsecured." },
  ],
};

export default function PersonalLoanPage() {
  return <LoanPageLayout data={data} />;
}
