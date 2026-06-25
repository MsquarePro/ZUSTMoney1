import type { Metadata } from "next";
import LoanPageLayout from "@/components/loans/LoanPageLayout";
import type { LoanPageData } from "@/types/loan";

export const metadata: Metadata = {
  title: "Commercial Vehicle Loan — Trucks, Buses & Fleet Finance | Zust Money",
  description: "Finance trucks, buses, and commercial vehicles starting at 8.75% p.a. Up to ₹5 Crore. Quick disbursement.",
};

const data: LoanPageData = {
  slug: "commercial-vehicle-loan",
  title: "Commercial Vehicle Loan",
  subtitle: "Grow your fleet with flexible financing for trucks, buses, and all commercial vehicles.",
  heroTagline: "Trucks · Buses · Fleet Finance · Up to ₹5 Crore",
  minRate: "8.75% p.a.",
  maxAmount: "₹5 Crore",
  minTenure: "12 months",
  maxTenure: "84 months",
  features: [
    { title: "All Vehicle Types", description: "Finance trucks, buses, tippers, tankers, and fleet vehicles." },
    { title: "High Loan Amount", description: "Get up to ₹5 Crore for heavy commercial vehicle fleets." },
    { title: "Flexible Repayment", description: "Repayment schedules aligned with your business cash flow." },
    { title: "New & Used Vehicles", description: "Loans available for both new and pre-owned commercial vehicles." },
    { title: "Quick Processing", description: "Fast approval and disbursement to keep your business moving." },
    { title: "Minimal Collateral", description: "The vehicle itself serves as collateral — no extra security required." },
  ],
  eligibility: [
    { label: "Age", value: "21–90 years", icon: "age" },
    { label: "Minimum Income", value: "₹15,000/month", icon: "income" },
    { label: "Employment", value: "Salaried / Self-Employed", icon: "employment" },
    { label: "Min CIBIL Score", value: "500+", icon: "cibil" },
    { label: "Applicant Type", value: "Individual, Proprietor, or Company", icon: "employer" },
    { label: "Driving Licence", value: "Valid commercial vehicle licence", icon: "employer" },
  ],
  documents: [
    "PAN Card & Aadhaar",
    "Business registration documents",
    "Last 2 years ITR with financials",
    "6 months bank statement",
    "Proforma invoice from dealer",
    "Valid commercial driving licence",
  ],
  lenders: [
    { name: "SBI", interestRate: "8.75%–11%", processingFee: "0.5% + GST", maxAmount: "₹5 Cr", tenure: "12–84 mo", minCibil: 700 },
    { name: "HDFC Bank", interestRate: "9%–12%", processingFee: "Up to ₹10,000", maxAmount: "₹5 Cr", tenure: "12–84 mo", minCibil: 700 },
    { name: "ICICI Bank", interestRate: "9.5%–13%", processingFee: "Up to ₹10,000", maxAmount: "₹5 Cr", tenure: "12–84 mo", minCibil: 680 },
    { name: "Shriram Finance", interestRate: "10%–16%", processingFee: "Up to 2%", maxAmount: "₹3 Cr", tenure: "12–60 mo", minCibil: 650 },
    { name: "Mahindra Finance", interestRate: "10%–15%", processingFee: "Up to 2%", maxAmount: "₹2 Cr", tenure: "12–60 mo", minCibil: 650 },
  ],
  heroBg: '/commercialvechile.png',
  faqs: [
    { q: "What types of vehicles qualify for a commercial vehicle loan?", a: "Trucks, buses, tippers, tankers, auto-rickshaws, tractors, and fleet vehicles all qualify." },
    { q: "Can a first-time buyer get a commercial vehicle loan?", a: "Yes, but first-time buyers may need a guarantor or higher down payment." },
    { q: "Is the vehicle used as collateral?", a: "Yes, the financed vehicle is hypothecated to the lender until the loan is fully repaid." },
    { q: "What is the maximum tenure for a commercial vehicle loan?", a: "Up to 7 years for new vehicles; typically 5 years for used commercial vehicles." },
    { q: "Can I take a loan for a used commercial vehicle?", a: "Yes. Most lenders finance used commercial vehicles up to 10 years old." },
  ],
};

export default function CommercialVehicleLoanPage() {
  return <LoanPageLayout data={data} />;
}
