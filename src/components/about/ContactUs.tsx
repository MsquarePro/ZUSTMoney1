import { Mail, Phone } from "lucide-react";

export default function ContactUs() {
  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-sora text-slate-900 mb-3">
          Contact Us
        </h2>
        <p className="text-slate-500 mb-12">
          Have a question or need help? We&apos;re here for you.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl mx-auto">
          <a
            href="mailto:info@zuestmoney.co.in"
            className="flex flex-col items-center gap-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-8 hover:border-[#145693]/40 hover:shadow-md transition-all group"
          >
            <div className="w-14 h-14 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
              <Mail size={24} className="text-[#145693]" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Email</p>
              <p className="text-slate-800 font-semibold text-sm">info@zuestmoney.co.in</p>
            </div>
          </a>

          <a
            href="tel:9636009974"
            className="flex flex-col items-center gap-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-8 hover:border-[#145693]/40 hover:shadow-md transition-all group"
          >
            <div className="w-14 h-14 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
              <Phone size={24} className="text-[#145693]" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Phone</p>
              <p className="text-slate-800 font-semibold text-sm">+91 96360 09974</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
