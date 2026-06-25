"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";

const loanColumns = [
  {
    heading: "Personal & Home",
    items: [
      { label: "Personal Loan",        href: "/loans/personal-loan" },
      { label: "Home Loan",            href: "/loans/home-loan" },
      { label: "Business Loan",        href: "/loans/business-loan" },
      { label: "Loan Against Property",href: "/loans/loan-against-property" },
    ],
  },
  {
    heading: "Vehicle Loans",
    items: [
      { label: "Car Loan",                href: "/loans/car-loan" },
      { label: "Used Car Loan",           href: "/loans/used-car-loan" },
      { label: "Commercial Vehicle Loan", href: "/loans/commercial-vehicle-loan" },
    ],
  },
  {
    heading: "Other Loans",
    items: [
      { label: "Education Loan", href: "/loans/education-loan" },
      { label: "Project Loan",   href: "/loans/project-loan" },
    ],
  },
];

const toolColumns = [
  {
    heading: "Calculators",
    items: [
      { label: "EMI Calculator",          href: "/tools/emi-calculator" },
    ],
  },
];

function makeHoverHandlers(
  setState: (v: boolean) => void,
  timerRef: React.MutableRefObject<NodeJS.Timeout | undefined>
) {
  return {
    onMouseEnter: () => { clearTimeout(timerRef.current); setState(true); },
    onMouseLeave: () => { timerRef.current = setTimeout(() => setState(false), 100); },
  };
}

export default function Navbar() {
  const pathname  = usePathname();
  const [loansOpen,      setLoansOpen]      = useState(false);
  const [toolsOpen,      setToolsOpen]      = useState(false);
  const [mobileOpen,     setMobileOpen]     = useState(false);
  const [mobileLoanOpen, setMobileLoanOpen] = useState(false);
  const [mobileToolsOpen,setMobileToolsOpen]= useState(false);
  const [scrolled,       setScrolled]       = useState(false);

  const loansTimer = useRef<NodeJS.Timeout | undefined>(undefined);
  const toolsTimer = useRef<NodeJS.Timeout | undefined>(undefined);

  const loansHover = makeHoverHandlers(setLoansOpen, loansTimer);
  const toolsHover = makeHoverHandlers(setToolsOpen, toolsTimer);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setLoansOpen(false); setToolsOpen(false); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const isActive = (prefix: string) => pathname.startsWith(prefix);

  const headerClass = scrolled
    ? "bg-white shadow-[0_2px_20px_rgba(0,0,0,0.10)] border-slate-200"
    : "bg-white/95 backdrop-blur-md border-slate-200/80";

  const linkBase = "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative group";
  const linkActive = "text-[#145693]";
  const linkIdle = "text-slate-600 hover:text-[#145693]";

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${headerClass}`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/ZUSTMONEY_LOGO.png"
              alt="ZustMoney Logo"
              width={200}
              height={56}
              style={{ height: '48px', width: 'auto' }}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">

            <Link href="/" className={`${linkBase} ${pathname === "/" ? linkActive : linkIdle}`}>
              Home
              <span className={`absolute bottom-0 left-4 right-4 h-0.5 bg-[#145693] rounded-full transition-all duration-200 ${pathname === "/" ? "opacity-100" : "opacity-0 group-hover:opacity-40"}`} />
            </Link>

            {/* Loans dropdown */}
            <div className="relative" {...loansHover}>
              <button
                className={`${linkBase} flex items-center gap-1 ${isActive("/loans") ? linkActive : linkIdle}`}
                aria-expanded={loansOpen}
              >
                Loans
                <ChevronDown size={14} className={`transition-transform duration-200 ${loansOpen ? "rotate-180" : ""}`} />
                <span className={`absolute bottom-0 left-4 right-4 h-0.5 bg-[#145693] rounded-full transition-all duration-200 ${isActive("/loans") ? "opacity-100" : "opacity-0 group-hover:opacity-40"}`} />
              </button>
              <div className="absolute left-0 right-0 h-2 top-full" />
              {loansOpen && (
                <div className="absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 w-[680px] bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-slate-200 p-6 z-[100]">
                  <div className="grid grid-cols-3 gap-6">
                    {loanColumns.map((col) => (
                      <div key={col.heading}>
                        <p className="text-xs font-bold text-[#145693]/60 uppercase tracking-wider mb-3">{col.heading}</p>
                        <div className="space-y-0.5">
                          {col.items.map((item) => (
                            <Link key={item.href} href={item.href}
                              onClick={() => setLoansOpen(false)}
                              className={`block px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${pathname === item.href ? "bg-blue-50 text-[#145693]" : "text-slate-600 hover:bg-slate-50 hover:text-[#145693]"}`}>
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Tools dropdown */}
            <div className="relative" {...toolsHover}>
              <button
                className={`${linkBase} flex items-center gap-1 ${isActive("/tools") ? linkActive : linkIdle}`}
                aria-expanded={toolsOpen}
              >
                Tools & Calculators
                <ChevronDown size={14} className={`transition-transform duration-200 ${toolsOpen ? "rotate-180" : ""}`} />
                <span className={`absolute bottom-0 left-4 right-4 h-0.5 bg-[#145693] rounded-full transition-all duration-200 ${isActive("/tools") ? "opacity-100" : "opacity-0 group-hover:opacity-40"}`} />
              </button>
              <div className="absolute left-0 right-0 h-2 top-full" />
              {toolsOpen && (
                <div className="absolute top-[calc(100%+8px)] right-0 w-[320px] bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-slate-200 p-6 z-[100]">
                  <div className="grid grid-cols-1 gap-6">
                    {toolColumns.map((col) => (
                      <div key={col.heading}>
                        <p className="text-xs font-bold text-[#145693]/60 uppercase tracking-wider mb-3">{col.heading}</p>
                        <div className="space-y-0.5">
                          {col.items.map((item) => (
                            <Link key={item.href} href={item.href}
                              onClick={() => setToolsOpen(false)}
                              className={`block px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${pathname === item.href ? "bg-blue-50 text-[#145693]" : "text-slate-600 hover:bg-slate-50 hover:text-[#145693]"}`}>
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link href="/about" className={`${linkBase} ${pathname === "/about" ? linkActive : linkIdle}`}>
              About Us
              <span className={`absolute bottom-0 left-4 right-4 h-0.5 bg-[#145693] rounded-full transition-all duration-200 ${pathname === "/about" ? "opacity-100" : "opacity-0 group-hover:opacity-40"}`} />
            </Link>
          </div>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <Link href="/partner"
              className="hidden sm:inline-flex border border-slate-300 text-slate-600 text-sm font-medium rounded-full px-5 py-2 hover:border-[#145693] hover:text-[#145693] transition-all duration-200">
              Become a Partner
            </Link>
            <Link href="/apply"
              className="hidden sm:inline-flex shimmer-btn text-white text-sm font-semibold rounded-full px-5 py-2 transition-all duration-200">
              Apply Now
            </Link>
            <button
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-[#145693] hover:bg-slate-100 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white max-h-[80vh] overflow-y-auto">
            <div className="px-4 py-4 space-y-1">
              <Link href="/" className="flex items-center px-4 py-3 rounded-lg text-sm font-medium text-slate-600 hover:text-[#145693] hover:bg-slate-50">Home</Link>

              <div>
                <button
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium text-slate-600 hover:text-[#145693] hover:bg-slate-50"
                  onClick={() => setMobileLoanOpen(!mobileLoanOpen)}
                >
                  Loans
                  <ChevronDown size={16} className={`transition-transform ${mobileLoanOpen ? "rotate-180" : ""}`} />
                </button>
                {mobileLoanOpen && (
                  <div className="pl-4 mt-1 space-y-3 pb-2">
                    {loanColumns.map((col) => (
                      <div key={col.heading}>
                        <p className="text-xs font-bold text-[#145693]/50 uppercase px-4 mb-1">{col.heading}</p>
                        {col.items.map((item) => (
                          <Link key={item.href} href={item.href}
                            className="flex items-center justify-between px-4 py-2 rounded-lg text-sm text-slate-500 hover:text-[#145693] hover:bg-blue-50">
                            {item.label} <ChevronRight size={14} />
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <button
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium text-slate-600 hover:text-[#145693] hover:bg-slate-50"
                  onClick={() => setMobileToolsOpen(!mobileToolsOpen)}
                >
                  Tools & Calculators
                  <ChevronDown size={16} className={`transition-transform ${mobileToolsOpen ? "rotate-180" : ""}`} />
                </button>
                {mobileToolsOpen && (
                  <div className="pl-4 mt-1 space-y-3 pb-2">
                    {toolColumns.map((col) => (
                      <div key={col.heading}>
                        <p className="text-xs font-bold text-[#145693]/50 uppercase px-4 mb-1">{col.heading}</p>
                        {col.items.map((item) => (
                          <Link key={item.href} href={item.href}
                            className="flex items-center justify-between px-4 py-2 rounded-lg text-sm text-slate-500 hover:text-[#145693] hover:bg-blue-50">
                            {item.label} <ChevronRight size={14} />
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/about" className="flex items-center px-4 py-3 rounded-lg text-sm font-medium text-slate-600 hover:text-[#145693] hover:bg-slate-50">About Us</Link>

              <div className="pt-2 border-t border-slate-200 space-y-2">
                <Link href="/partner"
                  className="block w-full text-center border border-slate-300 text-slate-600 text-sm font-medium rounded-full px-5 py-3 hover:border-[#145693] hover:text-[#145693] transition-all">
                  Become a Partner
                </Link>
                <Link href="/apply"
                  className="block w-full text-center shimmer-btn text-white text-sm font-semibold rounded-full px-5 py-3">
                  Apply Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
