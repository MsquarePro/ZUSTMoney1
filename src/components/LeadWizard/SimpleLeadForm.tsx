import Image from 'next/image';
import { Shield, Zap, Users, Star } from 'lucide-react';

const LOAN_PRODUCTS = [
  'Personal Loan',
  'Business Loan',
  'Home Loan',
  'Loan Against Property',
  'Education Loan',
  'New Car Loan',
  'Car Refinance',
];

const EMPLOYMENT_TYPES = [
  'Salaried',
  'Self Employed',
  'Professional',
];

const TRUST_POINTS = [
  { Icon: Shield, text: 'No CIBIL score impact' },
  { Icon: Zap,    text: 'Results in 60 seconds' },
  { Icon: Users,  text: '4.2 lakh+ happy customers' },
  { Icon: Star,   text: '4.8★ average rating' },
];

const inputClass =
  'w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#145693] focus:ring-1 focus:ring-[#145693]/30 transition-all placeholder:text-slate-400 bg-white';
const labelClass = 'block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5';

export default function SimpleLeadForm() {
  return (
    <div className="max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.12)] border border-slate-200">
      <div className="grid grid-cols-1 lg:grid-cols-5">

        {/* Left — dark trust panel */}
        <div className="lg:col-span-2 bg-[#0A0F1E] relative overflow-hidden p-8 flex flex-col justify-between">
          <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-blue-500/15 blur-[60px] pointer-events-none" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-indigo-500/15 blur-[40px] pointer-events-none" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          <div className="relative">
            <div className="mb-8">
              <Image
                src="/ZUSTMONEY_LOGO.png"
                alt="ZustMoney Logo"
                width={200}
                height={56}
                style={{ height: '48px', width: 'auto' }}
                priority
              />
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-white font-sora leading-tight mb-3">
              Get Matched with the{' '}
              <span className="gradient-text">Best Loan Offers</span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Fill in your details and our system will instantly match you with 50+ lenders — completely free.
            </p>

            <div className="space-y-4">
              {TRUST_POINTS.map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-blue-400" />
                  </div>
                  <span className="text-slate-300 text-sm">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-8 pt-6 border-t border-white/08">
            <p className="text-slate-400 text-xs">
              Trusted by <span className="text-white font-semibold">4.2 lakh+</span> Indians
            </p>
          </div>
        </div>

        {/* Right — Zoho Web-to-Lead form */}
        <div className="lg:col-span-3 bg-white p-8">
          <h3 className="font-sora font-bold text-xl text-slate-900 mb-1">Apply Now</h3>
          <p className="text-slate-500 text-sm mb-6">Fill in your details below — takes under 2 minutes</p>

          <form
            action="https://crm.zoho.in/crm/WebToLeadForm"
            method="POST"
            acceptCharset="UTF-8"
          >
            {/* Zoho hidden fields — updated from the new HTML file */}
            <input type="hidden" name="xnQsjsdp" value="979c5153c153fc38df82fcafed701d3e0911237c0d8247d19a7926a92f0d1d1b" />
            <input type="hidden" name="zc_gad" id="zc_gad" value="" />
            <input type="hidden" name="xmIwtLD" value="968807a07c28110fdd62412df000965fff617a2830d33fab91e31899d194fee652a3a06fd2edd0c352e74c63dc440970" />
            <input type="hidden" name="actionType" value="TGVhZHM=" />
            <input type="hidden" name="returnURL" value="https://zustmoney.vercel.app/" />
            <input type="hidden" name="Lead Source" value="Web Download" />
            {/* Honeypot */}
            <input type="text" name="aG9uZXlwb3Q" defaultValue="" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div>
                <label htmlFor="zf_first_name" className={labelClass}>First Name *</label>
                <input
                  id="zf_first_name"
                  type="text"
                  name="First Name"
                  required
                  maxLength={40}
                  placeholder="Your first name"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="zf_last_name" className={labelClass}>Last Name *</label>
                <input
                  id="zf_last_name"
                  type="text"
                  name="Last Name"
                  required
                  maxLength={80}
                  placeholder="Your last name"
                  className={inputClass}
                />
              </div>

              {/* NEW EMAIL FIELD ADDED HERE */}
              <div>
                <label htmlFor="zf_email" className={labelClass}>Email *</label>
                <input
                  id="zf_email"
                  type="email"
                  name="Email"
                  required
                  maxLength={100}
                  placeholder="Your email address"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="zf_mobile" className={labelClass}>Mobile Number *</label>
                <input
                  id="zf_mobile"
                  type="tel"
                  name="LEADCF10"
                  required
                  maxLength={10}
                  pattern="[6-9][0-9]{9}"
                  inputMode="numeric"
                  placeholder="10-digit mobile"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="zf_pincode" className={labelClass}>Zip / Postal Code *</label>
                <input
                  id="zf_pincode"
                  type="text"
                  name="LEADCF17"
                  required
                  maxLength={6}
                  pattern="\d{6}"
                  inputMode="numeric"
                  placeholder="6-digit pincode"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="zf_amount" className={labelClass}>Loan Amount *</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">₹</span>
                  <input
                    id="zf_amount"
                    type="text"
                    name="LEADCF68"
                    required
                    maxLength={16}
                    inputMode="numeric"
                    placeholder="e.g. 500000"
                    className={`${inputClass} pl-8`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="zf_loan_product" className={labelClass}>Loan Product *</label>
                <select
                  id="zf_loan_product"
                  name="LEADCF4"
                  required
                  defaultValue=""
                  className={inputClass}
                >
                  <option value="" disabled>Select loan product</option>
                  {LOAN_PRODUCTS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="zf_employment" className={labelClass}>Employment Type *</label>
                <select
                  id="zf_employment"
                  name="LEADCF3"
                  required
                  defaultValue=""
                  className={inputClass}
                >
                  <option value="" disabled>Select employment type</option>
                  {EMPLOYMENT_TYPES.map((e) => (
                    <option key={e} value={e}>{e}</option>
                  ))}
                </select>
              </div>

            </div>

            <p className="text-xs text-slate-400 text-center mt-5 mb-4">
              By submitting, you agree to our Terms &amp; Conditions and authorise Zust Money to contact you. No CIBIL score impact.
            </p>

            <button
              type="submit"
              className="w-full shimmer-btn text-white font-semibold rounded-xl py-4 text-base transition-all bg-gradient-to-r from-[#0279FF] to-[#00A3F3] hover:from-[#02acff] hover:to-[#006be4] shadow-lg"
            >
              Submit Application — Get Matched
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}