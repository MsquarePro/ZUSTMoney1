import LoanTypeCards from './LoanTypeCards';

export const loanProducts = [
  {
    id: 'personal',
    title: 'Personal Loan',
    description: 'Up to ₹40L at rates starting 10.5% p.a. Quick disbursal in 24 hours.',
    badge: 'Most Popular',
    iconName: 'User',
    range: '₹50K – ₹40L',
    rate: '10.5% p.a.',
    route: '/personal-loan',
  },
  {
    id: 'business',
    title: 'Business Loan',
    description: 'Grow your business with up to ₹2Cr. Flexible repayment terms.',
    badge: 'Best Value',
    iconName: 'Briefcase',
    range: '₹1L – ₹2Cr',
    rate: '12% p.a.',
    route: '/business-loan',
  },
  {
    id: 'home',
    title: 'Home Loan',
    description: 'Fulfil your dream home. Lowest rates, up to 30-year tenure.',
    badge: 'Lowest Rate',
    iconName: 'Home',
    range: '₹5L – ₹5Cr',
    rate: '8.4% p.a.',
    route: '/home-loan',
  },
  {
    id: 'credit_card',
    title: 'Credit Card',
    description: 'Premium cards with cashback, travel miles, and zero joining fee.',
    badge: 'Top Rewards',
    iconName: 'CreditCard',
    range: 'Limit up to ₹5L',
    rate: '0% on select cards',
    route: '/credit-cards',
  },
] as const;

export type LoanProduct = (typeof loanProducts)[number];

export default function LoanTypesSection() {
  return (
    <section id="loans" className="py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Find Your Perfect Loan
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Tailored financial products matched to your profile from 50+ lenders.
          </p>
        </div>
        <LoanTypeCards products={loanProducts} />
      </div>
    </section>
  );
}
