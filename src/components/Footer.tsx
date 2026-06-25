import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone } from 'lucide-react';

const loanLinks = [
  { label: 'Personal Loan',           href: '/loans/personal-loan' },
  { label: 'Home Loan',               href: '/loans/home-loan' },
  { label: 'Business Loan',           href: '/loans/business-loan' },
  { label: 'Project Loan',            href: '/loans/project-loan' },
  { label: 'Loan Against Property',   href: '/loans/loan-against-property' },
  { label: 'Car Loan',                href: '/loans/car-loan' },
  { label: 'Used Car Loan',           href: '/loans/used-car-loan' },
  { label: 'Commercial Vehicle Loan', href: '/loans/commercial-vehicle-loan' },
  { label: 'Education Loan',          href: '/loans/education-loan' },
];

const toolLinks = [
  { label: 'EMI Calculator',         href: '/tools/emi-calculator' },
  { label: 'All Tools',              href: '/tools' },
];

const companyLinks = [
  { label: 'About Us',      href: '/about' },
  { label: 'Privacy Policy',href: '/privacy' },
  { label: 'Terms of Use',  href: '/terms' },
  { label: 'Contact',       href: '/contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#060912] border-t border-white/06 py-16 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <Image
                src="/ZUSTMONEY_LOGO.png"
                alt="ZustMoney Logo"
                width={200}
                height={56}
                style={{ height: '48px', width: 'auto' }}
                priority
              />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              India&apos;s Leading Loan Distributer.
            </p>
            <div className="flex gap-3">
              {['RBI', 'SSL', 'ISO'].map((badge) => (
                <span key={badge} className="text-xs border border-white/10 text-slate-400 px-2.5 py-1 rounded-full">
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Loans */}
          <div>
            <p className="font-semibold text-white text-sm mb-5 tracking-wide">Loans</p>
            <div className="space-y-2.5">
              {loanLinks.map(({ label, href }) => (
                <Link key={href} href={href}
                  className="block text-slate-400 text-sm hover:text-blue-400 transition-colors duration-150">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <p className="font-semibold text-white text-sm mb-5 tracking-wide">Tools & Calculators</p>
            <div className="space-y-2.5">
              {toolLinks.map(({ label, href }) => (
                <Link key={href} href={href}
                  className="block text-slate-400 text-sm hover:text-blue-400 transition-colors duration-150">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <p className="font-semibold text-white text-sm mb-5 tracking-wide">Company</p>
            <div className="space-y-2.5 mb-6">
              {companyLinks.map(({ label, href }) => (
                <Link key={href} href={href}
                  className="block text-slate-400 text-sm hover:text-blue-400 transition-colors duration-150">
                  {label}
                </Link>
              ))}
            </div>
            <p className="font-semibold text-white text-sm mb-3 tracking-wide">Contact Us</p>
            <div className="space-y-2.5">
              <a href="mailto:info@zuestmoney.co.in"
                className="flex items-center gap-2 text-slate-400 text-sm hover:text-blue-400 transition-colors duration-150">
                <Mail size={14} className="shrink-0" />
                info@zustmoney.co.in
              </a>
              <a href="tel:9636009974"
                className="flex items-center gap-2 text-slate-400 text-sm hover:text-blue-400 transition-colors duration-150">
                <Phone size={14} className="shrink-0" />
                +91 96360 09974
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/06 pt-8 flex flex-col md:flex-row items-start md:items-center gap-4 justify-between">
          <p className="text-slate-500 text-xs leading-relaxed max-w-2xl">
            <strong className="text-slate-400">Disclaimer:</strong> Zust Money is a loan aggregator registered under applicable RBI guidelines. We do not provide loans directly. All loan approvals are subject to the respective lender&apos;s eligibility criteria. Interest rates and offers are indicative and may vary.
          </p>
          <p className="text-slate-600 text-xs shrink-0">
            © {year} Zust Money Pvt. Ltd.
          </p>
        </div>
      </div>
    </footer>
  );
}
