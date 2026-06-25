import type { Metadata } from "next";
import LoanPageLayout from "@/components/loans/LoanPageLayout";
import type { LoanPageData } from "@/types/loan";

export const metadata: Metadata = {
  title: "Project Loan — Finance Large-Scale Projects | Zust Money",
  description: "Get project finance starting at 9.5% p.a. Up to ₹500 Crore for infrastructure, construction, and expansion projects. Structured repayment.",
};

const data: LoanPageData = {
  slug: "project-loan",
  title: "Project Loan",
  subtitle: "Long-term funding for large-scale infrastructure, construction, and capital-intensive projects with structured repayment.",
  heroTagline: "High Amount · Long Tenure · Structured Funding",
  minRate: "9.5% p.a.",
  maxAmount: "₹500 Crore",
  minTenure: "12 months",
  maxTenure: "15 years",
  features: [
    { title: "High Loan Amount", description: "Funding up to ₹500 Crore for large capital projects." },
    { title: "Long Repayment Tenure", description: "Structured repayment up to 15 years aligned with project cash flow." },
    { title: "Moratorium Period", description: "Principal moratorium available during project gestation." },
    { title: "Term & Working Capital", description: "Combined term loan and working capital facility under one project." },
    { title: "Flexible Drawdown", description: "Stage-wise disbursal linked to project milestones." },
    { title: "Sector Agnostic", description: "Infrastructure, manufacturing, real estate, energy, and more." },
  ],
  eligibility: [
    { label: "Entity Age", value: "Min 3 years in operation", icon: "age" },
    { label: "Project Report", value: "Detailed Project Report (DPR) required", icon: "income" },
    { label: "Promoter Contribution", value: "Min 20–30% of project cost", icon: "employer" },
    { label: "Min CIBIL / CMR", value: "700+ / CMR-4 or better", icon: "cibil" },
    { label: "Entity Type", value: "Pvt Ltd, LLP, Public Ltd, Partnership", icon: "employer" },
    { label: "Financials", value: "Last 3 years audited financials", icon: "employment" },
  ],
  documents: [
    "PAN Card (Entity & Promoters)", "Detailed Project Report (DPR)",
    "Last 3 years audited financials", "GST & business registration",
    "Project cost & means of finance statement", "Land / property documents (if applicable)",
    "Statutory approvals & clearances", "Promoter net worth statement",
  ],
  lenders: [
    { name: "SBI Project Finance", interestRate: "9.50%–12%", processingFee: "Up to 1%", maxAmount: "₹500 Cr", tenure: "12–180 mo", minCibil: 700 },
    { name: "ICICI Bank", interestRate: "9.75%–13%", processingFee: "Up to 1%", maxAmount: "₹250 Cr", tenure: "12–144 mo", minCibil: 700 },
    { name: "Axis Bank", interestRate: "10%–13.5%", processingFee: "Up to 1.25%", maxAmount: "₹200 Cr", tenure: "12–144 mo", minCibil: 700 },
    { name: "Tata Capital", interestRate: "10.5%–15%", processingFee: "Up to 1.5%", maxAmount: "₹100 Cr", tenure: "12–120 mo", minCibil: 680 },
    { name: "L&T Finance", interestRate: "10.75%–16%", processingFee: "Up to 2%", maxAmount: "₹150 Cr", tenure: "12–120 mo", minCibil: 680 },
  ],
  heroBg: '/projectloanbg.png',
  faqs: [
    { q: "What is a project loan?", a: "A long-term loan to finance the setup, expansion, or modernisation of a capital-intensive project, repaid from the project's future cash flows." },
    { q: "How much promoter contribution is required?", a: "Typically 20–30% of the total project cost must be funded by the promoters as equity." },
    { q: "What is a moratorium period?", a: "A period during project construction/gestation when only interest (or nothing) is payable, with principal repayment starting after the project becomes operational." },
    { q: "Is collateral required for a project loan?", a: "Yes. Project assets, land, and sometimes promoter guarantees are taken as security." },
    { q: "How long does project loan approval take?", a: "Due to detailed technical and financial appraisal, sanction typically takes 4–8 weeks." },
  ],
};

export default function ProjectLoanPage() {
  return <LoanPageLayout data={data} />;
}
