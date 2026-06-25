import Image from 'next/image';
import { Shield, Zap, Users, Star } from 'lucide-react';

const CP_TYPES = ['Individual', 'Firm/Company'];

const TRUST_POINTS = [
  { Icon: Shield, text: 'RBI-compliant onboarding' },
  { Icon: Zap,    text: 'Quick partner activation' },
  { Icon: Users,  text: '4.2 lakh+ happy customers' },
  { Icon: Star,   text: 'Industry-leading payouts' },
];

const inputClass =
  'w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#145693] focus:ring-1 focus:ring-[#145693]/30 transition-all placeholder:text-slate-400 bg-white';
const labelClass = 'block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5';

export default function PartnerForm() {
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
              Grow with Us as a{' '}
              <span className="gradient-text">Channel Partner</span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Join 310+ partners across India. Refer customers, earn attractive payouts, and grow your business with Zust Money.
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

        {/* Right — Zoho Channel Partner form */}
        <div className="lg:col-span-3 bg-white p-8">
          <h3 className="font-sora font-bold text-xl text-slate-900 mb-1">Become a Partner</h3>
          <p className="text-slate-500 text-sm mb-6">Fill in your details below — our team will reach out within 24 hours</p>

          <form
            action="https://crm.zoho.in/crm/WebForm"
            method="POST"
            acceptCharset="UTF-8"
          >
            {/* Zoho hidden fields — do not modify */}
            <input type="hidden" name="xnQsjsdp" value="0c169435e8bddd6beb13929f0ea83d688af6a04b1b59e82c7fd711d31de6eb2c" />
            <input type="hidden" name="zc_gad" id="zc_gad" value="" />
            <input type="hidden" name="xmIwtLD" value="267cda0c25322bd160fc59436537f56e281fbfdece74a3bcde9a24fd05fade798c6244e7c4f9b2524df3a6bcbe616da1" />
            <input type="hidden" name="actionType" value="Q3VzdG9tTW9kdWxlMg==" />
            <input type="hidden" name="returnURL" value="https://zustmoney.vercel.app/" />
            {/* Honeypot — mirrors original markup exactly */}
            <input type="text" name="aG9uZXlwb3Q" defaultValue="" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div className="sm:col-span-2">
                <label htmlFor="cp_name" className={labelClass}>Partner Name *</label>
                <input
                  id="cp_name"
                  type="text"
                  name="NAME"
                  required
                  maxLength={255}
                  placeholder="Your full name or firm name"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="cp_contact" className={labelClass}>CP Contact Number *</label>
                <input
                  id="cp_contact"
                  type="tel"
                  name="COBJ2CF7"
                  required
                  maxLength={10}
                  pattern="[6-9][0-9]{9}"
                  inputMode="numeric"
                  placeholder="10-digit mobile"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="cp_email" className={labelClass}>CP Email *</label>
                <input
                  id="cp_email"
                  type="email"
                  name="COBJ2CF1"
                  required
                  maxLength={100}
                  autoComplete="email"
                  placeholder="yourname@email.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="cp_pincode" className={labelClass}>Zip / Postal Code *</label>
                <input
                  id="cp_pincode"
                  type="text"
                  name="COBJ2CF52"
                  required
                  maxLength={9}
                  pattern="\d{6}"
                  inputMode="numeric"
                  placeholder="6-digit pincode"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="cp_type" className={labelClass}>CP Type *</label>
                <select
                  id="cp_type"
                  name="COBJ2CF9"
                  required
                  defaultValue=""
                  className={inputClass}
                >
                  <option value="" disabled>Select partner type</option>
                  {CP_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="cp_pan" className={labelClass}>CP PAN *</label>
                <input
                  id="cp_pan"
                  type="text"
                  name="COBJ2CF2"
                  required
                  maxLength={10}
                  pattern="[A-Za-z]{5}[0-9]{4}[A-Za-z]{1}"
                  placeholder="ABCDE1234F"
                  className={`${inputClass} uppercase`}
                />
              </div>

              <div>
                <label htmlFor="cp_aadhar" className={labelClass}>CP Aadhaar *</label>
                <input
                  id="cp_aadhar"
                  type="text"
                  name="COBJ2CF3"
                  required
                  maxLength={12}
                  pattern="\d{12}"
                  inputMode="numeric"
                  placeholder="12-digit Aadhaar"
                  className={inputClass}
                />
              </div>

            </div>

            <p className="text-xs text-slate-400 text-center mt-5 mb-4">
              By submitting, you agree to our Terms &amp; Conditions and authorise Zust Money to contact you regarding partnership onboarding.
            </p>

            <button
              type="submit"
              className="w-full shimmer-btn text-white font-semibold rounded-xl py-4 text-base transition-all"
            >
              Submit — Join as Partner
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
