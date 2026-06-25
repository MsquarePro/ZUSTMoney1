import type { Metadata } from "next";
import LoanPageLayout from "@/components/loans/LoanPageLayout";
import type { LoanPageData } from "@/types/loan";

export const metadata: Metadata = {
  title: "Loan Against Property — Unlock Your Property Value | Zust Money",
  description: "Get a loan against property starting at 8.5% p.a. Up to 70% of property value. Long tenure up to 25 years.",
};

const data: LoanPageData = {
  slug: "loan-against-property",
  title: "Loan Against Property",
  subtitle: "Leverage your property's value for large funding needs. Business expansion, medical, or any purpose.",
  heroTagline: "High Amount · Long Tenure · Multi-Purpose",
  minRate: "8.5% p.a.",
  maxAmount: "₹500 Crore",
  minTenure: "12 months",
  maxTenure: "25 years",
  features: [
    { title: "High Loan Amount", description: "Up to 200% of property market value." },
    { title: "Low Interest Rate", description: "Secured loan — rates significantly lower than personal loan." },
    { title: "Can Avail with Any CIBIL", description: "Available for CIBIL score 400 and above." },
    { title: "Long Tenure", description: "Spread repayment up to 25 years for low EMIs." },
    { title: "Any Property Type — Approved or Unapproved", description: "Residential, commercial, or industrial properties accepted." },
    { title: "Overdraft Option", description: "Avail OD facility against property for working capital." },
  ],
  eligibility: [
    { label: "Age", value: "21–80 years at maturity", icon: "age" },
    { label: "Minimum Income", value: "₹15,000/month", icon: "income" },
    { label: "Employment", value: "Salaried / Self-Employed / Business Owner", icon: "employment" },
    { label: "Min CIBIL Score", value: "400+", icon: "cibil" },
    { label: "Property Ownership", value: "Clear title, free from encumbrances", icon: "employer" },
    { label: "Property Type", value: "Approved / Unapproved / Commercial / Residential", icon: "employment" },
  ],
  documents: [
    "PAN Card & Aadhaar", "Last 3 months salary slips / ITR",
    "12 months bank statement", "Property ownership documents",
    "Approved building plan & NOC", "Latest property tax receipts",
    "13 years Valuation report ",
  ],
  lenders: [
    { name: "HDFC Bank", interestRate: "8.75%–11.05%", processingFee: "Up to 1.5%", maxAmount: "₹500 Cr", tenure: "12–300 mo", minCibil: 700 },
    { name: "SBI LAP", interestRate: "8.50%–10%", processingFee: "1%", maxAmount: "₹7.5 Cr", tenure: "12–180 mo", minCibil: 700 },
    { name: "ICICI Bank", interestRate: "8.90%–11%", processingFee: "1%", maxAmount: "₹5 Cr", tenure: "12–180 mo", minCibil: 700 },
    { name: "Bajaj Finance LAP", interestRate: "9%–14%", processingFee: "Up to 1.5%", maxAmount: "₹5 Cr", tenure: "12–180 mo", minCibil: 685 },
    { name: "Piramal Finance", interestRate: "9.5%–16%", processingFee: "2%", maxAmount: "₹10 Cr", tenure: "12–180 mo", minCibil: 650 },
  ],
  heroBg: '/loanagainstproperty.png',
  faqs: [
    { q: "How much loan can I get against property?", a: "Up to 60–70% of the current market value of the property." },
    { q: "Can I mortgage a rented property?", a: "Yes. A rented property with legal clear title can be mortgaged." },
    { q: "Is LAP only for salaried?", a: "No. Self-employed and business owners can also avail LAP." },
    { q: "Can I use LAP funds for business?", a: "Yes, LAP is multi-purpose including business use." },
    { q: "What is the risk of defaulting on LAP?", a: "The lender can auction the mortgaged property to recover dues." },
  ],
};

export default function LoanAgainstPropertyPage() {
  return <LoanPageLayout data={data} />;
}
